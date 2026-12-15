/** Presentation copy for /next/ only. Facts stay in the existing data modules. */

export const nextNav = [
  { label: 'Work', href: '/next/art-direction/' },
  { label: 'Concept', href: '/next/concept/' },
  { label: 'About', href: '/next/about/' },
] as const;

export const nextContactHref = '/next/contact/';
export const nextContactLabel = 'Start a conversation';

export const nextHomeStill = '/images/halo/halo10.jpg';

export const nextHome = {
  headline: 'Darren Bacon, Art Director.',
  lead: 'Art direction for Halo, Destiny, and Marathon, from franchise vision through live operations.',
} as const;

export const nextAbout = {
  paragraphs: [
    'Art director with two decades of experience stewarding some of the most beloved franchises in entertainment. I lead art teams and shape visual strategy, from the first vision frame to what millions of players see and interact with in a live product every day.',
    "I've done senior concept work on Destiny at Bungie, served as Art Director on Halo Infinite at 343 Industries and DEADROP at Midnight Society, and now lead Commerce & Events art on Marathon back at Bungie. Earlier, I designed and painted at Disney and Industrial Light & Magic.",
    'That span of work taught me how a franchise holds together visually, and how to evolve it without losing what audiences already trust.',
  ],
} as const;

export const nextWorkLead =
  'Case studies from Halo Infinite, DEADROP, and Marathon: art direction across AAA production and open development.';

export const nextConceptLead = 'Browse work by franchise.';

export const nextContact = {
  title: 'Contact',
  lead: 'Open to art and creative leadership roles, franchise stewardship, studio conversations, collaborations, and press. I reply within two business days.',
} as const;

export function joinList(items: readonly string[]): string {
  if (items.length <= 1) return items[0] ?? '';
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}
