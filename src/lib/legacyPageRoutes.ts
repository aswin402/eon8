import type { OurServiceSlug } from '../pages/services/types.ts';

/**
 * Single source of truth mapping all legacy WordPress & 404-log URLs directly
 * to native React pages (200 OK, zero redirect pages) with canonical targets.
 */

export const LEGACY_SERVICE_PAGE_ROUTES: ReadonlyArray<readonly [string, OurServiceSlug]> = [
  ['47879-2', 'immersive-vr-marketing'],
  ['android-apps-marketing-services', 'android-apps-marketing-services-marketing'],
  ['android-game-marketing-services', 'android-game-marketing-services-eon8-marketing'],
  ['apple-app-store-optimization', 'apple-app-store-optimization-services-ios'],
  ['augmented-reality-agency-2', 'augmented-reality-agency'],
  ['augument-reality', 'augmented-reality-agency'],
  ['consumercomplaints-in-removal', 'consumer-complaints-removal'],
  ['digital-marketing-service-chennai', 'digital-marketing-agency-in-chennai'],
  ['ecommerce-development-services', 'ecommerce-website-development-services'],
  ['ecommerce-services-test', 'ecommerce-website-development-services'],
  ['fix-google-autofill-auto-suggests', 'clean-negative-search-results'],
  ['game-marketing-agency', 'game-marketing-agency-video-mobile-gaming'],
  ['immersive-vr-marketing-2', 'immersive-vr-marketing'],
  ['instagram-marketing-agency', 'instagram-marketing-agency-services-instagram'],
  ['instagram-marketing-company-in-chennai', 'instagram-marketing-agency-services-instagram'],
  ['link-building-services', 'link-building-services-for-high-rankings'],
  ['linkedin-marketing-agency', 'linkedin-marketing-agency-chennai-services'],
  ['m', 'metaverse'],
  ['mobile-seo-agency', 'mobile-seo-agency-eon8-seo-services'],
  ['nft-influencer-marketing-services', 'nft-influencer-marketing-agency'],
  ['online-reputation-management-agency-2', 'online-reputation-management-agency'],
  ['online-reputation-management-services', 'online-reputation-management-agency'],
  ['online-reputation-monitoring', 'online-reputation-management-agency'],
  ['orm', 'online-reputation-management-agency'],
  ['remove-complaints', 'google-complaint-removal'],
  ['remove-complaints-from-google-search-results', 'remove-complaints-from-google-search'],
  ['remove-negative-reviews', 'remove-negative-reviews-back'],
  ['remove-online-complaints', 'consumer-complaints-removal'],
  ['reputation-management', 'reputation-management-services'],
  ['responsive-web-design-development', 'web-design-development-services-chennai'],
  ['safeguarding-repairing-reputation', 'reputation-management-services'],
  ['safeguarding-repairing-reputation-chennai', 'online-reputation-management-agency'],
  ['search-engine-marketing', 'search-engine-marketing-service-chennai'],
  ['search-engine-optimization', 'search-engine-optimization-services-seo'],
  ['search-engine-optimization-service', 'search-engine-optimization-services-seo'],
  ['search-engine-optimization-service-chennai', 'search-engine-optimization-services-chennai'],
  ['search-engine-optimization-services', 'search-engine-optimization-services-seo'],
  ['social-ar', 'social-ar-solutions'],
  ['social-media-brand-management-agency', 'social-media-brand-management-agency-chennai'],
  ['social-media-management-agency', 'social-media-management-agency-chennai'],
  ['social-media-marketing', 'social-media-marketing-company-chennai'],
  ['social-media-marketing-agency-chennai', 'social-media-marketing-company-chennai'],
  ['socialar', 'social-ar-solutions'],
  ['twitter-marketing-agency-in-chennai', 'twitter-marketing-agency-in-chennai-marketing'],
  ['twitter-trending', 'twitter-trending-services'],
  ['vr', 'vr-product-marketing'],
  ['web-design-development', 'web-design-development-services-chennai'],
  ['web-design-development-service-chennai', 'web-design-development-services-chennai'],
  ['youtube-marketing-company', 'youtube-marketing-company-chennai-eon8'],
];

