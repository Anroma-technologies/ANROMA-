export const brand = 'ANROMA'
export const founderName = 'ROHAN MANE'
export const email = 'hello@anroma.com'

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]

export const hero = {
  headline: 'Marketing That Has to Perform.',
  support:
    'I help ambitious businesses turn paid traffic into measurable growth — through sharper strategy, better creative and relentless optimisation.',
  ctaPrimary: {
    label: 'Book a Strategy Call',
    href: `mailto:${email}?subject=Book a Strategy Call`,
  },
  ctaSecondary: {
    label: 'See How I Work',
    href: '#approach',
  },
  availability: 'Currently accepting a limited number of clients.',
  credibility: 'Strategy • Paid Media • Creative Testing • Conversion Optimisation',
}

export const trust = {
  principle: 'Every marketing decision should have a measurable reason.',
  metrics: ['ROAS', 'CPA', 'Conversion Rate', 'Revenue'],
}

export const whatIDo = {
  label: 'What I do',
  title: 'Less noise. More performance.',
  description:
    'I focus on the metrics that move the business forward — not vanity numbers that look good in a report.',
  areas: [
    {
      title: 'Paid Acquisition',
      body: 'Meta Ads, Google Ads and other paid acquisition channels managed with a performance lens.',
    },
    {
      title: 'Creative Strategy',
      body: 'Ad concepts, testing frameworks, hooks, messaging and creative direction built for conversion.',
    },
    {
      title: 'Conversion Optimisation',
      body: 'Landing pages, funnels, offers and customer journeys designed to turn clicks into customers.',
    },
    {
      title: 'Growth Strategy',
      body: 'Audience research, experimentation, analytics and scalable acquisition systems for long-term growth.',
    },
  ],
}

export const methodology = {
  label: 'Methodology',
  title: 'How I think about growth.',
  steps: [
    {
      num: '01',
      title: 'Understand',
      body: 'Research the audience, offer, market and unit economics before a single rupee is spent.',
    },
    {
      num: '02',
      title: 'Build',
      body: 'Create the acquisition strategy, messaging architecture and campaign structure.',
    },
    {
      num: '03',
      title: 'Test',
      body: 'Launch controlled experiments across creative, audience and funnel variables.',
    },
    {
      num: '04',
      title: 'Optimise',
      body: 'Double down on what works and continuously improve efficiency and scale.',
    },
  ],
}

export const caseStudies = {
  label: 'Results',
  title: 'Performance speaks louder.',
  items: [
    {
      client: '[CLIENT NAME]',
      industry: 'D2C BRAND',
      problem: 'From inconsistent acquisition to a predictable paid growth system.',
      strategy:
        'Restructured campaigns around unit economics, built a creative testing rhythm and rebuilt the post-click funnel.',
      metrics: [
        { label: 'Revenue', value: '+X%' },
        { label: 'CPA', value: '-X%' },
        { label: 'ROAS', value: '+X.X' },
      ],
    },
    {
      client: '[CLIENT NAME]',
      industry: 'B2B SAAS',
      problem: 'Expensive leads with low down-funnel conversion.',
      strategy:
        'Refined audience targeting, improved landing page messaging and introduced closed-loop reporting between ads and CRM.',
      metrics: [
        { label: 'Cost per Lead', value: '-X%' },
        { label: 'Qualified Leads', value: '+X%' },
        { label: 'Pipeline', value: '+X%' },
      ],
    },
    {
      client: '[CLIENT NAME]',
      industry: 'EDTECH',
      problem: 'High sign-up volume but poor purchase conversion.',
      strategy:
        'Redesigned the offer funnel, added conversion-optimised creative and implemented retargeting based on behavioural signals.',
      metrics: [
        { label: 'Conversion Rate', value: '+X%' },
        { label: 'CAC', value: '-X%' },
        { label: 'ROAS', value: '+X.X' },
      ],
    },
  ],
}

export const whyWork = {
  label: 'Why work with me',
  title: 'You work directly with the person doing the work.',
  description:
    'No layers. No account-manager telephone game. No oversized team between you and the strategy.',
  points: [
    'Direct communication',
    'Senior-level strategy',
    'Faster decisions',
    'Fewer clients',
    'Hands-on optimisation',
    'Clear reporting',
  ],
}

export const services = {
  label: 'Services',
  title: 'Where I can make the biggest difference.',
  items: [
    {
      title: 'Paid Social',
      body: 'Meta, LinkedIn and other paid social platforms planned, bought and optimised for business outcomes.',
    },
    {
      title: 'Google Ads',
      body: 'Search, Performance Max, YouTube and Display built around search intent and profitability.',
    },
    {
      title: 'Campaign Strategy',
      body: 'Objective, budget, audience and channel planning grounded in your margins and growth goals.',
    },
    {
      title: 'Creative Testing',
      body: 'Rapid, structured tests to find winning hooks, formats and messaging at scale.',
    },
    {
      title: 'Landing Page Strategy',
      body: 'Pages, offers and user flows designed to match ad intent and increase conversion.',
    },
    {
      title: 'Conversion Optimisation',
      body: 'Funnel analysis, CRO experiments and post-click improvements that lift return on ad spend.',
    },
    {
      title: 'Analytics & Tracking',
      body: 'Clean measurement, attribution models and dashboards that make decisions easier.',
    },
    {
      title: 'Growth Consulting',
      body: 'Advisory support for founders and marketing teams on acquisition strategy and resource allocation.',
    },
  ],
}

