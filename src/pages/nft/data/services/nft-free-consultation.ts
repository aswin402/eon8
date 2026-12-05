import type { NftServicePageData } from '../../types';

export const nftFreeConsultationData: NftServicePageData = {
  slug: 'nft-free-consultation',
  title: 'Free NFT Marketing Consultation for Your Project | Eon8',
  metaDesc:
    'Get a Free NFT Consultation for Marketing, Branding, Community Growth, and Web3 Launch Strategies with EON8 Digital Marketing Experts',
  clientSlider: {
    heading: 'Web3 & NFT Projects We Helped Launch',
    logos: [
      { name: 'Street Race', src: '/wp-content/uploads/2022/11/street-race.png' },
      { name: 'Space Park Freaks', src: '/wp-content/uploads/2023/01/space-park-freaks.png' },
      { name: 'Rebe World', src: '/wp-content/uploads/2022/11/rebe-world.png' },
      { name: 'Mafia Dogs', src: '/wp-content/uploads/2022/11/mafia-dogs.png' },
      { name: 'Galaxy Fight Club', src: '/wp-content/uploads/2022/11/Galaxy-Fight-Club.png' },
      { name: 'Diamonds Club', src: '/wp-content/uploads/2022/11/diamonds-club.png' },
      { name: 'Cryptorus', src: '/wp-content/uploads/2022/11/cryptorus.png' },
      { name: 'Bad Influence', src: '/wp-content/uploads/2022/11/Bad-Influence.png' },
    ],
  },
  sections: [
    {
      kind: 'discord-cards',
      sectionId: 'consultation-agenda',
      sectionClass: 'py-16',
      heading: 'What We Cover in Your Free Web 3.0 Strategy Call',
      cards: [
        {
          headerClass: 'bg-purple-600',
          iconImg: {
            src: '/wp-content/uploads/2022/07/Discord-Marketing-Activities.svg',
            alt: 'Discord Community Audit',
          },
          title: 'Discord & Telegram Growth Blueprint',
          description:
            'Actionable plan to bring your first 2,000+ genuine members, prevent raid bots, and build daily engagement ahead of mint.',
        },
        {
          headerClass: 'bg-fuchsia-600',
          iconImg: {
            src: '/wp-content/uploads/2022/09/Influencer-Selection.svg',
            alt: 'NFT Influencer Shortlist',
          },
          title: 'Vetted KOL & Creator Roadmap',
          description:
            'Recommended mix of X alpha callers, YouTube analysts, and collector DAOs aligned to your budget and target mint price.',
        },
        {
          headerClass: 'bg-indigo-600',
          iconImg: {
            src: '/wp-content/uploads/2022/07/Analysis.svg',
            alt: 'Mint Funnel & PR Plan',
          },
          title: 'Whitelist, PR & Mint-Day Sequencing',
          description:
            'Clear week-by-week timeline covering Tier-1 Web3 PR drops, allowlist funnels, X Spaces, and post-mint floor sustainability.',
        },
      ],
    },
    {
      kind: 'faq',
      variant: 'accordion',
      sectionClass: 'py-16',
      heading: 'Frequently Asked Questions — Free NFT Consultation',
      items: [
        {
          question: 'Is the Web 3.0 NFT marketing consultation really free?',
          paragraphs: [
            [
              'Yes. Our senior Web3 strategists offer a complimentary strategy review (normally valued at $100) with zero obligation so you leave with concrete launch recommendations.',
            ],
          ],
          bullets: [],
        },
        {
          question: 'What stage should my NFT or Web3 project be at before booking?',
          paragraphs: [
            [
              'Whether you are still shaping your concept and artwork or preparing for a mint in 4 weeks, an early audit helps you avoid costly hype mistakes and build organic momentum on schedule.',
            ],
          ],
          bullets: [],
        },
        {
          question: 'What should I prepare before the consultation call?',
          paragraphs: [
            [
              'Share your project pitch deck, website or social handles, target chain, planned supply/mint window, and primary growth goals—our team reviews everything in advance.',
            ],
          ],
          bullets: [],
        },
      ],
    },
  ],
  hasConsultationModal: true,
  modalVariant: 'default',
  modalHeading: 'Get A Free Consultation',
  modalSubmitLabel: 'Submit',
  bottomEnquiry: {
    sectionClass: 'pb-70 gradient-nft',
    mode: 'gradient-nft',
    headingTag: 'h1',
    heading: 'Free NFT Consultation Services',
    paragraphs: [
      [
        'Get a $100 worth Web 3.0 Consultation call for free and get started with your Web 3.0 dreams today.',
      ],
    ],
    bullets: [
      'How Can I Bring 2000 Members to My Discord Community in The First Month?',
      'How to Use NFTs in My Content Strategy?',
      'What Are The Social Platforms That will Help Me Build Meaningful Web 3.0 Connections?',
      'Is It Possible To Generate Hype Among The Web 3.0 Audience With Memes?',
      'Why Should I Hire Web 3.0 Marketing Experts?',
    ],
    trailingParagraphs: [
      [
        'Have More Questions? Avail your free web 3.0 consultation call today to get solutions from experienced marketing experts.',
      ],
    ],
    stats: [],
    formMode: 'callback-4',
    formSubmitLabel: 'Submit',
    subheading: 'We have a Solution For Every One of Your Web 3.0 Marketing Problems',
    formHeading: 'Reach Out To Us',
  },
};
