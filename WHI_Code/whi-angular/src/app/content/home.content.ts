import {
  ALL_FILTER,
  Cta,
  FilterOption,
  FooterColumn,
  Heading,
  Highlight,
  ImageAsset,
  NavLink,
  ProcessStep,
  Project,
  ServiceItem,
  Stat,
  TrustItem,
} from '../shared/models/content.models';
import { WHI_SITE_INFO } from './site-info';

const YEARS = WHI_SITE_INFO.yearsExperience;
const CONTACT_HREF = '#contact';

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    symbol: '⌂',
    title: 'Kitchens & Bathrooms',
    description: 'Make everyday spaces more practical, welcoming, and beautifully finished.',
  },
  {
    number: '02',
    symbol: '▧',
    title: 'Basements & Additions',
    description: 'Make more room for living with thoughtful layouts and functional spaces.',
  },
  {
    number: '03',
    symbol: '◇',
    title: 'Flooring & Painting',
    description: 'Refresh your interiors with carefully finished surfaces and details.',
  },
  {
    number: '04',
    symbol: '⌘',
    title: 'Foundations & Contracting',
    description: 'Demolition, underpinning, drywall, footing, foundation, and general contracting.',
  },
];

const LIVING = 'LIVING SPACES';
const DETAILS = 'RENOVATION PROJECTS';

