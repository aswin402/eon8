import type { ServicePageData } from '../types';

export const paidSocialMediaAgencyData: ServicePageData = {
  slug: 'paid-social-media-agency',
  theme: 'brand',
  title: 'Paid Social Media Agency | High-ROAS Social Advertising | EON8',
  metaDesc:
    'Scale leads and sales with EON8, a full-funnel paid social media agency specializing in Meta (Facebook & Instagram), LinkedIn, TikTok, YouTube & X ad campaigns.',
  hero: {
    badge: 'Paid Social Media Advertising',
    heading: 'Paid Social Media Agency Engineered for Profitable ROAS',
    subheading: 'Creative-First Media Buying Across Meta, Instagram, LinkedIn, TikTok, YouTube & X',
    paragraphs: [
      [
        'Algorithms handle targeting—creative and conversion signals win the auction. As a specialized ',
        { text: 'paid social media agency', strong: true },
        ', EON8 pairs performance-driven ad creatives with server-side Conversions API tracking to turn cold social feeds into predictable customer acquisition.',
      ],
    ],
    bullets: [
      'Full-funnel Meta (Facebook & Instagram), LinkedIn, TikTok, YouTube & X Ads',
      'Weekly creative sprints: UGC hooks, Reels/Shorts, carousels & static winners',
      'Server-side CAPI & CRM lead-stage syncing for higher signal quality',
      'Dedicated media buyers focused on net ROAS, MER & qualified pipeline',
    ],
    actions: [
      {
        label: 'Get Free Paid Social Audit',
        href: '#',
        opensModal: true,
        external: false,
        variant: 'primary',
      },
      {
        label: 'Explore Social Media Marketing',
        href: '/social-media-marketing-company-chennai',
        opensModal: false,
        external: false,
        variant: 'secondary',
      },
    ],
    layout: 'split-form',
    formHeading: 'Request Free Paid Social Audit',
    formSubmitLabel: 'Get Free Proposal',
  },
  sections: [
    {
      type: 'logo-marquee',
      heading: 'Brands Scaling Paid Social With EON8',
      logos: [
        { src: '/wp-content/uploads/2026/06/poorvika.webp', alt: 'Poorvika' },
        { src: '/wp-content/uploads/2026/06/ramraj.webp', alt: 'Ramraj Cotton' },
        { src: '/wp-content/uploads/2026/06/vlcc.webp', alt: 'VLCC' },
        { src: '/wp-content/uploads/2026/06/tvs.webp', alt: 'TVS' },
        { src: '/wp-content/uploads/2026/06/apollo.webp', alt: 'Apollo Hospitals' },
        { src: '/wp-content/uploads/2026/06/mcdelivery.webp', alt: 'McDonalds' },
        { src: '/wp-content/uploads/2026/06/shell.webp', alt: 'Shell' },
        { src: '/wp-content/uploads/2026/06/ibm.webp', alt: 'IBM' },
      ],
    },
    {
      type: 'stats',
      heading: 'Performance Social That Moves the Revenue Needle',
      subheading: 'We build structured creative testing and retargeting systems—never boosted-post guesswork.',
      stats: [
        { value: '1250+', label: 'Paid Campaigns Executed' },
        { value: '548+', label: 'Clients Scaled' },
        { value: '12+', label: 'Years Media Expertise' },
        { value: '250+', label: 'Buyers & Creative Strategists' },
      ],
    },
    {
      type: 'split',
      heading: 'Why Creative Testing + Clean Data Define Modern Paid Social',
      paragraphs: [
        [
          'Platform privacy updates killed micro-targeting hacks. Today, your ad creative is your targeting lever. Our ',
          { text: 'paid social advertising agency', strong: true },
          ' studies buyer objections, scripts scroll-stopping 3-second hooks, and ships structured creative variations every week to find scalable winners.',
        ],
        [
          'Behind the scenes, we deploy Meta Conversions API, LinkedIn Insight & Offline Conversions, and UTM-tracked CRM pipelines so ad algorithms optimize for verified purchases and sales-qualified meetings.',
        ],
      ],
      bullets: [
        'Dedicated hook, body, and CTA modular testing matrix',
        'Prospecting, mid-funnel social proof, and dynamic catalog retargeting layers',
        'Landing-page CRO alignment to lift post-click conversion rate',
      ],
      imageSrc: '/wp-content/uploads/2022/06/small-business.jpg',
      imageAlt: 'Paid Social Media Agency Creative and Analytics',
      actions: [],
    },
    {
      type: 'feature-grid',
      heading: 'Paid Social Platforms We Scale',
      subheading: 'Platform-native creatives and bid strategies engineered for every major social feed.',
      columns: 3,
      cards: [
        {
          title: 'Meta Ads (Facebook & Instagram)',
          description:
            'Advantage+ Shopping, Reels prospecting, Click-to-WhatsApp, and dynamic catalog retargeting designed for consistent D2C and lead-gen ROAS.',
          iconSrc: '/wp-content/uploads/2022/01/perform-mark-agen-social-icon4.png',
          href: '/facebook-marketing-agency-in-chennai',
          ctaLabel: 'Explore Meta Ads',
        },
        {
          title: 'Instagram Reels & Creator Whitelisting',
          description:
            'Spark high engagement and lower CPAs by amplifying native Reels and creator partnership ads directly through Ads Manager.',
          iconSrc: '/wp-content/themes/eon8/assets/svg/audience.svg',
          href: '/instagram-marketing-agency-services-instagram',
          ctaLabel: 'Explore Instagram Ads',
        },
        {
          title: 'LinkedIn B2B Demand Gen & ABM',
          description:
            'Thought Leader Ads, Conversation Ads, and Document Ads targeting exact decision-makers by seniority, industry, and company size.',
          iconSrc: '/wp-content/themes/eon8/assets/svg/consultation.svg',
          href: '/linkedin-marketing-agency-chennai-services',
          ctaLabel: 'Explore LinkedIn Ads',
        },
        {
          title: 'YouTube Shorts & Direct-Response Video',
          description:
            'High-intent custom segment targeting and conversion-driven video scripts that turn passive viewers into booked demos and orders.',
          iconSrc: '/wp-content/themes/eon8/assets/svg/analysis.svg',
          href: '/youtube-marketing-company-chennai-eon8',
          ctaLabel: 'Explore YouTube Ads',
        },
        {
          title: 'X (Twitter) & Web3 Paid Social',
          description:
            'Real-time conversation targeting, follower lookalikes, and launch amplification for tech, SaaS, fintech, and crypto brands.',
          iconSrc: '/wp-content/themes/eon8/assets/svg/reputaion.svg',
          href: '/twitter-marketing-agency-in-chennai-marketing',
          ctaLabel: 'Explore X Ads',
        },
        {
          title: 'TikTok Performance & Spark Ads',
          description:
            'Native UGC production and Spark Ads engineered for rapid creative iteration and breakout consumer acquisition.',
          iconSrc: '/wp-content/themes/eon8/assets/svg/process.svg',
          href: '/tiktok-influencer-marketing',
          ctaLabel: 'Explore TikTok Growth',
        },
      ],
      actions: [],
    },
    {
      type: 'process',
      heading: 'Our Paid Social Scaling Loop',
      subheading: 'A transparent weekly rhythm from creative research to disciplined budget scaling.',
      steps: [
        {
          step: '01',
          title: 'Account & Signal Audit',
          description:
            'Diagnose audience overlap, creative fatigue, pixel/CAPI match quality, and funnel drop-off points.',
        },
        {
          step: '02',
          title: 'Angle & Persona Research',
          description:
            'Mine customer reviews, sales objections, and competitor ads to build a prioritized hypothesis backlog.',
        },
        {
          step: '03',
          title: 'Creative Sprint Production',
          description:
            'Produce fresh video hooks, static comparatives, testimonials, and carousel ads built natively for each placement.',
        },
        {
          step: '04',
          title: 'Structured Sandbox Testing',
          description:
            'Test new concepts in isolated budgets against clear thumb-stop, CTR, and CPA graduation thresholds.',
        },
        {
          step: '05',
          title: 'Scale Winners & Protect MER',
          description:
            'Graduate top creatives into scaling campaigns while refreshing hooks proactively to prevent ROAS dips.',
        },
      ],
      actions: [
        {
          label: 'Schedule Paid Social Review',
          href: '#',
          opensModal: true,
          external: false,
          variant: 'primary',
        },
      ],
    },
    {
      type: 'faq',
      heading: 'Frequently Asked Questions — Paid Social Media Agency',
      faqs: [
        {
          question: 'How is a paid social media agency different from organic social management?',
          answerParagraphs: [
            [
              'Organic social focuses on community presence and content consistency, whereas a paid social agency focuses strictly on revenue-generating ad campaigns, creative split-testing, server-side conversion tracking, and measurable ROAS/CAC.',
            ],
          ],
        },
        {
          question: 'Do you create the ad creatives or do we need to supply them?',
          answerParagraphs: [
            [
              'Our team handles ad strategy, copywriting, static graphics, motion video ads, and UGC creator direction—and can also optimize raw product clips or brand assets you already own.',
            ],
          ],
        },
        {
          question: 'How often do you launch fresh ad creatives?',
          answerParagraphs: [
            [
              'Depending on spend level, we launch new creative iterations every 1 to 2 weeks to combat ad fatigue and continuously improve thumb-stop rate and conversion efficiency.',
            ],
          ],
        },
        {
          question: 'Can you integrate our CRM or Shopify store for accurate ROAS tracking?',
          answerParagraphs: [
            [
              'Yes. We configure Meta CAPI, Shopify/WooCommerce server events, HubSpot/Salesforce offline conversions, and real-time dashboards so every campaign is judged on real business revenue.',
            ],
          ],
        },
      ],
    },
    {
      type: 'blog-links',
      heading: 'Paid Social Playbooks from EON8',
      posts: [
        {
          title: 'Meta Custom Audiences & Retargeting Strategy',
          href: '/blog/meta-custom-audiences-retargeting-strategy-2025',
        },
        {
          title: 'Boosted Posts vs Ads Manager: Don’t Waste Your Budget',
          href: '/blog/boosted-posts-vs-ads-manager-dont-waste-your-budget',
        },
        {
          title: 'Instagram Reels vs Stories Ads ROI',
          href: '/blog/instagram-reels-vs-stories-ads-roi-2025',
        },
      ],
    },
  ],
  bottomCta: {
    heading: 'Turn Paid Social Into Your Most Predictable Growth Channel',
    description:
      'Share your ad goals and target platforms. Our paid social leads will audit your account and map out a high-ROAS creative & media plan.',
    formHeading: 'Get Your Free Paid Social Audit',
    submitLabel: 'Request Free Audit',
  },
};
