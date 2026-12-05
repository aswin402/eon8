import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ALL_SERVICE_SLUGS } from '../src/pages/services/types.ts';
import { BLOG_CATEGORIES_LIST, BLOG_POSTS_SUMMARIES } from '../src/pages/blog/blogIndexData.ts';
import { policyPagesData } from '../src/pages/policy/policyPagesData.ts';
import { cryptoMarketingAgencyData } from '../src/pages/crypto/data/cryptoMarketingAgencyData.ts';
import { ieoListingData } from '../src/pages/crypto/data/ieoListingData.ts';
import { influencerAgencyData } from '../src/pages/influencer/data/influencerAgencyData.ts';
import { instagramInfluencerData } from '../src/pages/influencer/data/instagramInfluencerData.ts';
import { twitterInfluencerData } from '../src/pages/influencer/data/twitterInfluencerData.ts';
import { tiktokInfluencerData, youtubeInfluencerData } from '../src/pages/influencer/data/creatorPlatformData.ts';

export interface ManifestPageSeo {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  noIndex?: boolean;
  inSitemap?: boolean;
  priority?: string;
  changefreq?: string;
}

export interface ManifestBlogPostSeo {
  id: number;
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  ogImage?: string;
  dateIso: string;
  author: string;
  category: string;
}

