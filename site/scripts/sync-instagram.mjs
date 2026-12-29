// Run with Node 22+ and INSTAGRAM_ACCESS_TOKEN. Only add new posts.
// Never store API responses or signed media URLs in the published feed.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {execFile} from 'node:child_process';
import sharp from 'sharp';
const run=promisify(execFile);
const root=fileURLToPath(new URL('../',import.meta.url));
const account='17841400913267051';
const fields='id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children.limit(20){id,media_type,media_url,thumbnail_url}';
async function query(endpoint,params){
 const token=process.env.INSTAGRAM_ACCESS_TOKEN;
 if(!token)throw Error('Missing Instagram authorization');
 const url=new URL('https://graph.facebook.com/'+account+endpoint);
 url.search=new URLSearchParams(params);
 const response=await fetch(url,{headers:{Authorization:'Bearer '+token},redirect:'error',signal:AbortSignal.timeout(30000)});
 const result=await response.json();
 if(!response.ok||result.error){
  const {code,error_subcode}=result.error||{};
  throw Error('Meta HTTP '+response.status+' code '+code+'/'+error_subcode+
    (error_subcode===5258005?' — check developer account confirmation at https://developers.facebook.com/apps/':''));
 }
 return result;
}
function key(url){
 const u=new URL(url);
 const id=u.pathname.match(/^\/(?:p|reel|tv)\/([\w-]+)\/?$/)?.[1];
 if(!id||u.protocol!=='https:'||!['www.instagram.com','instagram.com'].includes(u.host)||u.username||u.password)throw Error('Invalid post link');
 return id;
}
async function download(url,file,video){
 const u=new URL(url);
 if(u.protocol!=='https:'||u.port||u.username||u.password||!/(?:\.cdninstagram\.com|\.fbcdn\.net)$/.test(u.hostname))throw Error('Unexpected media host');
 const response=await fetch(u,{redirect:'error',signal:AbortSignal.timeout(90000)});
 if(!response.ok||!response.headers.get('content-type')?.startsWith(video?'video/':'image/'))throw Error('Media unavailable');
 const input=file+'.input';
 const handle=await fs.open(input,'wx');
 try{
  let size=0;
  for await(const chunk of response.body){
   if((size+=chunk.length)>200*1024*1024)throw Error('Media too large');
   await handle.writeFile(chunk);
  }
 }finally{await handle.close()}
 if(video){
  const {INSTAGRAM_ACCESS_TOKEN,...env}=process.env;
  await run(env.FFMPEG_PATH||'ffmpeg',['-nostdin','-loglevel','error','-protocol_whitelist','file','-f','mov','-i',input,
   '-map','0:v:0','-map','0:a:0?','-vf',"scale='min(854,iw)':'min(960,ih)':force_original_aspect_ratio=decrease,scale=trunc(iw/2)*2:trunc(ih/2)*2",
   '-c:v','libx264','-threads','3','-preset','fast','-crf','26','-pix_fmt','yuv420p','-c:a','aac','-b:a','96k','-movflags','+faststart',file],{env,windowsHide:true,timeout:240000});
 }else await sharp(input).rotate().resize(1280,1600,{fit:'inside',withoutEnlargement:true}).webp({quality:83}).toFile(file);
 await fs.unlink(input);
}
export async function sync({site=root,get=query,save=download,check=false}={}){
 const feed=path.join(site,'src/data/feed.json');
 const posts=JSON.parse(await fs.readFile(feed,'utf8'));
 const seen=new Set(posts.map(p=>key(p.url)));
 const profile=await get('',{fields:'id,username'});
 if(profile.username?.toLowerCase()!=='artofbacon'||profile.id!==account)throw Error('Unexpected account');
 const params={limit:50,fields},fresh=[],cursors=new Set();
 for(;;){
  const page=await get('/media',params);
  if(!page.data?.length)throw Error('Missing feed data');
  let overlap=false;
  for(const row of page.data){
   const id=key(row.permalink);
   if(seen.has(id)){overlap=true;continue}
   seen.add(id);
   fresh.push(row);
  }
  if(overlap||!page.paging?.next)break;
  const after=page.paging.cursors?.after;
  if(!after||cursors.has(after))throw Error('Invalid pagination');
  cursors.add(after);params.after=after;
 }
 if(check||!fresh.length)return fresh.length;
 const temp=await fs.mkdtemp(path.join(site,'.ig-sync-'));
 const added=[];
 try{
  for(const row of fresh){
   const id=key(row.permalink);
   const items=row.media_type==='CAROUSEL_ALBUM'?row.children?.data:[row];
   if(!items?.length||row.children?.paging?.next)throw Error('Incomplete carousel');
   const post={date:new Date(row.timestamp).toISOString(),caption:row.caption||'',url:row.permalink.split(/[?#]/)[0],media:[]};
   for(const [i,item] of items.entries()){
    const video=item.media_type==='VIDEO';
    if(!['VIDEO','IMAGE'].includes(item.media_type))throw Error('Unsupported media type');
    async function store(url,ext){
     const name='ig-'+id+'-'+i+ext;
     await save(url,path.join(temp,name),ext==='.mp4');
     return '/instagram/'+name;
    }
    if(video&&!item.media_url&&item.thumbnail_url){
     post.media.push({src:await store(item.thumbnail_url,'.webp'),video:false,instagramOnly:true});
    }else{
     const src=await store(item.media_url,video?'.mp4':'.webp');
     const media={src,video};
     if(video&&item.thumbnail_url)media.poster=await store(item.thumbnail_url,'.webp');
     post.media.push(media);
    }
   }
   posts.push(post);
  }
  posts.sort((a,b)=>b.date.localeCompare(a.date));
  const files=await fs.readdir(temp);
  // Reserve headroom above the existing 942 MB Pages build.
  const archive=path.join(site,'public/instagram');
  let bytes=0;
  for(const name of await fs.readdir(archive)){
   if(name.startsWith('ig-'))bytes+=(await fs.stat(path.join(archive,name))).size;
  }
  for(const name of files){
   const file=path.join(temp,name);
   bytes+=(await fs.stat(file)).size;
   if(bytes>45_000_000)throw Error('Review release size before publishing');
   const dest=path.join(site,'public/instagram',name);
   await fs.copyFile(file,dest,fs.constants.COPYFILE_EXCL);
   added.push(dest);
  }
  const next=path.join(temp,'feed.json');
  await fs.writeFile(next,JSON.stringify(posts,null,2)+'\n');
  await fs.rename(next,feed);
  return fresh.length;
 }catch(error){
  for(const file of added)await fs.unlink(file);
  throw error;
 }finally{await fs.rm(temp,{recursive:true,force:true})}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 sync({check:process.argv.includes('--check')}).then(n=>console.log('New posts:',n)).catch(error=>{
  console.error(error.message.startsWith('Meta HTTP')?error.message:'Instagram import failed. Existing feed retained.');
  process.exitCode=1;
 });
}
