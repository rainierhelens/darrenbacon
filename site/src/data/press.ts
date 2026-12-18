export type PressItem = {
  title: string;
  outlet: string;
  /** e.g. 'Interview', 'Talk', 'Award', 'Feature' */
  kind: string;
  year?: string;
  href?: string;
};

// Speaking engagements and press. GDC Vault links are the recorded panels.
// The 2015 and 2017 portfolio reviews were not recorded; those hrefs are the
// archived official GDC schedule pages that list Darren on the session.
export const press: PressItem[] = [
  {
    title: 'Killer Art Portfolio or Portfolio Killer, Part 1: Advice from Industry Artists',
    outlet: 'Game Developers Conference (GDC)',
    kind: 'Speaker',
    year: '2026',
    href: 'https://gdcvault.com/play/1035894/Killer-Art-Portfolio-or-Portfolio',
  },
  {
    title: 'Killer Portfolio or Portfolio Killer: Advice from Industry Artists',
    outlet: 'Game Developers Conference (GDC)',
    kind: 'Speaker',
    year: '2018',
    href: 'https://www.gdcvault.com/play/1024973/Killer-Portfolio-or-Portfolio-Killer',
  },
  {
    title: 'Killer Portfolio or Portfolio Killer: Part 2, Portfolio Reviews',
    outlet: 'Game Developers Conference (GDC)',
    kind: 'Speaker',
    year: '2017',
    href: 'https://web.archive.org/web/20170210110120/http://schedule.gdconf.com/session/killer-portfolio-or-portfolio-killer-part-2-portfolio-reviews',
  },
  {
    title: 'Killer Portfolio or Portfolio Killer: Part 2 - Portfolio Reviews',
    outlet: 'Game Developers Conference (GDC)',
    kind: 'Speaker',
    year: '2015',
    href: 'https://web.archive.org/web/20150327140821/http://schedule.gdconf.com/session/killer-portfolio-or-portfolio-killer-part-2-portfolio-reviews',
  },
  {
    title: 'World Building for Games with Darren Bacon',
    outlet: 'Art Department Podcast',
    kind: 'Interview',
    year: '2025',
    href: 'https://www.youtube.com/watch?v=OctDHjq_veY',
  },
  {
    title: 'Interview: Darren Bacon (pp. 34–41)',
    outlet: 'ImagineFX',
    kind: 'Interview',
    year: '2019',
    href: 'https://www.creativebloq.com/news/create-dynamic-game-art-with-imaginefx',
  },
  {
    title: 'Tilting Reality',
    outlet: 'ImagineFX',
    kind: 'Feature',
    year: '2016',
    href: 'https://www.creativebloq.com/features/is-vr-about-to-revolutionise-the-digital-art-industry',
  },
  {
    title: 'The Best Video Game Concept Art of 2015',
    outlet: 'Kotaku',
    kind: 'Feature',
    year: '2016',
    href: 'https://kotaku.com/the-best-video-game-concept-art-of-2015-1749190177',
  },
  {
    title: 'This “Halo 5” Concept Art is Downright Gorgeous',
    outlet: 'Tech Insider',
    kind: 'Feature',
    year: '2015',
    href: 'https://www.businessinsider.com/halo-5-concept-art-2015-11',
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
    year: '2022',
    href: 'https://midnightsociety.news/intercept/our-new-studio-art-director/',
  },
  {
    title: "Dr Disrespect's Midnight Society Adds Halo Veteran To The Team",
    outlet: 'GGRecon',
    kind: 'Feature',
    year: '2022',
    href: 'https://www.ggrecon.com/articles/dr-disrespects-midnight-society-adds-halo-veteran-to-the-team/',
  },
  {
    title: 'Halo veteran Darren Bacon joins Midnight Society',
    outlet: 'GINX',
    kind: 'Feature',
    year: '2022',
    href: 'https://www.ginx.tv/en/halo-darren-bacon-midnight-society',
  },
  {
    title: "Dr. Disrespect's Midnight Society Adds Halo Series Veteran as Studio Art Director",
    outlet: 'Wicked Good Gaming',
    kind: 'Feature',
    year: '2022',
    href: 'https://wickedgoodgaming.com/dr-disrespects-midnight-society-adds-halo-series-veteran-as-studio-art-director/',
  },
];
