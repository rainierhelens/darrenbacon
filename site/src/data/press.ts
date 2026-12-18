export type PressFormat = 'talk' | 'podcast' | 'article';

export type PressItem = {
  title: string;
  outlet: string;
  /** e.g. 'Interview', 'Talk', 'Award', 'Feature' */
  kind: string;
  /** Scannable media type for the About tiles. */
  format: PressFormat;
  year?: string;
  href?: string;
  /** Optional tile image filename in /images/press. */
  image?: string;
  /** How the tile crops the preview. Defaults to cover. */
  imageFit?: 'cover' | 'contain';
};

export const pressFormatLabel: Record<PressFormat, string> = {
  talk: 'Talk',
  podcast: 'Podcast',
  article: 'Article',
};

// Speaking engagements and press. GDC Vault links are the recorded panels.
// The 2015 and 2017 portfolio reviews were not recorded; those hrefs are the
// archived official GDC schedule pages that list Darren on the session.
// Tile images are Open Graph / preview stills captured from each source
// (or the Creative Bloq issue announcement for the Magzter-gated ImagineFX
// interview). Older GDC schedule pages only expose the conference mark.
export const press: PressItem[] = [
  {
    title: 'Killer Art Portfolio or Portfolio Killer, Part 1: Advice from Industry Artists',
    outlet: 'Game Developers Conference (GDC)',
    kind: 'Speaker',
    format: 'talk',
    year: '2026',
    href: 'https://gdcvault.com/play/1035894/Killer-Art-Portfolio-or-Portfolio',
    image: 'gdc-2026-killer-art-portfolio.png',
  },
  {
    title: 'Killer Portfolio or Portfolio Killer: Advice from Industry Artists',
    outlet: 'Game Developers Conference (GDC)',
    kind: 'Speaker',
    format: 'talk',
    year: '2018',
    href: 'https://www.gdcvault.com/play/1024973/Killer-Portfolio-or-Portfolio-Killer',
    image: 'gdc-2018-killer-portfolio.png',
    imageFit: 'contain',
  },
  {
    title: 'Killer Portfolio or Portfolio Killer: Part 2, Portfolio Reviews',
    outlet: 'Game Developers Conference (GDC)',
    kind: 'Speaker',
    format: 'talk',
    year: '2017',
    href: 'https://web.archive.org/web/20170210110120/http://schedule.gdconf.com/session/killer-portfolio-or-portfolio-killer-part-2-portfolio-reviews',
    image: 'gdc-2017-portfolio-reviews.png',
    imageFit: 'contain',
  },
  {
    title: 'Killer Portfolio or Portfolio Killer: Part 2 - Portfolio Reviews',
    outlet: 'Game Developers Conference (GDC)',
    kind: 'Speaker',
    format: 'talk',
    year: '2015',
    href: 'https://web.archive.org/web/20150327140821/http://schedule.gdconf.com/session/killer-portfolio-or-portfolio-killer-part-2-portfolio-reviews',
    image: 'gdc-2015-portfolio-reviews.png',
    imageFit: 'contain',
  },
  {
    title: 'World Building for Games with Darren Bacon',
    outlet: 'Art Department Podcast',
    kind: 'Interview',
    format: 'podcast',
    year: '2025',
    href: 'https://www.youtube.com/watch?v=OctDHjq_veY',
    image: 'art-department-podcast-world-building.jpg',
  },
  {
    title: 'January Jottings (Halo Mythos Artist’s Corner)',
    outlet: 'Halo Waypoint',
    kind: 'Feature',
    format: 'article',
    year: '2023',
    href: 'https://www.halowaypoint.com/news/january-jottings',
    image: 'halo-waypoint-january-jottings.jpg',
  },
  {
    // Jan 2019 interview and portfolio by Gary Evans. Magzter hosts the story;
    // tile is the issue cover from the Creative Bloq announcement.
    title: 'Interview: Darren Bacon (pp. 34–41)',
    outlet: 'ImagineFX',
    kind: 'Interview',
    format: 'article',
    year: '2019',
    href: 'https://www.magzter.com/stories/Entertainment/ImagineFX/Darren-Bacon',
    image: 'imaginefx-darren-bacon-interview.jpg',
    imageFit: 'contain',
  },
  {
    title: 'Tilting Reality',
    outlet: 'ImagineFX',
    kind: 'Feature',
    format: 'article',
    year: '2016',
    href: 'https://www.creativebloq.com/features/is-vr-about-to-revolutionise-the-digital-art-industry',
    image: 'imaginefx-tilting-reality.jpg',
  },
  {
    title: 'The Best Video Game Concept Art of 2015',
    outlet: 'Kotaku',
    kind: 'Feature',
    format: 'article',
    year: '2016',
    href: 'https://kotaku.com/the-best-video-game-concept-art-of-2015-1749190177',
    image: 'kotaku-best-concept-art-2015.jpg',
  },
  {
    title: 'The Art Of Halo 5',
    outlet: 'Kotaku',
    kind: 'Feature',
    format: 'article',
    year: '2015',
    href: 'https://kotaku.com/the-spaceships-and-spartans-of-halo-5-1745171715',
    image: 'kotaku-art-of-halo-5.jpg',
  },
  {
    // Nov 19, 2015. Canonical URL and current masthead are Business Insider.
    title: 'This ‘Halo 5’ concept art is downright gorgeous',
    outlet: 'Business Insider',
    kind: 'Feature',
    format: 'article',
    year: '2015',
    href: 'https://www.businessinsider.com/halo-5-concept-art-2015-11',
    image: 'business-insider-halo-5-concept-art.jpg',
  },
  {
    title: 'Halo 5 Concept Art Sampling Revealed',
    outlet: 'IGN',
    kind: 'Feature',
    format: 'article',
    year: '2015',
    href: 'https://www.ign.com/articles/2015/11/11/halo-5-concept-art-sampling-revealed',
    image: 'ign-halo-5-concept-art.jpg',
  },
  {
    title: 'World Building and Art Direction of Destiny',
    outlet: '80 Level',
    kind: 'Feature',
    format: 'article',
    year: '2015',
    href: 'https://80.lv/articles/world-building-and-art-direction-of-destiny',
    image: '80-level-destiny-world-building.jpg',
  },
  {
    title: 'Destiny’s concept art is as beautiful as the game itself',
    outlet: 'VG247',
    kind: 'Feature',
    format: 'article',
    year: '2014',
    href: 'https://www.vg247.com/destinys-concept-art-is-as-beautiful-as-the-game-itself',
    image: 'vg247-destiny-concept-art.jpg',
  },
  {
    title: 'Destiny concept art featured in gallery exhibition',
    outlet: 'Polygon',
    kind: 'Feature',
    format: 'article',
    year: '2013',
    href: 'https://www.polygon.com/2013/10/27/5031974/destiny-concept-art-featured-in-gallery-exhibition/',
    image: 'polygon-destiny-gallery.jpg',
  },
  {
    title: 'Destiny Drawing Board: Duke MK.44',
    outlet: 'Bungie.net',
    kind: 'Feature',
    format: 'article',
    year: '2013',
    href: 'https://www.bungie.net/7/en/News/Article/11068/7_Destiny-Drawing-Board-Duke-MK44',
    image: 'bungie-destiny-drawing-board-duke.jpg',
  },
];

