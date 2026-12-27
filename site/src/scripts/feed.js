import posts from '../data/feed.json';
function initFeed(){
 const feed=document.getElementById('feed');
 if(!feed||feed.dataset.ready)return;
 feed.dataset.ready='true';
const byId=id=>feed.querySelector("#"+id);
const entries=byId('entries'),end=byId('end'),tiles=byId('tiles'),grid=byId('grid'),stream=byId('stream');
const profile=feed.querySelector('.feed-head a').href;
const header=document.querySelector('body > header');
const playbackEvents=new AbortController();
const {signal}=playbackEvents;
let active=null, playbackFrame=0;

// Keep playback separate from the generous preload distance. Only switch
// players on a change of focus, so a manual pause survives small scrolls.
function focusVideo(next,autoplay=true){
 if(next===active)return;
 active?.pause();
 active=next;
 if(next&&autoplay){
  next.muted=true;
  next.play().catch(()=>{}); // Native controls remain usable if autoplay is blocked.
 }
}
function updatePlayback(){
 playbackFrame=0;
 if(document.hidden||entries.hidden||!feed.isConnected)return focusVideo(null);
 const top=Math.max(0,header?.getBoundingClientRect().bottom??0);
 const center=(top+innerHeight)/2;
 let closest=null,distance=Infinity;
 for(const video of entries.querySelectorAll('video')){
  const rect=video.getBoundingClientRect();
  const visible=Math.min(rect.bottom,innerHeight)-Math.max(rect.top,top);
  if(!rect.height||visible<Math.min(rect.height,innerHeight-top)*0.5)continue;
  const delta=Math.abs(rect.top+rect.height/2-center);
  if(delta<distance){closest=video;distance=delta}
 }
 focusVideo(closest);
}
function schedulePlayback(){
 if(!playbackFrame&&!signal.aborted)playbackFrame=requestAnimationFrame(updatePlayback);
}
window.addEventListener('scroll',schedulePlayback,{passive:true,signal});
window.addEventListener('resize',schedulePlayback,{signal});
window.addEventListener('pageshow',schedulePlayback,{signal});
window.addEventListener('pagehide',()=>focusVideo(null),{signal});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)focusVideo(null);
 else schedulePlayback();
},{signal});
entries.addEventListener('play',e=>{
 if(e.target.paused)return;
 if(document.hidden||entries.hidden)e.target.pause();
 else focusVideo(e.target,false);
},{capture:true,signal});
const sizeObserver=new ResizeObserver(schedulePlayback);
sizeObserver.observe(entries);
function make(tag,parent,label,cls){
 const el=document.createElement(tag);
 if(label)el.textContent=label;
 if(cls)el.className=cls;
 parent.append(el);
 return el;
}
function link(parent,url,label,cls){
 const a=make('a',parent,label,cls);
 a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function icon(el,label,path){
 el.setAttribute('aria-label',label);el.title=label;
 el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>';
}
function caption(box,text){
 const p=make('p',box,null,'caption');
 const chars=Array.from(text);
 function draw(short){
  p.replaceChildren();
  link(p,profile,'artofbacon','handle');p.append('  ');
  const clipped=short&&chars.length>150;
  const visible=clipped?chars.slice(0,145).join('').replace(/\s+\S*$/,'')+'…':text;
  for(const s of visible.split(/(#[\p{L}\p{N}_]+)/gu)){
   if(s.startsWith('#'))make('span',p,s,'tag');else p.append(s);
  }
  if(chars.length>150){
   p.append(' ');
   const toggle=make('button',p,clipped?'more':'less');
   toggle.setAttribute('aria-expanded',String(!clipped));
   toggle.onclick=()=>{draw(!short);p.querySelector('button').focus({preventScroll:true})};
  }
 }
 draw(true);
}
const nearby='IntersectionObserver' in window?new IntersectionObserver(changes=>{
 for(const change of changes){
  const box=change.target;
  if(!change.isIntersecting){
   box.querySelector('video')?.pause();
  }else if(box.startMedia){
   box.startMedia();
   delete box.startMedia;
  }
 }
},{rootMargin:'1100px 0px'}):null;
function render(post){
 const box=make('article',entries),line=make('div',box,null,'byline');
 make('span',line,null,'portrait');
 link(line,profile,'artofbacon','handle');
 const date=new Date(post.date);
 make('time',line,date.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})).dateTime=date.toISOString();
 const frame=make('figure',box);
 const media=post.media;
 let index=0,item,output;
 function slide(n){
 index=(n+media.length)%media.length;
 const m=media[index];
 if(item===active&&item)focusVideo(null);
 item?.remove();
 item=document.createElement(m.video?'video':'img');
 if(m.video){
  item.controls=true;
  item.playsInline=true;
  item.defaultMuted=true;
  item.muted=true;
  item.loop=true;
  item.preload='metadata';
  if(m.poster)item.poster=m.poster;
  item.setAttribute('aria-label',post.caption||'Video');
 }
 else item.alt=m.alt||post.caption||'Artwork by Darren Bacon';
 const current=item;
 current.onerror=()=>{
  if(current!==item)return;
  const fallback=document.createElement('div');
  fallback.className='media-unavailable';
  fallback.textContent='Media temporarily unavailable';
  current.replaceWith(fallback);item=fallback;
  schedulePlayback();
 };
 frame.classList.toggle('playing-media',!!m.video);
 item.src=m.src;frame.prepend(item);
 schedulePlayback();
 if(output)output.textContent=(index+1)+' / '+media.length;
 }
 if(media.length>1){
 const c=make('div',frame);c.className='controls';
 const prev=make('button',c,'←');output=make('output',c);const next=make('button',c,'→');
 prev.setAttribute('aria-label','Previous image');next.setAttribute('aria-label','Next image');
 prev.onclick=()=>slide(index-1);next.onclick=()=>slide(index+1);
 let start;frame.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true});
 frame.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],d=start.clientX-t.clientX;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(start.clientY-t.clientY))slide(index+Math.sign(d));start=null},{passive:true});
 }
 if(nearby){
  frame.classList.add('pending');
  box.startMedia=()=>{frame.classList.remove('pending');slide(0)};
  nearby.observe(box);
 }else slide(0);
 const actions=make('div',box,null,'actions');
 if(post.url){
  icon(link(actions,post.url),'View comments on Instagram','M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5a9 9 0 1 1 16.5-4.5Z');
  const share=make('button',actions);
  icon(share,'Share post','M22 2 9 14 2 10 22 2 14 22 9 14');
  const label=media[0].instagramOnly?'Watch on Instagram ↗':'Original post ↗';
  const original=link(actions,post.url,label,'original');
  share.onclick=async()=>{
   try{
    if(navigator.share)await navigator.share({url:post.url});
    else{
     await navigator.clipboard.writeText(post.url);
     original.textContent='Link copied';
     setTimeout(()=>original.textContent=label,1800);
    }
   }catch(e){if(e.name!=='AbortError')window.prompt('Copy post link',post.url)}
  };
 }
 if(post.caption)caption(box,post.caption);
}
let at=0;
const observer='IntersectionObserver' in window?new IntersectionObserver(changes=>{
 if(changes.some(c=>c.isIntersecting)&&!entries.hidden)load();
},{rootMargin:'700px 0px'}):null;
function load(count=3){
 observer?.disconnect();
 const batch=posts.slice(at,at+count);
 batch.forEach(render);at+=batch.length;
 if(at<posts.length)observer?.observe(end);
 else end.textContent='You’re all caught up.';
}
function layout(isGrid){
 entries.hidden=isGrid;tiles.hidden=!isGrid;end.hidden=isGrid;
 grid.setAttribute('aria-pressed',String(isGrid));stream.setAttribute('aria-pressed',String(!isGrid));
 if(isGrid)focusVideo(null);
 else schedulePlayback();
}
grid.onclick=()=>{
 layout(true);
 if(tiles.childElementCount)return;
 posts.forEach((post,i)=>{
  const btn=make('button',tiles),m=post.media[0];
  const label='Open post '+(i+1)+' of '+posts.length;
  btn.setAttribute('aria-label',label);
  if(m.video||m.instagramOnly)icon(btn,label,'M5 3 21 12 5 21Z');
  else if(post.media.length>1)icon(btn,label,'M3 3H17V17H3ZM7 21H21V7');
  if(!m.video||m.poster){
   const img=make('img',btn);img.alt='';img.loading='lazy';img.src=m.poster||m.src;
  }
  btn.onclick=()=>{
   layout(false);
   if(i>=at)load(i-at+1);
   const article=entries.children[i];
   article.scrollIntoView({block:'start',behavior:'instant'});
   article.querySelector('a').focus({preventScroll:true});
  };
 });
};
stream.onclick=()=>layout(false);
load(observer?3:posts.length);
 document.addEventListener('astro:before-swap',()=>{
  playbackEvents.abort();
  cancelAnimationFrame(playbackFrame);
  sizeObserver.disconnect();
  focusVideo(null);
  nearby?.disconnect();
  observer?.disconnect();
  entries.querySelectorAll('video').forEach(v=>v.pause());
 },{once:true});
}
document.addEventListener('astro:page-load',initFeed);
initFeed();
