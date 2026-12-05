import type { ServicePageData } from '../types';

export const nftInfluencerMarketingData: ServicePageData = {
  slug: 'nft-influencer-marketing',
  theme: 'nft',
  title: 'NFT Influencer Marketing | Web3 Creator Campaigns | EON8',
  metaDesc:
    'Drive whitelists, community hype, and sold-out mints with EON8 NFT influencer marketing—connecting your Web3 project with vetted X, YouTube, Instagram & TikTok creators.',
  hero: {
    badge: 'NFT & Web3 Creator Growth',
    heading: 'NFT Influencer Marketing That Turns Attention Into Verified Minters',
    subheading: 'Vetted X, YouTube, Instagram & TikTok Creator Campaigns Built for Sold-Out Drops',
    paragraphs: [
      [
        'Collectors trust credible Web3 voices far more than banner ads. EON8’s ',
        { text: 'NFT influencer marketing services', strong: true },
        ' match your collection, P2E game, or digital brand drop with audited creators whose audiences actually hold wallets, join Discords, and mint.',
      ],
    ],
    bullets: [
      'Access 20,000+ vetted NFT, Web3 gaming & digital art creators worldwide',
      'Multi-platform synchronization across X (Twitter), YouTube, Instagram & TikTok',
      'Anti-bot engagement screening & on-chain audience quality verification',
      'End-to-end briefing, contracting, giveaway governance & whitelist tracking',
    ],
    actions: [
      {
        label: 'Request Creator Shortlist',
        href: '#',
        opensModal: true,
        external: false,
        variant: 'primary',
      },
      {
        label: 'Explore NFT Influencer Agency',
        href: '/nft-influencer-marketing-agency',
        opensModal: false,
        external: false,
        variant: 'secondary',
      },
    ],
    layout: 'split-form',
    formHeading: 'Get Your Free NFT Creator Plan',
    formSubmitLabel: 'Request Shortlist',
  },
  sections: [
    {
      type: 'logo-marquee',
      heading: 'Web3 & NFT Collections Scaled With EON8',
      logos: [
        { src: '/wp-content/uploads/2022/11/street-race.png', alt: 'Street Race' },
        { src: '/wp-content/uploads/2023/01/space-park-freaks.png', alt: 'Space Park Freaks' },
        { src: '/wp-content/uploads/2022/11/rebe-world.png', alt: 'Rebe World' },
        { src: '/wp-content/uploads/2022/11/mafia-dogs.png', alt: 'Mafia Dogs' },
        { src: '/wp-content/uploads/2022/11/Galaxy-Fight-Club.png', alt: 'Galaxy Fight Club' },
        { src: '/wp-content/uploads/2022/11/diamonds-club.png', alt: 'Diamonds Club' },
        { src: '/wp-content/uploads/2022/11/cryptorus.png', alt: 'Cryptorus' },
        { src: '/wp-content/uploads/2022/11/Bad-Influence.png', alt: 'Bad Influence' },
      ],
    },
    {
      type: 'stats',
      heading: 'Proven NFT Creator Distribution Network',
      subheading: 'Built for high-trust collector reach and measurable mint-funnel attribution.',
      stats: [
        { value: '20k+', label: 'Registered Creators & KOLs' },
        { value: '63+', label: 'Web3 Brands Scaled' },
        { value: '250+', label: 'Influencer Campaigns Run' },
        { value: '5000+', label: 'Creator Content Assets' },
      ],
    },
    {
      type: 'split',
      heading: 'Why Vetted Creator Sequencing Beats Random Shill Threads',
      paragraphs: [
        [
          'One disconnected tweet rarely moves the needle—and paying fake-follower accounts burns launch capital fast. Effective ',
          { text: 'NFT influencer marketing', strong: true },
          ' layers credible storytelling across a tightly timed launch calendar: YouTube deep dives build conviction, X Spaces & threads spark real-time FOMO, and Discord collabs convert curiosity into verified whitelist spots.',
        ],
        [
          'EON8 manages negotiation, creative direction, compliance disclosures, live posting verification, and unique invite/UTM tracking so you see exact Discord joins and whitelist conversions per creator.',
        ],
      ],
      bullets: [
        'Custom mix of macro Web3 anchors + high-converting micro alpha callers',
        'Dedicated Discord invite links & Premint/allowlist attribution per creator',
        'Fast 5–7 day campaign launch turnaround from approval to go-live',
      ],
      imageSrc: '/wp-content/uploads/2022/09/Influencer-Selection.svg',
      imageAlt: 'NFT Influencer Selection & Audience Vetting',
      actions: [],
    },
    {
      type: 'feature-grid',
      heading: 'NFT Influencer Channels & Campaign Formats',
      subheading: 'Every creator format tailored to how real collectors research and mint projects.',
      columns: 3,
      cards: [
        {
          title: 'X (Twitter) Threads, Spaces & Giveaways',
          description:
            'Synchronized X alpha threads, founder-hosted Spaces, and structured allowlist campaigns that dominate daily NFT timelines.',
          iconSrc: '/wp-content/uploads/2022/07/Collaborate.svg',
          href: '/nft-twitter-marketing',
          ctaLabel: 'Explore NFT X Marketing',
        },
        {
          title: 'YouTube NFT Reviews & Breakdowns',
          description:
            'Long-form artwork, utility, and team walkthroughs from trusted Web3 YouTubers that earn high-conviction minters.',
          iconSrc: '/wp-content/uploads/2022/07/Content-Marketing.svg',
          href: '/nft-youtube-marketing',
          ctaLabel: 'Explore NFT YouTube',
        },
        {
          title: 'Instagram & TikTok Visual Drops',
          description:
            'Reels, 3D art showcases, and mainstream creator stories that introduce lifestyle and art NFT collections to fresh retail audiences.',
          iconSrc: '/wp-content/uploads/2022/09/Global-branding.svg',
          href: '/nft-instagram-marketing-agency',
          ctaLabel: 'Explore NFT Instagram',
        },
        {
          title: 'Discord Alpha Collab Activations',
          description:
            'Direct partnerships with verified blue-chip collector DAOs and active Discord alpha hubs for high-quality allowlist distribution.',
          iconSrc: '/wp-content/uploads/2022/07/Discord-Marketing-Activities.svg',
          href: '/discord-marketing-agency',
          ctaLabel: 'Explore Discord Growth',
        },
        {
          title: 'NFT Game & P2E Streamer Campaigns',
          description:
            'Live gameplay streams, tournament sponsorships, and guild creators driving active players into Web3 gaming ecosystems.',
          iconSrc: '/wp-content/uploads/2022/07/Community-Building.svg',
          href: '/nft-game-marketing-services',
          ctaLabel: 'Explore GameFi Marketing',
        },
        {
          title: 'NFT PR & Creator Amplification',
          description:
            'Pair creator drops with Web3 press coverage and Reddit community discussions so prospects validate your project everywhere.',
          iconSrc: '/wp-content/uploads/2022/07/Analysis.svg',
          href: '/nft-pr-services',
          ctaLabel: 'Explore NFT PR',
        },
      ],
      actions: [],
    },
    {
      type: 'process',
      heading: 'How Our NFT Influencer Campaigns Launch in 5 Steps',
      subheading: 'Zero guesswork—from audience forensics through mint-day tracking.',
      steps: [
        {
          step: '01',
          title: 'Collection & Audience Mapping',
          description:
            'Align on your artwork angle, utility hooks, target mint price, and ideal collector profile (PFP, art, gaming, or brand NFT).',
        },
        {
          step: '02',
          title: 'Forensic Creator Vetting',
          description:
            'Audit engagement authenticity, real reply sentiment, and past drop conversion rates before presenting your curated shortlist.',
        },
        {
          step: '03',
          title: 'Creative Briefing & Offer Design',
          description:
            'Craft authentic talking points, visual assets, and clear whitelist CTAs so creator posts feel organic—never scripted spam.',
        },
        {
          step: '04',
          title: 'Synchronized Multi-Wave Rollout',
          description:
            'Sequence teaser, deep-dive, allowlist close, and mint-day reminders across X, YouTube, Instagram, and Discord.',
        },
        {
          step: '05',
          title: 'Live Attribution & ROI Reporting',
          description:
            'Track clicks, Discord joins, whitelist signups, and engagement rates per creator so top performers can be doubled down on.',
        },
      ],
      actions: [
        {
          label: 'Book Free NFT Consultation',
          href: '/nft-free-consultation',
          opensModal: false,
          external: false,
          variant: 'primary',
        },
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions — NFT Influencer Marketing',
      faqs: [
        {
          question: 'How much budget is needed for an effective NFT influencer campaign?',
          answerParagraphs: [
            [
              'Campaign budgets flex from agile micro-creator seeding packs to multi-tier pre-mint blitzes. We build tiered creator mixes around your target mint size so every dollar maximizes verified whitelist signups.',
            ],
          ],
        },
        {
          question: 'Can you combine NFT influencers with Discord and Twitter community growth?',
          answerParagraphs: [
            [
              'Yes—and we strongly recommend it. Pairing influencer traffic with active Discord onboarding, moderation, and X community engagement ensures incoming collectors stay engaged through mint day.',
            ],
          ],
        },
        {
          question: 'Do we approve every influencer before posts go live?',
          answerParagraphs: [
            [
              'Always. You receive a full transparent roster with platform metrics, pricing, and content format for sign-off before any creator is contracted.',
            ],
          ],
        },
      ],
    },
    {
      type: 'blog-links',
      heading: 'NFT Growth Resources from EON8',
      posts: [
        {
          title: 'How to Promote NFTs on Twitter Effectively',
          href: '/blog/promote-nfts-on-twitter',
        },
        {
          title: 'NFT Marketing: How Is It Done Correctly?',
          href: '/blog/nft-marketing-how-is-it-done-correctly',
        },
        {
          title: 'Get Verified on OpenSea: Step-by-Step Guide',
          href: '/blog/get-verified-on-opensea',
        },
      ],
    },
  ],
  bottomCta: {
    heading: 'Ready to Connect Your NFT Project With Real Web3 Collectors?',
    description:
      'Share your drop timeline and goals. Our NFT creator strategists will build a vetted influencer roster tailored to your collection.',
    formHeading: 'Get Your Free NFT Creator Shortlist',
    submitLabel: 'Request Shortlist',
  },
};