// Midnight Society Studio Art Director hire coverage (Feb 2022 PR blast).
// Tracked for reference only — not rendered in Press & recognition, homepage
// "Featured in" counts, or person schema. Original studio URL
// midnightsociety.com/blog/darren-bacon-art-director is dead; MSN mirror holds the interview.
export const pressTracked: PressItem[] = [
  {
    title: 'New Studio Art Director',
    outlet: 'Midnight Society News',
    kind: 'Interview',
    format: 'article',
    year: '2022',
    href: 'https://midnightsociety.news/intercept/our-new-studio-art-director/',
  },
  {
    title: "Dr Disrespect's Midnight Society Adds Halo Veteran To The Team",
    outlet: 'GGRecon',
    kind: 'Feature',
    format: 'article',
    year: '2022',
    href: 'https://www.ggrecon.com/articles/dr-disrespects-midnight-society-adds-halo-veteran-to-the-team/',
  },
  {
    title: 'Halo veteran Darren Bacon joins Midnight Society',
    outlet: 'GINX',
    kind: 'Feature',
    format: 'article',
    year: '2022',
    href: 'https://www.ginx.tv/en/halo-darren-bacon-midnight-society',
  },
  {
    title: "Dr. Disrespect's Midnight Society Adds Halo Series Veteran as Studio Art Director",
    outlet: 'Wicked Good Gaming',
    kind: 'Feature',
    format: 'article',
    year: '2022',
    href: 'https://wickedgoodgaming.com/dr-disrespects-midnight-society-adds-halo-series-veteran-as-studio-art-director/',
  },
];
