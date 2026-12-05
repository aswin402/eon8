export interface BlogTagArchive {
  slug: string;
  label: string;
  description: string;
  keywords: string[];
}

export interface BlogAuthorArchive {
  slug: string;
  name: string;
  role: string;
  bio: string;
}

export const BLOG_TAG_SLUGS = [
  'art-agency',
  'b2bmarketingstrategy',
  'collectible-avatar',
  'delete-negative-reivews',
  'digital-marketing-agency',
  'digital-marketing-service',
  'digital-marketing-service-in-chennai',
  'discord',
  'discord-bot',
  'discord-bot-creation',
  'discord-community',
  'discord-community-building',
  'discord-marketing-agency',
  'discord-promotion',
  'game-marketing-agency',
  'google-ads-service-in-chennai',
  'influencer',
  'instagram-marketing',
  'instagram-marketing-agency',
  'linkedin-marketing-agency',
  'nft-advertising',
  'nft-marketing',
  'nft-marketing-agency',
  'nft-promotion',
  'nft-twitter-marketing',
  'nftinfluencermarketing',
  'online-content-removal',
  'online-reputation-agency',
  'online-reputation-services',
  'orm-agency',
  'orm-agency-in-singapore',
  'orm-packages',
  'orm-services',
  'orm-services-in-chennai',
  'orm-services-in-singapore',
  'ppc-services',
  'ppc-services-in-chennai',
  'promote-nft-on-discord',
  'reddit',
  'reddit-nft',
  'remove-bad-reviews',
  'remove-consumer-complaints',
  'remove-gmb-reviews',
  'remove-google-my-business-reviews',
  'remove-google-negative-reviews',
  'remove-negative-content',
  'remove-negative-search-results',
  'seo-services',
  'seo-services-in-chennai',
  'social-media-marketing-service',
  'social-media-marketing-service-in-chennai',
  'twitter-marketing',
  'video-game-marketing-agency',
  'web3',
] as const;

const TAG_LABEL_OVERRIDES: Record<string, string> = {
  b2bmarketingstrategy: 'B2B Marketing Strategy',
  'delete-negative-reivews': 'Delete Negative Reviews',
  nftinfluencermarketing: 'NFT Influencer Marketing',
  'nft-advertising': 'NFT Advertising',
  'nft-marketing': 'NFT Marketing',
  'nft-marketing-agency': 'NFT Marketing Agency',
  'nft-promotion': 'NFT Promotion',
  'nft-twitter-marketing': 'NFT Twitter Marketing',
  'orm-agency': 'ORM Agency',
  'orm-agency-in-singapore': 'ORM Agency in Singapore',
  'orm-packages': 'ORM Packages',
  'orm-services': 'ORM Services',
  'orm-services-in-chennai': 'ORM Services in Chennai',
  'orm-services-in-singapore': 'ORM Services in Singapore',
  'ppc-services': 'PPC Services',
  'ppc-services-in-chennai': 'PPC Services in Chennai',
  'promote-nft-on-discord': 'Promote NFT on Discord',
  'reddit-nft': 'Reddit NFT',
  'remove-gmb-reviews': 'Remove GMB Reviews',
  'seo-services': 'SEO Services',
  'seo-services-in-chennai': 'SEO Services in Chennai',
  web3: 'Web3',
};

const STOP_WORDS = new Set(['in', 'on', 'of', 'the', 'and', 'for', 'my', 'to', 'a']);

export function formatTagLabel(slug: string): string {
  const clean = slug.trim().toLowerCase();
  if (TAG_LABEL_OVERRIDES[clean]) return TAG_LABEL_OVERRIDES[clean];
  return clean
    .split('-')
    .filter(Boolean)
    .map((part) => {
      if (part === 'seo' || part === 'ppc' || part === 'orm' || part === 'nft' || part === 'gmb' || part === 'b2b' || part === 'ai') {
        return part.toUpperCase();
      }
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(' ');
}

export function resolveTagArchive(rawSlug: string): BlogTagArchive {
  const slug = rawSlug.trim().toLowerCase();
  const label = formatTagLabel(slug);
  const tokens = label
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
  return {
    slug,
    label,
    description: `Browse EON8 articles, strategy guides, and insights tagged with ${label}.`,
    keywords: tokens.length ? tokens : [slug],
  };
}

export const BLOG_AUTHOR_ARCHIVES: Record<string, BlogAuthorArchive> = {
  'admin-eon': {
    slug: 'admin-eon',
    name: 'EON8 Editorial Team',
    role: 'Digital Growth, AI & Web3 Strategists',
    bio: 'In-house SEO, performance marketing, reputation management, AI automation, and Web3 strategists publishing research-backed playbooks from EON8.',
  },
  bala: {
    slug: 'bala',
    name: 'Bala',
    role: 'Growth & Digital Marketing Strategist at EON8',
    bio: 'Bala leads strategic digital growth, search visibility, social media performance, and Web3 community initiatives at EON8.',
  },
  editoreon: {
    slug: 'editoreon',
    name: 'EON8 Editorial Desk',
    role: 'Research & Content Team',
    bio: 'Dedicated editorial analysts at EON8 covering SEO, ORM, paid media, AI agents, and emerging blockchain marketing trends.',
  },
};

export const BLOG_AUTHOR_SLUGS = Object.keys(BLOG_AUTHOR_ARCHIVES);

export function resolveAuthorArchive(rawSlug: string): BlogAuthorArchive {
  const slug = rawSlug.trim().toLowerCase();
  if (BLOG_AUTHOR_ARCHIVES[slug]) return BLOG_AUTHOR_ARCHIVES[slug];
  const formatted = formatTagLabel(slug);
  return {
    slug,
    name: formatted,
    role: 'EON8 Contributor',
    bio: `Read digital marketing, SEO, AI, and Web3 articles published by ${formatted} on the EON8 blog.`,
  };
}