export const LEGACY_CRYPTO_PAGE_ROUTES = [
  ['crypto-influencer-marketing-2', 'crypto-influencer-marketing'],
  ['crypto-kol-agency-2', 'crypto-kol-agency'],
] as const;

export const LEGACY_NFT_PAGE_ROUTES = [
  ['nft-gane-discord-marketing', 'nft-game-discord-marketing'],
  ['nft-marketing-promotion', 'nft-marketing-services'],
  ['nft-marketing-test', 'nft-marketing-services'],
  ['nft-pr-services-2', 'nft-pr-services'],
  ['nft-test', 'nft-marketing-services'],
  ['nft-twitter-marketing-2', 'nft-twitter-marketing'],
] as const;

export const LEGACY_NFT_COMMUNITY_PAGE_ROUTES = [
  ['reddit-community-building', 'reddit-community-marketing-agency'],
] as const;

export const LEGACY_CORE_PAGE_ROUTES = [
  ['ai-agent-development-services-2', 'ai-agent-development-services'],
  ['ai-agent-development-services__trashed/ai-agent-development-services', 'ai-agent-development-services'],
  ['ai-video-creation-services', 'ai-video-creation'],
  ['chatgpt-ads-agency/index.html', 'chatgpt-ads-agency'],
  ['chatgpt-ads-agency/blog.html', 'chatgpt-ads-agency/blog'],
  ['chatgpt-ads-agency/education.html', 'chatgpt-ads-agency/education'],
  ['contact-us', 'contact'],
  ['contactus', 'contact'],
  ['influencer-marketing-services', 'influencer-marketing-agency'],
  ['influencer-marketing-services-new', 'influencer-marketing-agency'],
  ['influencer-marketing-services-test', 'influencer-marketing-agency'],
  ['influencer-marketing-test', 'influencer-marketing-agency'],
] as const;

export const LEGACY_CATEGORY_PAGE_ROUTES = [
  ['category/digital-marketing/instagram-marketing', 'instagram-marketing'],
] as const;