const PROJECTS: Project[] = [
  { image: 'assets/whi-pic1.png', title: 'Fireplace Feature', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic2.png', title: 'Open Living Area', category: 'living', label: LIVING },
  { image: 'assets/whi-pic3.png', title: 'Home Theatre', category: 'living', label: LIVING },
  { image: 'assets/whi-pic4.png', title: 'Archway Renovation', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic5.png', title: 'Dining & Lounge', category: 'living', label: LIVING },
  { image: 'assets/whi-pic6.png', title: 'Bright Interior', category: 'living', label: LIVING },
  { image: 'assets/whi-pic7.png', title: 'Framing & Structure', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic8.png', title: 'Living Room Renovation', category: 'living', label: LIVING },
  { image: 'assets/whi-pic9.png', title: 'Floor Preparation', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic10.png', title: 'Custom Bar Area', category: 'living', label: LIVING },
  { image: 'assets/whi-pic11.png', title: 'Structural Support', category: 'details', label: DETAILS },
  { image: 'assets/whi-pic12.png', title: 'Theatre & Bar Lounge', category: 'living', label: LIVING },
  { image: 'assets/whi-pic13.png', title: 'Kitchen Area', category: 'living', label: LIVING },
  { image: 'assets/whi-pic14.png', title: 'Living Room', category: 'living', label: LIVING },
  { image: 'assets/whi-pic15.png', title: 'Bathroom Renovation', category: 'details', label: DETAILS },
];

/** All copy, images and lists rendered on the home page. */
export const HOME_CONTENT = {
  header: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Projects', href: '#projects' },
    ] satisfies NavLink[],
    cta: { label: 'Get a Quote ↗', href: CONTACT_HREF } satisfies NavLink,
  },

  hero: {
    heading: {
      eyebrow: WHI_SITE_INFO.name.toUpperCase(),
      title: 'Renovate your home.',
      highlightLead: 'Build a ',
      highlight: 'better space.',
    } satisfies Heading,
    text:
      'Thoughtful renovations. Quality craftsmanship. ' +
      'Spaces designed around your needs, your lifestyle, and your vision.',
    image: {
      src: 'assets/whi-pic8.png',
      alt: 'Interior renovation project by Wang Home Renovations',
    } satisfies ImageAsset,
    primaryCta: { label: 'Start Your Project', href: CONTACT_HREF } satisfies Cta,
    secondaryCta: { label: 'Explore Our Projects', href: '#projects' } satisfies Cta,
    note: 'Residential & Commercial Renovations',
    sideLabel: 'BUILT WITH CARE · STONEY CREEK, ONTARIO',
  },

  trust: [
    { value: String(YEARS), suffix: '+', label: 'Years of Experience' },
    { icon: '◇', label: 'Quality Workmanship' },
    { icon: '⌂', label: 'Residential & Commercial' },
    { icon: '✓', label: 'Licensed & Fully Insured' },
  ] satisfies TrustItem[],

  about: {
    heading: {
      eyebrow: 'GET TO KNOW US',
      title: 'Trusted renovation experts.',
      highlight: 'Built around you.',
    } satisfies Heading,
    image: {
      src: 'assets/whi-pic4.png',
      alt: 'Renovated interior with custom archway',
    } satisfies ImageAsset,
    stat: { value: String(YEARS), lines: ['Years of', 'Experience'] } satisfies Stat,
    caption: 'CRAFTSMANSHIP · QUALITY · CARE',
    paragraphs: [
      `${WHI_SITE_INFO.name} is a renovation and construction company based in ` +
        `Stoney Creek, Ontario, Canada, with ${YEARS} years of industry experience.`,
      'We specialize in residential and commercial renovation projects, providing quality ' +
        'workmanship, professional project management, and reliable renovation solutions ' +
        "tailored to our clients' needs.",
      'From kitchen and bathroom renovations to basement finishing, home additions, flooring, ' +
        'painting, drywall, general contracting, underpinning, demolition, footing, and ' +
        'foundation work, we help make your renovation goals a reality.',
      'We believe every space has the potential to become something exceptional. Our ' +
        'commitment is to create functional, beautiful, and comfortable environments while ' +
        'maintaining high standards of quality and attention to detail.',
    ],
    cta: { label: 'Discover Our Services', href: '#services' } satisfies Cta,
  },

  services: {
    heading: {
      eyebrow: 'WHAT WE DO',
      title: 'Renovation services',
      highlight: 'for every space.',
    } satisfies Heading,
    intro:
      'From refreshing a single room to transforming an entire property, ' +
      'we provide renovation solutions built around your needs.',
    items: SERVICES,
    link: { label: 'Discuss your project ↗', href: CONTACT_HREF } satisfies NavLink,
  },

  projects: {
    heading: {
      eyebrow: 'OUR WORK',
      title: 'Projects built',
      highlight: 'with care.',
    } satisfies Heading,
    intro: 'Explore our renovation work and discover ideas for your own space.',
    cta: { label: 'Plan Your Renovation', href: CONTACT_HREF } satisfies Cta,
    filters: [
      { value: ALL_FILTER, label: 'All Projects' },
      { value: 'living', label: 'Living Spaces' },
      { value: 'details', label: 'Renovation Details' },
    ] satisfies FilterOption[],
    items: PROJECTS,
  },

  process: {
    heading: {
      eyebrow: 'A STRAIGHTFORWARD PROCESS',
      title: 'Your project.',
      highlight: 'Our commitment.',
    } satisfies Heading,
    intro:
      'Every renovation starts with understanding your ideas. We work to provide clear ' +
      'communication, dependable service, and attention to detail from start to finish.',
    cta: { label: "Let's Talk About Your Project", href: CONTACT_HREF } satisfies Cta,
    steps: [
      {
        number: '01',
        title: 'Share Your Vision',
        text: 'Tell us about your space, your goals, and what you want to achieve.',
      },
      {
        number: '02',
        title: 'Plan the Work',
        text: 'Discuss your renovation needs, priorities, and project requirements.',
      },
      {
        number: '03',
        title: 'Bring It to Life',
        text: 'Move forward with care, quality workmanship, and professional project management.',
      },
    ] satisfies ProcessStep[],
  },

  quoteBanner: {
    heading: {
      eyebrow: 'YOUR NEXT PROJECT STARTS HERE',
      title: 'Ready to transform',
      highlight: 'your space?',
    } satisfies Heading,
    cta: { label: 'Request a Quote', href: CONTACT_HREF } satisfies Cta,
  },

  contact: {
    heading: {
      eyebrow: 'GET IN TOUCH',
      title: "Let's talk about",
      highlight: 'your renovation.',
    } satisfies Heading,
    intro:
      'Have a project in mind? Contact us to discuss your renovation requirements ' +
      'and arrange the next steps.',
    assurance: {
      title: 'Licensed & Fully Insured',
      text: 'Committed to professional service and quality workmanship.',
    } satisfies Highlight,
    formHeading: { eyebrow: 'START A CONVERSATION', title: 'Request a Quote' } satisfies Heading,
    formIntro: 'Tell us a little about your project.',
    serviceOptions: [
      'Kitchens & Bathrooms',
      'Basements & Additions',
      'Flooring & Painting',
      'Drywall & General Contracting',
      'Underpinning, Demolition & Foundations',
      'Residential Renovation',
      'Commercial Renovation',
      'Other',
    ],
    messagePlaceholder: 'Tell us about your renovation...',
    emailSubject: 'Renovation quote request',
    emailIntro: 'I would like to request a renovation quote.',
  },

  footer: {
    description: 'Renovation solutions shaped around your space, your needs, and your vision.',
    badge: 'LICENSED & FULLY INSURED',
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'About Us', href: '#about' },
          { label: 'Our Services', href: '#services' },
          { label: 'Our Projects', href: '#projects' },
          { label: 'Contact', href: CONTACT_HREF },
        ],
      },
      {
        title: 'Our Services',
        links: SERVICES.map((s) => ({ label: s.title, href: '#services' })),
      },
    ] satisfies FooterColumn[],
  },
};