export interface SeoManifest {
  generatedAt: string;
  baseUrl: string;
  defaultOgImage: string;
  pages: Record<string, ManifestPageSeo>;
  blogPosts: Record<string, ManifestBlogPostSeo>;
  blogCategories: Record<string, string>;
  redirects: Record<string, string>;
}

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(currentDir, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const BASE_URL = 'https://www.eon8.com';
const DEFAULT_OG_IMAGE = `${BASE_URL}/wp-content/uploads/2022/07/banner-1.jpg`;

const EXCLUDED_SITEMAP_SLUGS = new Set<string>([
  'nft-marketing-services-testing',
  'ads-amazon-marketing-agency',
  'instagram-marketing-funnel',
  'seo-services-funnel',
]);

function slugifyCategory(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeImageUrl(img?: string): string | undefined {
  if (!img || !img.trim()) return undefined;
  const trimmed = img.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `${BASE_URL}${trimmed.startsWith('/') ? trimmed : `/${trimmed}`}`;
}

async function importFirstObjectExport(filePath: string): Promise<Record<string, unknown> | null> {
  const mod = (await import(pathToFileURL(filePath).href)) as Record<string, unknown>;
  for (const value of Object.values(mod)) {
    if (value && typeof value === 'object' && 'title' in value) {
      return value as Record<string, unknown>;
    }
  }
  return null;
}

async function buildManifest(): Promise<void> {
  const pages: Record<string, ManifestPageSeo> = {};

  const addPage = (routeKey: string, entry: ManifestPageSeo) => {
    const cleanKey = routeKey.replace(/^\/+|\/+$/g, '');
    pages[cleanKey] = entry;
  };

  // 1. Core Brand, AI, ChatGPT Ads, Portfolio, Blog Index & Utility Routes
  const homeSeo: ManifestPageSeo = {
    title: 'Digital Marketing Agency | AI, SEO & Web3 Services | EON8',
    description:
      'Partner with EON8 for AI-powered digital marketing, SEO, web development, performance marketing, branding, Web3 solutions, and business growth strategies.',
    canonicalPath: '/',
    inSitemap: true,
    priority: '1.0',
    changefreq: 'daily',
  };
  addPage('', homeSeo);
  addPage('home-page', { ...homeSeo, inSitemap: false });
  addPage('new-home', { ...homeSeo, inSitemap: false });
  addPage('gallery', { ...homeSeo, inSitemap: false });

  const aboutSeo: ManifestPageSeo = {
    title: 'About Eon8 Digital Marketing Agency',
    description:
      'At Eon8 you can get 360-degree Digital Marketing solution and online marketing services for brands and businesses to maintain digital presents.',
    canonicalPath: '/about-us',
    inSitemap: true,
    priority: '0.8',
    changefreq: 'monthly',
  };
  addPage('about-us', aboutSeo);
  addPage('about', { ...aboutSeo, inSitemap: false });

  addPage('contact', {
    title: "Contact Us | Let's Build Your Brand - Eon8",
    description:
      'At Eon8, we take your business to the next level with digital marketing and branding. Contact us & Get a Free Quote NOW.',
    canonicalPath: '/contact',
    inSitemap: true,
    priority: '0.8',
    changefreq: 'monthly',
  });

  addPage('thank-you', {
    title: 'Thank You | EON8 Digital Marketing Agency',
    description:
      'Thank you for reaching out to EON8. Our digital marketing and AI specialists will connect with you shortly.',
    canonicalPath: '/thank-you',
    noIndex: true,
    inSitemap: false,
  });

  addPage('ai-agent-development-services', {
    title: 'AI Agent Development Services for Business Growth',
    description:
      'Get advanced AI agent development services tailored to your business. Build scalable, personalized AI agents to automate tasks and boost productivity.',
    canonicalPath: '/ai-agent-development-services',
    inSitemap: true,
    priority: '0.9',
    changefreq: 'weekly',
  });

  const aiVideoSeo: ManifestPageSeo = {
    title: 'AI Video Creation Services | AI Video Production Company | EON8',
    description:
      'Create engaging AI-powered videos for your business with EON8. We deliver high-quality AI video creation services for marketing, branding, training, and promotions.',
    canonicalPath: '/ai-video-creation',
    inSitemap: true,
    priority: '0.9',
    changefreq: 'weekly',
  };
  addPage('ai-video-creation', aiVideoSeo);
  addPage('ai-video-agency', { ...aiVideoSeo, inSitemap: false });

  addPage('chatgpt-ads-agency', {
    title: 'ChatGPT Ads Agency in India | EON8',
    description:
      'EON8 is a ChatGPT Ads agency in India. We set up, run and optimise ChatGPT ads with AEO/GEO so your brand shows up in AI answers and ads.',
    canonicalPath: '/chatgpt-ads-agency',
    inSitemap: true,
    priority: '0.9',
    changefreq: 'weekly',
  });

  addPage('chatgpt-ads-agency/blog', {
    title: 'Blog | EON8',
    description: 'Articles on ChatGPT visibility, local business discovery, and ads.',
    canonicalPath: '/chatgpt-ads-agency/blog',
    inSitemap: true,
    priority: '0.8',
    changefreq: 'weekly',
  });

  addPage('chatgpt-ads-agency/education', {
    title: 'AI Visibility Education | EON8',
    description: 'Practical lessons on auditing and improving AI visibility.',
    canonicalPath: '/chatgpt-ads-agency/education',
    inSitemap: true,
    priority: '0.8',
    changefreq: 'monthly',
  });

  const blogListSeo: ManifestPageSeo = {
    title: 'Digital Marketing Blogs & Social Media Blogs Provider in Chennai',
    description:
      'Stay updated with the latest news, events, and other interesting information on Digital Marketing, Amazon Advertising, Web Development, ORM and much more!',
    canonicalPath: '/blog',
    inSitemap: true,
    priority: '0.9',
    changefreq: 'daily',
  };
  addPage('blog', blogListSeo);
  addPage('digital-marketing-blog', { ...blogListSeo, inSitemap: false });

  // Portfolio & Case Studies
  addPage('works', {
    title: 'Our Works, Portfolio & Case Study - Eon8',
    description:
      'Readout online marketing and branding case study for Poorvika, Cake Square, Ramraj, TVS, Chettinad Health City, NAC Jewelry.',
    canonicalPath: '/works',
    inSitemap: true,
    priority: '0.8',
    changefreq: 'monthly',
  });
  addPage('case-study-poorvika', {
    title: 'Poorvika Case Study: Digital Growth Strategy | Eon8',
    description:
      'Poorvika generated never before seen sales and revenue numbers by partnering with our marketing agency. We have compiled the practices in the case study.',
    canonicalPath: '/case-study-poorvika',
    ogImage: normalizeImageUrl('/wp-content/themes/eon8/assets/img/poorvika.jpg'),
    inSitemap: true,
    priority: '0.8',
    changefreq: 'monthly',
  });
  addPage('case-study-cake-square-chennai', {
    title: 'Case Study – Cake Square Chennai - Eon8',
    description:
      'We transformed a small business into a recognizable brand with personalized marketing strategies. Study the case study of Cake Square Chennai here.',
    canonicalPath: '/case-study-cake-square-chennai',
    ogImage: normalizeImageUrl('/wp-content/themes/eon8/assets/img/cake-square-baner.jpg'),
    inSitemap: true,
    priority: '0.8',
    changefreq: 'monthly',
  });
  addPage('case-study-hidden-secret', {
    title: 'Case Study Hidden Secret - Eon8',
    description:
      'Learn how the Hidden Secret Project generated 20x more revenue in less 2.5 months. Learn more about the campaign from our case study now.',
    canonicalPath: '/case-study-hidden-secret',
    inSitemap: true,
    priority: '0.8',
    changefreq: 'monthly',
  });

  // 2. Legal & Policy Pages
  for (const [slug, policy] of Object.entries(policyPagesData)) {
    addPage(slug, {
      title: policy.metaTitle,
      description: policy.metaDesc,
      canonicalPath: `/${slug}`,
      inSitemap: true,
      priority: '0.5',
      changefreq: 'monthly',
    });
  }
  addPage('privacy-policy', {
    title: policyPagesData['privacy-policy-2'].metaTitle,
    description: policyPagesData['privacy-policy-2'].metaDesc,
    canonicalPath: '/privacy-policy-2',
    inSitemap: false,
  });

  // 3. Crypto Pages (Agency + IEO Listing + 12 Crypto Services)
  const cryptoAgencySeo: ManifestPageSeo = {
    title: cryptoMarketingAgencyData.title,
    description: cryptoMarketingAgencyData.metaDesc,
    canonicalPath: '/crypto-marketing-agency',
    inSitemap: true,
    priority: '0.9',
    changefreq: 'weekly',
  };
  addPage('crypto-marketing-agency', cryptoAgencySeo);
  addPage('crptocurrency-marketing-agency', { ...cryptoAgencySeo, inSitemap: false });
  addPage('ieo-listing-services', {
    title: ieoListingData.title,
    description: ieoListingData.metaDesc,
    canonicalPath: '/ieo-listing-services',
    inSitemap: true,
    priority: '0.9',
    changefreq: 'weekly',
  });

  const cryptoServicesDir = path.join(ROOT_DIR, 'src/pages/crypto/data/services');
  for (const file of fs.readdirSync(cryptoServicesDir)) {
    if (!file.endsWith('.ts') || file === 'index.ts') continue;
    const slug = file.replace(/\.ts$/, '');
    const data = await importFirstObjectExport(path.join(cryptoServicesDir, file));
    if (!data) continue;
    addPage(slug, {
      title: String(data.title || `${slug} | EON8`),
      description: String(data.metaDesc || ''),
      canonicalPath: `/${slug}`,
      inSitemap: true,
      priority: '0.9',
      changefreq: 'weekly',
    });
  }

  // 4. Influencer Pages (5)
  for (const inf of [
    influencerAgencyData,
    instagramInfluencerData,
    tiktokInfluencerData,
    youtubeInfluencerData,
    twitterInfluencerData,
  ]) {
    addPage(inf.slug, {
      title: inf.title,
      description: inf.metaDesc,
      canonicalPath: `/${inf.slug}`,
      inSitemap: true,
      priority: '0.9',
      changefreq: 'weekly',
    });
  }

  // 5. NFT & Community Pages (22)
  const nftDirs = [
    path.join(ROOT_DIR, 'src/pages/nft/data/services'),
    path.join(ROOT_DIR, 'src/pages/nft/data/community'),
  ];
  for (const dir of nftDirs) {
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith('.ts') || file === 'index.ts') continue;
      const slug = file.replace(/\.ts$/, '');
      const data = await importFirstObjectExport(path.join(dir, file));
      if (!data) continue;
      addPage(slug, {
        title: String(data.title || `${slug} | EON8`),
        description: String(data.metaDesc || ''),
        canonicalPath: `/${slug}`,
        inSitemap: true,
        priority: '0.9',
        changefreq: 'weekly',
      });
    }
  }
  if (pages['nft-game-marketing-services']) {
    addPage('nft-game-marketing-agency', {
      ...pages['nft-game-marketing-services'],
      canonicalPath: '/nft-game-marketing-services',
      inSitemap: false,
    });
  }

  // 6. All 83 Services, Packages & Funnels (`src/pages/services/data/*.ts`)
  const servicesDir = path.join(ROOT_DIR, 'src/pages/services/data');
  for (const slug of ALL_SERVICE_SLUGS) {
    const filePath = path.join(servicesDir, `${slug}.ts`);
    if (!fs.existsSync(filePath)) continue;
    const data = await importFirstObjectExport(filePath);
    if (!data) continue;
    const hero = data.hero as { image?: string; mediaSrc?: string } | undefined;
    const sections = Array.isArray(data.sections)
      ? (data.sections as Array<{ type?: string; imageSrc?: string }>)
      : [];
    const firstSplitImage = sections.find((s) => s.type === 'split' && s.imageSrc)?.imageSrc;
    const noIndex = Boolean(data.noIndex);
    addPage(slug, {
      title: String(data.title || `${slug} | EON8`),
      description: String(data.metaDesc || ''),
      canonicalPath: `/${slug}`,
      ogImage: normalizeImageUrl(hero?.mediaSrc || hero?.image || firstSplitImage),
      noIndex,
      inSitemap: !noIndex && !EXCLUDED_SITEMAP_SLUGS.has(slug),
      priority: slug.endsWith('-packages') ? '0.8' : '0.9',
      changefreq: 'weekly',
    });
  }

  // Service route aliases from App.tsx
  const serviceAliases: Array<[string, string]> = [
    ['web-development-services-company', 'web-design-development-services-chennai'],
    ['google-ads-management-ppc-agency', 'ppc-company-chennai'],
    ['digital-marketing-services-chennai', 'digital-marketing-agency-in-chennai'],
  ];
  for (const [alias, target] of serviceAliases) {
    if (pages[target]) {
      addPage(alias, { ...pages[target], inSitemap: false });
    }
  }

  // 7. Blog Posts & Categories
  const blogPosts: Record<string, ManifestBlogPostSeo> = {};
  for (const post of BLOG_POSTS_SUMMARIES) {
    const metaTitle = post.seo?.metaTitle?.trim() || `${post.title} - Eon8`;
    const description = post.seo?.metaDescription?.trim() || post.excerpt;
    const ogImage = normalizeImageUrl(post.seo?.ogImage?.trim() || post.thumbnail);
    blogPosts[post.slug] = {
      id: post.id,
      slug: post.slug,
      title: post.title,
      metaTitle,
      description,
      ogImage,
      dateIso: post.dateIso,
      author: post.author || 'EON8 Editorial Team',
      category: post.category,
    };
  }

  const blogCategories: Record<string, string> = {};
  for (const catName of BLOG_CATEGORIES_LIST) {
    const catSlug = slugifyCategory(catName);
    if (catSlug) blogCategories[catSlug] = catName;
  }

  // 8. Legacy WordPress Server-Side 301 Redirects (synced with App.tsx)
  const redirects: Record<string, string> = {
    '2020/08/26/orm-personal-branding-service-industry': '/blog/orm-personal-branding-service-industry',
    '2020/09/01/eon8-helps-in-removing-negative-reviews': '/blog/eon8-helps-in-removing-negative-reviews',
    'bring-your-brand-to-life-with-ai-avatars': '/blog/ai-avatar-video-agency',
    'digital-marketing-service-chennai': '/digital-marketing-agency-in-chennai',
    'fix-google-autofill-auto-suggests': '/clean-negative-search-results',
    'game-marketing-agency': '/game-marketing-agency-video-mobile-gaming',
    'how-do-the-negative-reviews-affect-your-company': '/blog/negative-reviews-affect-your-company',
    'instagram-marketing-agency': '/instagram-marketing-agency-services-instagram',
    'instagram-marketing-company-in-chennai': '/instagram-marketing-agency-services-instagram',
    'link-building-services': '/link-building-services-for-high-rankings',
    'linkedin-marketing-agency': '/linkedin-marketing-agency-chennai-services',
    'mobile-seo-agency': '/mobile-seo-agency-eon8-seo-services',
    'online-reputation-management-services': '/online-reputation-management-agency',
    'online-reputation-monitoring': '/online-reputation-management-agency',
    orm: '/online-reputation-management-agency',
    'remove-complaints': '/google-complaint-removal',
    'remove-complaints-from-google-search-results': '/remove-complaints-from-google-search',
    'remove-negative-reviews': '/remove-negative-reviews-back',
    'remove-online-complaints': '/consumer-complaints-removal',
    'reputation-management': '/reputation-management-services',
    'safeguarding-repairing-reputation': '/reputation-management-services',
    'search-engine-marketing': '/search-engine-marketing-service-chennai',
    'search-engine-optimization': '/search-engine-optimization-services-seo',
    'search-engine-optimization-service-chennai': '/search-engine-optimization-services-chennai',
    'search-engine-optimization-services': '/search-engine-optimization-services-seo',
    'social-media-brand-management-agency': '/social-media-brand-management-agency-chennai',
    'social-media-management-agency': '/social-media-management-agency-chennai',
    'social-media-marketing': '/social-media-marketing-company-chennai',
    'social-media-marketing-agency-chennai': '/social-media-marketing-company-chennai',
    'web-design-development': '/web-design-development-services-chennai',
    'web-design-development-service-chennai': '/web-design-development-services-chennai',
    'what-are-negative-links-and-how-are-they-affecting-the-orm': '/blog/negative-links-in-orm',
    'youtube-marketing-company': '/youtube-marketing-company-chennai-eon8',
    'influencer-marketing-services-new': '/influencer-marketing-agency',
    'influencer-marketing-services-test': '/influencer-marketing-agency',
    'influencer-marketing-test': '/influencer-marketing-agency',
    'ecommerce-services-test': '/ecommerce-website-development-services',
    'nft-marketing-test': '/nft-marketing-services',
    'nft-test': '/nft-marketing-services',
    'chatgpt-ads-agency/index.html': '/chatgpt-ads-agency',
    'chatgpt-ads-agency/blog.html': '/chatgpt-ads-agency/blog',
    'chatgpt-ads-agency/education.html': '/chatgpt-ads-agency/education',
    // Imported Rank Math & 404-log redirects (synced with App.tsx)
    '47879-2': '/immersive-vr-marketing',
    'ai-agent-development-services-2': '/ai-agent-development-services',
    'ai-agent-development-services__trashed/ai-agent-development-services': '/ai-agent-development-services',
    'ai-avatar-video-creation-agency': '/blog/ai-avatar-video-agency',
    'ai-video-creation-services': '/ai-video-creation',
    'android-apps-marketing-services': '/android-apps-marketing-services-marketing',
    'android-game-marketing-services': '/android-game-marketing-services-eon8-marketing',
    'apple-app-store-optimization': '/apple-app-store-optimization-services-ios',
    'augmented-reality-agency-2': '/augmented-reality-agency',
    'augument-reality': '/augmented-reality-agency',
    'blog-kaito-new-battleground-for-ai-web3': '/blog/kaito-new-battleground-ai-web3',
    'bmw-enters-the-nft-market-by-filing-nft-metaverse-trademarks-for-their-brand': '/blog/bmw-files-nft-brand-metaverse',
    'break-language-barriers-translate-your-videos-with-ease': '/blog/ai-video-translation-agency',
    'bring-conversations-to-life-with-interactive-ai-avatars': '/blog/interactive-ai-avatars',
    'bring-every-message-to-life-with-personalized-ai-videos': '/blog/personalized-ai-videos',
    'business-operations-agents-the-new-operating-system-for-high-performance-enterprises': '/blog/business-operations-agent-enterprise-automation',
    'category/digital-marketing/instagram-marketing': '/category/instagram-marketing',
    'coca-cola-and-crypto-com-teams-up-to-launch-fifa-world-cup-nfts': '/blog/coca-cola-launchs-fifa-wc-nfts',
    'consumercomplaints-in-removal': '/consumer-complaints-removal',
    'contact-us': '/contact',
    contactus: '/contact',
    'content-marketing-services-strategies-that-drive-organic-traffic-and-leads': '/blog/content-marketing-strategies-drive-organic-traffic-leads',
    'content-operations-agents-the-ai-backbone-powering-faster-smarter-content-workflows-in-2026': '/blog/content-operations-agent-ai-workflows-2026',
    'crm-software-development-trends-that-are-reshaping-customer-centric-businesses-in-2026': '/blog/crm-software-development-trends-2026',
    'crypto-influencer-marketing-2': '/crypto-influencer-marketing',
    'crypto-kol-agency-2': '/crypto-kol-agency',
    'ecommerce-development-services': '/ecommerce-website-development-services',
    'erp-software-development-in-2026-building-intelligent-scalable-business-operations-for-future-growth': '/blog/erp-software-development',
    'essential-tips-to-get-your-brands-instagram-profile-verified': '/blog/get-your-brand-instagram-profile-verified',
    'google-ads-agency-strategies-that-generate-high-quality-leads-in-2026': '/blog/google-ads-strategies-high-quality-leads',
    'how-google-business-profile-optimization-services-increase-local-customer-calls': '/blog/google-business-profile-optimization-increases-customer-calls',
    'https-www-eon8-com-ai-personalization-inside-consumer-mind': '/blog/ai-personalization-inside-consumer-mind',
    'https-www-eon8-com-get-verified-on-opensea': '/blog/get-verified-on-opensea',
    'https-www-eon8-com-vibe-marketing-emotion-over-algorithms': '/blog/vibe-marketing-emotion-over-algorithms',
    'immersive-vr-marketing-2': '/immersive-vr-marketing',
    'influencer-marketing-services': '/influencer-marketing-agency',
    'kaito-ai-leaderboard-marketers-2025': '/blog/kaito-ai-leaderboard-marketers-in-2025',
    'linkedin-marketing-agency-guide-linkedin-marketing-for-b2b-companies-a-complete-growth-guide': '/blog/linkedin-marketing-for-b2b-companies-growth-guide',
    m: '/metaverse',
    'nft-gane-discord-marketing': '/nft-game-discord-marketing',
    'nft-influencer-marketing-services': '/nft-influencer-marketing-agency',
    'nft-marketing-promotion': '/nft-marketing-services',
    'nft-pr-services-2': '/nft-pr-services',
    'nft-twitter-marketing-2': '/nft-twitter-marketing',
    'online-reputation-management-agency-2': '/online-reputation-management-agency',
    'online-reputation-management-services-protecting-your-brand-in-the-digital-age': '/blog/online-reputation-management-protecting-your-brand',
    'online-reputation-management-the-key-to-stand-ahead-of-your-competitors-online': '/blog/online-reputation-management-guide',
    'orm-is-an-expedient-ladder-to-business-success-heres-how-and-why': '/blog/orm-business-success',
    'performance-marketing-agency-guide-performance-marketing-vs-traditional-marketing-which-works-better': '/blog/performance-marketing-vs-traditional-marketing',
    'personalized-ai-agents-in-2026-building-intelligent-digital-experiences-that-adapt-to-every-user': '/blog/personalized-ai-agent',
    'reddit-community-building': '/reddit-community-marketing-agency',
    'responsive-web-design-development': '/web-design-development-services-chennai',
    'safeguarding-repairing-reputation-chennai': '/online-reputation-management-agency',
    'sales-and-lead-generation-agents-building-an-always-on-revenue-engine-with-ai-in-2026': '/blog/sales-and-lead-generation-agent',
    'search-engine-optimization-service': '/search-engine-optimization-services-seo',
    'smart-bidding-vs-manual-2025-showdown': '/blog/smart-bidding-vs-manual',
    'social-ar': '/social-ar-solutions',
    socialar: '/social-ar-solutions',
    'top-10-crypto-nft-marketing-agencies-that-guarantee-success': '/blog/top-crypto-nft-marketing-agencies',
    'top-10-nft-marketing-agencies-of-2022': '/blog/top-10-nft-marketing-agencies-2022',
    'top-3d-nft-art-designers-on-dribble-you-can-follow-for-inspiration': '/blog/top-3d-nft-art-designers',
    'top-ido-agencies-you-should-follow-in-2023': '/blog/top-ido-agencies-you-should-follow-2023',
    'top-technical-seo-errors-agencies-make': '/blog/technical-seo-errors',
    'twitter-marketing-agency-in-chennai': '/twitter-marketing-agency-in-chennai-marketing',
    'twitter-trending': '/twitter-trending-services',
    vr: '/vr-product-marketing',
    'website-design-company-insights-website-design-mistakes-that-reduce-leads-and-conversions': '/blog/website-design-mistakes-reduce-leads-conversions',
    'youtube-marketing-agency-guide-youtube-marketing-strategies-to-increase-brand-awareness': '/blog/youtube-marketing-strategies-brand-awareness',
  };

  const manifest: SeoManifest = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    defaultOgImage: DEFAULT_OG_IMAGE,
    pages,
    blogPosts,
    blogCategories,
    redirects,
  };

  fs.mkdirSync(DIST_DIR, { recursive: true });
  const outPath = path.join(DIST_DIR, 'seo-manifest.json');
  fs.writeFileSync(outPath, `${JSON.stringify(manifest)}\n`, 'utf-8');
  console.log(
    `Generated SEO manifest at ${outPath} (${Object.keys(pages).length} pages, ${Object.keys(blogPosts).length} blog posts, ${Object.keys(redirects).length} redirects)`
  );
}

void buildManifest();