export const LEGACY_BLOG_PAGE_ROUTES: ReadonlyArray<readonly [string, string]> = [
  ['2020/08/26/orm-personal-branding-service-industry', 'orm-personal-branding-service-industry'],
  ['2020/09/01/eon8-helps-in-removing-negative-reviews', 'eon8-helps-in-removing-negative-reviews'],
  ['ai-avatar-video-creation-agency', 'ai-avatar-video-agency'],
  ['blog-kaito-new-battleground-for-ai-web3', 'kaito-new-battleground-ai-web3'],
  ['bmw-enters-the-nft-market-by-filing-nft-metaverse-trademarks-for-their-brand', 'bmw-files-nft-brand-metaverse'],
  ['break-language-barriers-translate-your-videos-with-ease', 'ai-video-translation-agency'],
  ['bring-conversations-to-life-with-interactive-ai-avatars', 'interactive-ai-avatars'],
  ['bring-every-message-to-life-with-personalized-ai-videos', 'personalized-ai-videos'],
  ['bring-your-brand-to-life-with-ai-avatars', 'ai-avatar-video-agency'],
  ['business-operations-agents-the-new-operating-system-for-high-performance-enterprises', 'business-operations-agent-enterprise-automation'],
  ['coca-cola-and-crypto-com-teams-up-to-launch-fifa-world-cup-nfts', 'coca-cola-launchs-fifa-wc-nfts'],
  ['content-marketing-services-strategies-that-drive-organic-traffic-and-leads', 'content-marketing-strategies-drive-organic-traffic-leads'],
  ['content-operations-agents-the-ai-backbone-powering-faster-smarter-content-workflows-in-2026', 'content-operations-agent-ai-workflows-2026'],
  ['crm-software-development-trends-that-are-reshaping-customer-centric-businesses-in-2026', 'crm-software-development-trends-2026'],
  ['erp-software-development-in-2026-building-intelligent-scalable-business-operations-for-future-growth', 'erp-software-development'],
  ['essential-tips-to-get-your-brands-instagram-profile-verified', 'get-your-brand-instagram-profile-verified'],
  ['google-ads-agency-strategies-that-generate-high-quality-leads-in-2026', 'google-ads-strategies-high-quality-leads'],
  ['how-do-the-negative-reviews-affect-your-company', 'negative-reviews-affect-your-company'],
  ['how-google-business-profile-optimization-services-increase-local-customer-calls', 'google-business-profile-optimization-increases-customer-calls'],
  ['https-www-eon8-com-ai-personalization-inside-consumer-mind', 'ai-personalization-inside-consumer-mind'],
  ['https-www-eon8-com-get-verified-on-opensea', 'get-verified-on-opensea'],
  ['https-www-eon8-com-vibe-marketing-emotion-over-algorithms', 'vibe-marketing-emotion-over-algorithms'],
  ['kaito-ai-leaderboard-marketers-2025', 'kaito-ai-leaderboard-marketers-in-2025'],
  ['linkedin-marketing-agency-guide-linkedin-marketing-for-b2b-companies-a-complete-growth-guide', 'linkedin-marketing-for-b2b-companies-growth-guide'],
  ['online-reputation-management-services-protecting-your-brand-in-the-digital-age', 'online-reputation-management-protecting-your-brand'],
  ['online-reputation-management-the-key-to-stand-ahead-of-your-competitors-online', 'online-reputation-management-guide'],
  ['orm-is-an-expedient-ladder-to-business-success-heres-how-and-why', 'orm-business-success'],
  ['performance-marketing-agency-guide-performance-marketing-vs-traditional-marketing-which-works-better', 'performance-marketing-vs-traditional-marketing'],
  ['personalized-ai-agents-in-2026-building-intelligent-digital-experiences-that-adapt-to-every-user', 'personalized-ai-agent'],
  ['sales-and-lead-generation-agents-building-an-always-on-revenue-engine-with-ai-in-2026', 'sales-and-lead-generation-agent'],
  ['smart-bidding-vs-manual-2025-showdown', 'smart-bidding-vs-manual'],
  ['top-10-crypto-nft-marketing-agencies-that-guarantee-success', 'top-crypto-nft-marketing-agencies'],
  ['top-10-nft-marketing-agencies-of-2022', 'top-10-nft-marketing-agencies-2022'],
  ['top-3d-nft-art-designers-on-dribble-you-can-follow-for-inspiration', 'top-3d-nft-art-designers'],
  ['top-ido-agencies-you-should-follow-in-2023', 'top-ido-agencies-you-should-follow-2023'],
  ['top-technical-seo-errors-agencies-make', 'technical-seo-errors'],
  ['website-design-company-insights-website-design-mistakes-that-reduce-leads-and-conversions', 'website-design-mistakes-reduce-leads-conversions'],
  ['what-are-negative-links-and-how-are-they-affecting-the-orm', 'negative-links-in-orm'],
  ['youtube-marketing-agency-guide-youtube-marketing-strategies-to-increase-brand-awareness', 'youtube-marketing-strategies-brand-awareness'],
];

export const ALL_LEGACY_PAGE_PATHS: string[] = [
  ...LEGACY_SERVICE_PAGE_ROUTES.map(([p]) => p),
  ...LEGACY_CRYPTO_PAGE_ROUTES.map(([p]) => p),
  ...LEGACY_NFT_PAGE_ROUTES.map(([p]) => p),
  ...LEGACY_NFT_COMMUNITY_PAGE_ROUTES.map(([p]) => p),
  ...LEGACY_CORE_PAGE_ROUTES.map(([p]) => p),
  ...LEGACY_CATEGORY_PAGE_ROUTES.map(([p]) => p),
  ...LEGACY_BLOG_PAGE_ROUTES.map(([p]) => p),
];
