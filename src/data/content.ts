// Single source of truth for all site copy.
// Copy sourced from the Inversa Innovations Figma document + brief.

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
] as const

export const hero = {
  eyebrow: 'Inversa Innovations',
  titleTop: 'Your gateway to',
  titleBottom: 'exceptional development talent',
  subtitle:
    'Unlock the power of remote development with Inversa Innovations. Augment your team or build a dedicated remote squad — a seamless hiring experience aligned with your exact requirements.',
  ctaPrimary: 'Hire Developers',
  ctaSecondary: 'Explore Our Work',
} as const

export const stats = [
  { value: 5, suffix: '+', label: 'Years of experience' },
  { value: 100, suffix: '+', label: 'Engineers & designers' },
  { value: 75, suffix: '%', label: 'Repeat clients' },
] as const

export const about = {
  eyebrow: 'About Inversa',
  lead:
    'Inversa Innovations is a leading Metaverse, Game, and Blockchain development company — delivering cost-effective, sustainable solutions through state-of-the-art technology on a global level.',
  pillars: [
    {
      title: 'Innovation driven',
      body: 'We redefine the tech landscape with a suite of services that blend deep expertise with limitless possibility.',
    },
    {
      title: 'Client focused',
      body: 'Every engagement is shaped around your goals — from first call to source-code handover, you stay in control.',
    },
    {
      title: 'Diverse expertise',
      body: 'A certified talent pool spanning engineering, design, and product, ready to plug into your workflow.',
    },
  ],
} as const

export const services = [
  { id: 'software', title: 'Software Development', copy: 'Scalable web, mobile, and cloud products engineered to last.' },
  { id: 'uiux', title: 'UI/UX Design', copy: 'Interfaces that feel inevitable — considered, tested, refined.' },
  { id: 'marketing', title: 'Digital Marketing', copy: 'Growth systems that turn attention into measurable traction.' },
  { id: 'graphic', title: 'Graphic Design', copy: 'Brand and visual identity with a premium, deliberate edge.' },
  { id: 'ideation', title: 'Product Ideation', copy: 'From napkin sketch to validated roadmap and MVP.' },
  { id: 'hire', title: 'Hire Developers', copy: 'Dedicated remote talent, onboarded in days not months.' },
  { id: 'game', title: 'Game Development', copy: 'Immersive Metaverse, game, and real-time 3D experiences.' },
] as const

export const industries = [
  'EdTech',
  'FinTech',
  'Healthcare',
  'Gaming',
  'Fantasy Sports',
  'Social Network',
  'Food & Beverage',
  'On Demand',
] as const

export const portfolio = [
  {
    name: 'Agreegain',
    tags: ['Web Platform', 'Investor Dashboard', 'Mobile App'],
    copy: 'A farming-investment platform where anyone can own, manage, and earn from agricultural assets — 14.25% to 22% annual returns, tracked live. We shipped the marketing site, investor dashboard, and mobile app as one system.',
    index: '01',
  },
  {
    name: 'Goa247',
    tags: ['Travel Platform', 'Booking Engine', 'Mobile App'],
    copy: 'An end-to-end travel booking experience for Goa — stays, experiences, and transfers in one flow. Destination browser, booking dashboard, and a mobile app built and shipped end to end.',
    index: '02',
  },
] as const

export const whyChooseUs = [
  { title: 'Certified Talent Pool', body: 'Vetted engineers and designers, matched to your stack.' },
  { title: 'Swift Onboarding', body: 'Productive team members integrated within days.' },
  { title: 'Flexible Work Hours', body: 'Overlap with your timezone, on your schedule.' },
  { title: 'Seamless Communication', body: 'Daily standups, shared tooling, zero friction.' },
  { title: 'Source Code Ownership', body: 'Every line you pay for is unconditionally yours.' },
] as const

export const process = [
  { step: 'Connect', body: 'Share your requirements and the outcome you need.' },
  { step: 'Screening', body: 'We shortlist talent matched precisely to your stack.' },
  { step: 'Onboarding', body: 'Your squad plugs into your tools and rituals.' },
  { step: 'Development', body: 'Focused delivery with continuous visibility.' },
  { step: 'Feedback', body: 'Tight loops keep the work aligned and shipping.' },
] as const

export const testimonials = [
  {
    quote:
      'Inversa embedded with our team and shipped faster than we thought possible — without ever compromising on craft.',
    author: 'VP Engineering',
    company: 'FinTech Scale-up',
  },
  {
    quote:
      'The path to the future is only limited by your imagination. Inversa gave ours an engineering team to match.',
    author: 'Founder',
    company: 'Gaming Startup',
  },
  {
    quote:
      'Onboarding took days. Six months in, they own core systems and feel like our own people.',
    author: 'Head of Product',
    company: 'HealthTech',
  },
] as const

export const contact = {
  eyebrow: 'Start a project',
  title: "Let's build something exceptional.",
  body: 'Tell us what you are building. We will tell you the team that ships it.',
  cta: 'Send enquiry',
  email: 'hello@inversainnovations.com',
} as const

export const footer = {
  blurb:
    'Inversa Innovations is a leading Metaverse, Game, and Blockchain development company providing cost-effective and sustainable solutions through state-of-the-art technology on a global level.',
  address: ['52924 Edyth Burgs, West Clifford', 'South Carolina — 15767'],
  columns: [
    { title: 'Company', links: ['About', 'Services', 'Portfolio', 'Career', 'Contact'] },
    { title: 'Solutions', links: ['Healthcare', 'Fintech', 'Gaming', 'Education', 'Supply Chain'] },
    { title: 'Products', links: ['Fantasy App', 'Social Media', 'On Demand', 'Human Resource'] },
  ],
  copyright: '© 2026 Inversa Innovations. All rights reserved.',
} as const