export const pricing = {
  label: 'Pricing',
  title: 'Simple pricing. Serious work.',
  note: 'Ad spend is separate. Final pricing depends on scope, channels and growth stage.',
  tiers: [
    {
      name: 'Starter',
      for: 'For businesses building their acquisition engine.',
      price: '₹7,999',
      period: '/ month',
      features: [
        'Account audit',
        'Campaign strategy',
        'Paid media management',
        'Monthly reporting',
        'Performance recommendations',
      ],
      cta: { label: 'Start a Conversation', href: `mailto:${email}?subject=Starter Plan` },
    },
    {
      name: 'Growth',
      for: 'For businesses ready to scale.',
      price: '₹14,999',
      period: '/ month',
      popular: true,
      features: [
        'Everything in Starter',
        'Advanced campaign management',
        'Creative testing strategy',
        'Funnel optimisation',
        'Weekly optimisation',
        'Growth reporting',
      ],
      cta: { label: 'Start a Conversation', href: `mailto:${email}?subject=Growth Plan` },
    },
    {
      name: 'Partnership',
      for: 'For businesses wanting a hands-on growth partner.',
      price: 'Custom',
      period: '',
      features: [
        'Everything in Growth',
        'Full-funnel strategy',
        'Advanced experimentation',
        'Creative direction',
        'Conversion optimisation',
        'Direct founder access',
      ],
      cta: { label: 'Discuss a Partnership', href: `mailto:${email}?subject=Partnership Plan` },
    },
  ],
}

export const founder = {
  label: 'Founder',
  title: 'One person. One point of contact. Fully invested.',
  body:
    'This is not an agency built around passing work from one department to another. I work directly with clients to understand the business, build the strategy, launch campaigns and optimise what happens next.',
  name: founderName,
  role: 'Performance Marketer & Growth Strategist',
  cta: { label: "Let's talk", href: `mailto:${email}` },
}

export const process = {
  label: 'Process',
  title: 'From first conversation to scaled growth.',
  steps: [
    {
      num: '01',
      title: 'Discovery',
      body: 'A focused session to understand the business, margins, existing data and growth constraints.',
    },
    {
      num: '02',
      title: 'Strategy',
      body: 'A clear plan for channels, messaging, creative and funnel, aligned with revenue goals.',
    },
    {
      num: '03',
      title: 'Launch',
      body: 'Campaigns go live with clean tracking, structured tests and a plan for learning fast.',
    },
    {
      num: '04',
      title: 'Optimisation',
      body: 'Daily and weekly refinements to creative, audiences, bids and landing pages.',
    },
    {
      num: '05',
      title: 'Scale',
      body: 'Double down on winners, introduce new tests and expand the acquisition system profitably.',
    },
  ],
}

export const faq = {
  label: 'FAQ',
  title: 'Questions, answered plainly.',
  items: [
    {
      q: "What's your minimum ad spend?",
      a: 'I typically work with businesses ready to spend at least ₹X,00,000 per month on media. The right number depends on the channel, margin and testing plan.',
    },
    {
      q: 'Do you work with startups?',
      a: 'Yes, if the product, offer and unit economics are clear. I am not the right fit for pre-revenue ideas without a validated offer.',
    },
    {
      q: 'Do you create the ad creatives?',
      a: 'I build the creative strategy, hooks, messaging and testing framework. Execution may involve your in-house team or trusted creators depending on the scope.',
    },
    {
      q: 'Which platforms do you manage?',
      a: 'Primarily Meta Ads, Google Ads, LinkedIn and YouTube. I choose channels based on where your customers actually spend attention.',
    },
    {
      q: 'How long before we see results?',
      a: 'Most campaigns show meaningful directional data within the first 30–45 days. Significant scaling takes 60–90 days of continuous optimisation.',
    },
    {
      q: 'Do you work on a retainer?',
      a: 'Yes. My engagements are retainer-based with a clear monthly scope and reporting rhythm.',
    },
    {
      q: 'Can you audit our existing campaigns?',
      a: 'Absolutely. I offer a paid audit that looks at account structure, creative, tracking and funnel to identify the highest-impact changes.',
    },
    {
      q: 'Do you work with clients outside India?',
      a: 'Yes, as long as time zones and communication expectations are aligned.',
    },
  ],
}

export const finalCta = {
  title: 'Ready to make marketing accountable?',
  support:
    'Tell me what you are trying to grow. I will tell you where I would start.',
  primary: { label: 'Book a Strategy Call', href: `mailto:${email}?subject=Book a Strategy Call` },
  secondary: { label: 'Send an Enquiry', href: `mailto:${email}` },
}

export const footer = {
  tagline: 'Performance marketing for businesses that want measurable growth.',
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  social: [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Instagram', href: 'https://www.instagram.com/anroma.in?igsh=MWZvcXc2NmQzbWk5eA==' },
    { label: 'Email', href: `mailto:${email}` },
  ],
  copyright: `© ${new Date().getFullYear()} ${brand}. All rights reserved.`,
}
