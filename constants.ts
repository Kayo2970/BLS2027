import {
  Users,
  Lightbulb,
  Target,
  Mic,
  Globe,
  Handshake,
  ShieldCheck,
  History,
  Scroll,
  Award,
  CalendarCheck,
  MapPin,
  Mail,
  Sparkles,
  Coffee,
  Utensils,
  GraduationCap,
  Briefcase,
  Library,
  UserPlus,
  Rocket,
  TrendingUp,
  Cpu,
  Compass,
} from 'lucide-react';

// --- CONFIGURATION (PRESERVED) ---
export const LOGO_URL = '/images/core/logo.webp';
export const WHATSAPP_NUMBER = '917899293097';
export const CONTACT_EMAIL = 'info@bharatleadsummit.com';
export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyQwlYQ503cSWc8v4gmCq3cy1KCFOTlQ2FLclW1RGAWw7PPIGPdXBkwnMcg7fLqjgXO/exec';
export const BROCHURE_URL =
  'https://drive.google.com/file/d/1JqdGKb6S6RprLlXKw1yoySM9Y8SJlGPw/view?usp=sharing';
export const PAYMENT_PORTAL_URL =
  'https://ruasportal.msruas.ac.in/asd_EventPublicUserMaster.htm?eventID=162';
export const SHOWREEL_EMBED_URL =
  'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7417166440669253632?compact=1';

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/share/1EQWdysDEx/?mibextid=wwXIfr',
  instagram_leads:
    'https://www.instagram.com/leads_next_gen_ruas?igsh=MmxhODgyOHA3N2V1&utm_source=qr',
  instagram_bls:
    'https://www.instagram.com/bharatlead_summit?igsh=b3c5dmtwMG43MmMw&utm_source=qr',
  threads:
    'https://www.threads.com/@leads_next_gen_ruas?igshid=NTc4MTIwNjQ2YQ==',
  linkedin:
    'https://www.linkedin.com/in/leads-next-gen-centre-ruas-700555327/',
  youtube:
    'https://youtube.com/@leads_msruas_next_gen_centre?si=o5LCtlMHXJEFnYa6',
};

// --- 2027 SUMMIT IDENTITY ---
export const SUMMIT_META = {
  title: 'Bharat Lead Summit 2027',
  theme: 'ENTREPRENEURSHIP',
  tagline: 'Build for Bharat. Scale for the World.',
  subtitle:
    'Two days of founder keynotes, venture pitch rooms, deep-tech dialogues, and capital-ready networking at Ramaiah University, Bengaluru.',
  dates: '2027 Edition | 2-Day Flagship Conclave',
  venue: 'Gnanagangothri Campus, M. S. Ramaiah University of Applied Sciences',
  city: 'New BEL Road, MSR Nagar, Mathikere, Bengaluru, Karnataka 560054',
  organizer: 'LEADS Next Gen Centre, Faculty of Management and Commerce, RUAS',
  centreEmail: 'leads.ngc@msruas.ac.in',
  centrePhone: '+91 891 013 3283',
};

export const DEVELOPER_CREDIT = {
  label: 'Designed & Developed by',
  name: 'Kayomarz Pavri',
  url: 'https://www.linkedin.com/in/kayomarz-pavri-4b2110188/',
};

export const ENTREPRENEURSHIP_PILLARS = [
  {
    id: 'zero-to-one',
    index: '01',
    title: 'Zero-to-One Venture Building',
    summary:
      'From campus prototypes to category-defining companies with product-market discipline and unit economics.',
    icon: Rocket,
  },
  {
    id: 'deep-tech',
    index: '02',
    title: 'Deep-Tech & Applied AI',
    summary:
      'Commercializing frontier research across AI, mobility, robotics, and sustainable industrial systems.',
    icon: Cpu,
  },
  {
    id: 'capital-access',
    index: '03',
    title: 'Capital & Investor Readiness',
    summary:
      'Direct founder-to-investor pitch rooms, term-sheet clinics, and non-dilutive grant pathways.',
    icon: TrendingUp,
  },
  {
    id: 'bharat-scale',
    index: '04',
    title: 'Sustainable Nation-Building',
    summary:
      'Building resilient enterprises aligned with Viksit Bharat 2047 across Tier-1, Tier-2, and rural markets.',
    icon: Compass,
  },
];

export const VENTURE_TRACKS = [
  {
    code: 'TRK-01',
    name: 'Founders & Operators Stage',
    audience: 'Startup Founders & Early Teams',
    focus: 'Distribution, GTM playbooks, and surviving the first 1,000 days.',
  },
  {
    code: 'TRK-02',
    name: 'Deep-Tech & AI Lab',
    audience: 'R&D Builders & Technical Founders',
    focus: 'Lab-to-market IP commercialization and sovereign AI infrastructure.',
  },
  {
    code: 'TRK-03',
    name: 'Capital & Venture Forum',
    audience: 'Angels, VCs & Institutional Leaders',
    focus: 'Seed-stage conviction, corporate venturing, and strategic CSR capital.',
  },
  {
    code: 'TRK-04',
    name: 'Campus-to-Company Studio',
    audience: 'Student Entrepreneurs & Innovators',
    focus: 'Live pitch evaluations, mentor office hours, and Startup Expo showcases.',
  },
];

export const FAQ_DATA = [
  {
    question: 'Who can attend the Bharat Lead Summit 2027?',
    answer:
      'The summit is designed for startup founders, student entrepreneurs, venture investors, academic leaders, and corporate innovators building for India.',
  },
  {
    question: 'Will participants receive official certification?',
    answer:
      'Yes. All registered delegates receive verified participation certificates from the LEADS Next Gen Centre, Ramaiah University of Applied Sciences.',
  },
  {
    question: 'Where is the summit hosted?',
    answer:
      'University House, New BEL Road, M S R Nagar, Mathikere, Bengaluru, Karnataka 560054.',
  },
  {
    question: 'How can startups or corporates partner as sponsors?',
    answer:
      'Explore our Partnership Matrix on the Sponsorship page for exhibition stalls, pitch-stage branding, and custom founder-access packages.',
  },
];

export const NAV_LINKS = [
  {
    name: 'Home',
    href: '/',
    subLinks: [],
  },
  {
    name: 'About',
    href: '/about',
    subLinks: [
      { name: 'Vision & Mission', href: '/about#about', icon: Target },
      { name: 'Leadership', href: '/about#leadership', icon: Users },
      {
        name: 'Committees',
        href: '/about#committees',
        icon: Award,
        subLinks: [
          { name: 'Executive Council', href: '/about#executive-council' },
          { name: 'Organizing Committee', href: '/about#organizing-committee' },
          { name: 'Organizing Members', href: '/about#organizing-members' },
          { name: 'Collaborative Partners', href: '/about#collaborative-partners' },
        ],
      },
    ],
  },
  {
    name: 'The Summit',
    href: '/summit',
    subLinks: [
      { name: 'Delegate Registration', href: '/register', icon: UserPlus },
      {
        name: 'Agenda',
        href: '/summit#agenda',
        icon: CalendarCheck,
        subLinks: [
          { name: 'Day 01', href: '/summit#agenda-day1' },
          { name: 'Day 02', href: '/summit#agenda-day2' },
        ],
      },
      { name: 'Highlights', href: '/summit#highlights', icon: Sparkles },
      {
        name: 'Advisory Board',
        href: '/summit#speakers',
        icon: Mic,
        subLinks: [
          { name: 'Governing Council', href: '/summit#speakers-governing' },
          { name: 'Corporate Advisory', href: '/summit#speakers-corporate' },
          { name: 'Academic Advisory', href: '/summit#speakers-academic' },
        ],
      },
    ],
  },
  {
    name: 'Sponsors',
    href: '/sponsorship',
    subLinks: [
      { name: 'Partnership Matrix', href: '/sponsorship#sponsorship', icon: ShieldCheck },
      { name: 'Current Partners', href: '/sponsorship#partners', icon: Handshake },
    ],
  },
  {
    name: 'Past Initiatives',
    href: '/past-initiatives',
    subLinks: [],
  },
  {
    name: 'Contact',
    href: '/contact',
    subLinks: [
      { name: 'Get in Touch', href: '/contact', icon: Mail },
      { name: 'Our Location', href: '/contact#location', icon: MapPin },
    ],
  },
];

export const REGISTRATION_CATEGORIES = [
  {
    id: 'student',
    title: 'Student Founder & Delegate',
    icon: GraduationCap,
    description: 'For university builders, student founders, and research scholars.',
    features: ['Keynote & Panel Access', 'Official Summit Certification', 'Startup Expo Entry'],
    color: 'ember',
  },
  {
    id: 'academic',
    title: 'Academic & Ecosystem Leader',
    icon: Library,
    description: 'For faculty mentors, incubation heads, deans, and educators.',
    features: [
      'Innovation Roundtables',
      'Research & Policy Dialogues',
      'Networking Lunch',
      'Faculty Development Certificate',
    ],
    color: 'ink',
  },
  {
    id: 'industry',
    title: 'Founder & Industry Delegate',
    icon: Briefcase,
    description: 'For startup founders, venture investors, and corporate executives.',
    features: [
      'VIP Founder Lounge',
      'Gala Dinner Invitation',
      'Investor & Strategy Roundtables',
      'Startup Pitch Access',
    ],
    color: 'ember',
  },
];

export const PASS_TIERS = [
  {
    id: 'silver',
    name: 'Silver Pass',
    price: '₹499',
    color: 'border-hairline shadow-ink-sm',
    accent: 'bg-subtle text-ink',
    perks: [
      'Paper Bag & Notepad',
      'Standard Pen',
      'Delegate Badge',
      'Event Map & Schedule',
      'Customized Wrist Band',
      'Access to Startup Expo',
    ],
  },
  {
    id: 'gold',
    name: 'Gold Pass',
    price: '₹999',
    color: 'border-ember-500 shadow-ember-sm',
    accent: 'bg-ember-50 text-ember-700',
    perks: [
      'Standard Bag & Notebook',
      'Pen',
      'Delegate Badge',
      'Event Map & Schedule',
      'Snack & Food Coupon (1 each)*',
      'Event Cap',
      'Customized Wrist Band',
      'Exclusive Access to Cultural Night',
      'Access to Startup Expo',
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum Pass',
    price: '₹1999',
    color: 'border-ink shadow-ink-md',
    accent: 'bg-ink text-white',
    perks: [
      'Premium Bag & Notebook',
      'Quality Pens',
      'Bharatleads Printed Cap',
      'Delegate Badge & Key Chain',
      'Event Map & Schedule',
      'Food Coupon Access (Everyday + Gala Dinner)',
      'Customized Wrist Band',
      'Commemorative Mugs',
      'Exclusive Access to Cultural Night',
      'Access to Startup Expo',
    ],
  },
];

export const SUMMIT_SCHEDULE = {
  day1: [
    { time: '08:30 AM', event: 'Founder & Delegate Registration', icon: Users },
    { time: '09:30 AM', event: 'Ramaiah Anthem & Summit Inauguration', icon: Sparkles },
    { time: '09:45 AM', event: 'Welcome Address by Prof. (Dr.) K.M. Sharath Kumar', icon: Mic },
    {
      time: '09:55 AM',
      event: 'Context Setting Address: Sankalp Se Siddhi by Dr Subhadeep Mukherjee',
      icon: Target,
    },
    {
      time: '10:05 AM',
      event: 'Inaugural Address by the Chief Guest',
      icon: Mic,
      speakers: [
        {
          name: 'To Be Announced',
          role: 'Chief Guest',
          company: '',
          image: '',
          confirmed: false,
        },
      ],
    },
    {
      time: '10:20 AM',
      event: 'Keynote Address by Mr Ramanan Ramanathan',
      icon: Mic,
      speakers: [
        {
          name: 'Mr Ramanan Ramanathan',
          role: 'Mission Governing Board Member, India AI Mission',
          company: 'DST India',
          image: '/images/speakers/ramanan-ramanathan.webp',
          confirmed: true,
        },
      ],
    },
    { time: '10:35 AM', event: 'Journey of LEADS by Mr Gurutejas C', icon: History },
    { time: '10:40 AM', event: 'Presidential Address by Prof. (Dr.) K.K. Raina', icon: Mic },
    { time: '10:55 AM', event: 'Vote of Thanks by Dr Pallabi Mund & Group Photo', icon: Users },
    { time: '11:10 AM', event: 'Tea Break & Founder Networking', icon: Coffee },
    {
      time: '11:25 AM',
      event: 'Panel Discussion: Building & Scaling Deep-Tech Ventures',
      icon: Lightbulb,
      moderator: {
        name: 'Dr Ganesaraman K',
        role: 'Moderator',
        company: '[24]7.ai',
        image: '/images/speakers/ganesaraman-k.webp',
        confirmed: true,
      },
      speakers: [
        {
          name: 'Mr Prateek Madhav',
          role: 'Co-Founder & CEO',
          company: 'AssisTech Foundation (ATF)',
          image: '/images/speakers/prateek-madhav.webp',
          confirmed: true,
        },
        {
          name: 'Dr Abhay Tiwari',
          role: 'CEO',
          company: 'Spatiality.ai',
          image: '/images/speakers/abhay-tiwari.webp',
          confirmed: true,
        },
        {
          name: 'Mr Nishant Niranjan',
          role: 'Co-founder & CEO',
          company: 'SolvusAI Technologies',
          image: '/images/speakers/nishant-niranjan.webp',
          confirmed: true,
        },
      ],
    },
    {
      time: '12:25 PM',
      event: 'Fireside Chat: Entrepreneurial Leadership for Sustainable Growth',
      icon: Users,
      moderator: {
        name: 'Dr Pallabi Mund',
        role: 'Associate Professor and Events Head',
        company: 'LEADS Next Gen Centre, RUAS',
        image: '/images/committee/pallabi-mund.webp',
        confirmed: true,
      },
      speakers: [
        {
          name: 'Dr Roy',
          role: 'CEO & Co-Founder',
          company: 'Racehorse Business Consulting (RBC)',
          image: '/images/speakers/roy.webp',
          confirmed: true,
        },
        {
          name: 'Ms. Padmaja Narsipur',
          role: 'Founder',
          company: 'Adeptic Creative Labs & Clearly Blue Digital',
          image: '/images/speakers/padmaja-narsipur.webp',
          confirmed: true,
        },
        {
          name: 'Mr Ramana Kumar Musunuru',
          role: 'Co-Founder',
          company: 'FYB TECHNOLOGIES LLP',
          image: '/images/speakers/ramana-kumar-musunuru.webp',
          confirmed: true,
        },
      ],
    },
    { time: '01:25 PM', event: 'Lunch & Startup Expo Walkthrough', icon: Utensils },
    {
      time: '02:25 PM',
      event: 'Workshop: From Idea to Investment by Mr Sandeep Ohri',
      icon: Briefcase,
      speakers: [
        {
          name: 'Mr Sandeep Ohri',
          role: 'Venture & Strategy Advisor',
          company: 'Bengaluru',
          image: '/images/speakers/sandeep-ori.webp',
          confirmed: true,
        },
      ],
    },
    { time: '04:00 PM', event: 'Cultural Showcase', icon: Sparkles },
    { time: '05:00 PM', event: 'Evening Tea & Founder Mixer', icon: Coffee },
  ],
  day2: [
    {
      time: '09:30 AM',
      event: 'Talk: Emerging Technologies & Venture Creation by Dr. Muthukumaraswamy D P K',
      icon: Mic,
      speakers: [
        {
          name: 'Dr. Muthukumaraswamy D P K',
          role: 'CEO',
          company: 'KrutiBimb',
          image: '/images/speakers/muthukumaraswamy-dpk.webp',
          confirmed: true,
        },
      ],
    },
    { time: '10:30 AM', event: 'Tea Break & Networking', icon: Coffee },
    {
      time: '11:00 AM',
      event: 'Panel Discussion: Talent, Culture & Future-Ready Organizations',
      icon: Users,
      moderator: {
        name: 'Bindu Venkatesh',
        role: 'Moderator',
        company: '',
        image: '',
        confirmed: false,
      },
      speakers: [
        {
          name: 'Mr Shivakumar Venkateswaran',
          role: 'CHRO',
          company: 'USDC Global',
          image: '/images/speakers/shivakumar-venkateswaran.webp',
          confirmed: true,
        },
        { name: 'Speaker TBA', role: '', company: '', image: '', confirmed: false },
        { name: 'Speaker TBA', role: '', company: '', image: '', confirmed: false },
      ],
    },
    {
      time: '12:00 PM',
      event: 'Fireside Chat: Defence Tech & Strategic Entrepreneurship',
      icon: ShieldCheck,
      moderator: {
        name: 'Major Arun Sreedharan',
        role: 'Deputy Director',
        company: 'CNSS, RUAS',
        image: '/images/speakers/arun-sreedharan.webp',
        confirmed: true,
      },
      speakers: [
        { name: 'Speaker TBA', role: 'Defence & Aerospace', company: '', image: '', confirmed: false },
        { name: 'Speaker TBA', role: 'Deep-Tech Founder', company: '', image: '', confirmed: false },
        { name: 'Speaker TBA', role: 'Policy Strategist', company: '', image: '', confirmed: false },
      ],
    },
    { time: '01:00 PM', event: 'Lunch & Investor Roundtable', icon: Utensils },
    {
      time: '02:00 PM',
      event: 'Session: Catalytic Capital & Strategic CSR',
      icon: Globe,
      speakers: [
        {
          name: 'Ashwani Sinha',
          role: 'Speaker',
          company: '',
          image: '',
          confirmed: false,
        },
      ],
    },
    { time: '02:45 PM', event: 'Valedictory Opening Address by Dr Subhadeep Mukherjee', icon: Mic },
    {
      time: '02:50 PM',
      event: 'Address by Valedictory Chief Guest',
      icon: Mic,
      speakers: [
        {
          name: 'To Be Announced',
          role: 'Chief Guest',
          company: '',
          image: '',
          confirmed: false,
        },
      ],
    },
    {
      time: '03:10 PM',
      event: 'Keynote Address: The New Age of Entrepreneurial Leadership',
      icon: Lightbulb,
      speakers: [
        {
          name: 'Mr Naganagouda',
          role: 'NHRD',
          company: '',
          image: '/images/speakers/naganagouda.webp',
          confirmed: true,
        },
      ],
    },
    { time: '03:25 PM', event: 'Summit Report by Dr Pallabi Mund', icon: Scroll },
    { time: '03:40 PM', event: 'BLS Journey by Mr. Abhijit Arya', icon: History },
    { time: '03:45 PM', event: 'Bharat Lead Awards & Certificate Distribution', icon: Award },
    { time: '04:00 PM', event: 'Vote of Thanks', icon: Mic },
    { time: '04:10 PM', event: 'National Anthem & Closing', icon: Sparkles },
    { time: '04:15 PM', event: 'Closing Tea & Networking', icon: Coffee },
  ],
};

export const STATS = [
  { label: 'Delegates & Builders', value: '100+' },
  { label: 'Industry & VC Leaders', value: '40+' },
  { label: 'Startup Founders', value: '25+' },
  { label: 'Young Innovators', value: '35+' },
];

export const PARTNERS = {
  collaborators: [
    { name: 'Faculty of Management and Commerce (FMC), RUAS', logo: '/images/partners/ruas-fmc.webp' },
    { name: 'Ramaiah Technology Business Incubator (RTBI)', logo: '/images/partners/rtbi.webp' },
    { name: 'Government of Karnataka', logo: '/images/partners/govt-karnataka.webp' },
    { name: 'K-TECH (Karnataka Innovation & Technology Society)', logo: '/images/partners/k-tech.webp' },
    { name: 'Startup Karnataka', logo: '/images/partners/startup-karnataka.webp' },
    { name: 'Bangalore Management Association (BMA)', logo: '/images/partners/bma.webp' },
    { name: "Institution's Innovation Council (IIC)", logo: '/images/partners/iic.webp' },
  ],
  media: { name: 'Business Standard', logo: '/images/partners/business-standard.webp' },
  industry: [
    'FICCI',
    'BCIC',
    'ISTD',
    'NHRD Network',
    'AIMS',
    'AIMA',
    'NITI Aayog',
    'Dept of Science & Technology',
    'Skill India',
    'NSDC',
    'IDFC First Bank',
    'Tata Capital',
    'SBI Foundation',
    'IBM',
    'Wipro',
    'Cisco',
    '[24]7.ai',
    'Concordia University',
    'University of Fraser Valley',
    'Edelman Global Advisory',
  ],
};

export const PAST_INITIATIVES = [
  {
    title: 'Bharat Lead Summit 2026',
    year: '2026',
    description:
      'Flagship national summit at Ramaiah University convening founders, policymakers, and industry pioneers on sustainable growth and Viksit Bharat 2047.',
    image: '/images/events/bls-2026.jpg',
  },
  {
    title: 'India AI Impact Summit 2026 Pre-Summit Roundtable',
    year: '2026',
    description:
      'High-level roundtable on responsible AI deployment, sovereign digital infrastructure, and startup readiness ahead of the India AI Impact Summit.',
    image: '/images/events/india-ai-presummit-2026.jpg',
  },
  {
    title: 'Anvaya Innovation Summit 2026',
    year: '2026',
    description:
      'Interdisciplinary innovation and venture showcase connecting campus builders, deep-tech mentors, and ecosystem partners.',
    image: '/images/events/anvaya-2026.webp',
  },
  {
    title: 'FKCCI Global MSME Conclave 2026',
    year: '2026',
    description:
      'Delegates explored Industry 4.0 automation, cash-flow mastery, IPO readiness, and direct vendor-to-corporate buyer networks at Palace Grounds.',
    image: '/images/events/fkcci-msme-2026.webp',
  },
  {
    title: 'National Leadership Day & Badging Ceremony',
    year: '2026',
    description:
      'Official induction of the LEADS Advisory & Core Council by Padmashree Awardee Dr. Vijayalakshmi Deshmane alongside BCIC and NHRD leaders.',
    image: '/images/events/national-leadership-day-2026.webp',
  },
  {
    title: 'Catalyst Insight Leadership Talk Series 9.0',
    year: '2026',
    description:
      'Latest edition of the flagship speaker series featuring founders and enterprise leaders on breaking barriers, AI-era leadership, and venture execution.',
    image: '/images/events/catalyst-insight-9.webp',
  },
];

export const LEGACY_STATS = [
  { event: 'Events Hosted in Year 1 (Masterclasses & Summits)', count: '30+' },
  { event: 'Leaders & Delegates Impacted Nationwide', count: '5,000+' },
  { event: 'LEADS Inauguration & National Leadership Day', count: '02' },
  { event: 'FKCCI Global MSME & BCIC Generative Economy Conclaves', count: '03' },
  { event: 'Catalyst Insight Leadership Talk Series', count: '04' },
];

export const ADDITIONAL_INITIATIVES = [
  'Catalyst Insight Series 1.0 - 4.0',
  'FKCCI Global MSME Conclave 2026',
  'BCIC Generative Economy Roundtable',
  'BCIC Annual EHS & Sustainability Awards',
  'NHRD Bangalore Thought Leadership Meet',
  '9th State Level Seminar',
  'Educational Visit to Rashtrapati Bhavan & iPHEX',
  'National Leadership Day Badging',
  'REEN Conference',
  'Green Leaders Circle',
];

export const AGENDA_TOPICS = [
  "Bharat's Startup Power: Creating 10 Million Founders by 2035",
  'Zero to One in Deep-Tech: Turning Lab IP into Venture-Scale Companies',
  'From Job Seekers to Job Creators: Rethinking Campus Entrepreneurship',
  'The Creator & AI Economy: Authenticity, Distribution & New Media Ventures',
  'Venture Capital, Angel Syndicates & Non-Dilutive Grants for Bharat',
  'Defence, Climate & Sovereign Tech: High-Conviction Sectors for 2030',
  'Financial Architecture for Gen Z Founders: Wealth, Equity & Digital Rails',
];

export const LEADERSHIP_MESSAGES = [
  {
    name: 'Prof. Kuldeep Kumar Raina',
    role: 'Patron (LEADS Next Gen Centre) | Hon. Vice-Chancellor, RUAS',
    message:
      "Developing futuristic leaders focused on sustainable action. Leadership is responsibility, empathy, and compassion in driving India's socio-economic advancement.",
    image: '/images/leadership/kuldeep-raina.webp',
    linkedin: 'https://www.linkedin.com/in/dr-kuldeep-raina-b4207524',
  },
  {
    name: 'Dr. K. M. Sharath Kumar',
    role: 'Chief Advisor (LEADS Next Gen Centre) | Dean, FMC, RUAS',
    message:
      'A platform for students, faculty, and industry leaders to tackle contemporary challenges and work towards Viksit Bharat 2047 through entrepreneurial skill upliftment.',
    image: '/images/leadership/sharath-kumar.webp',
    linkedin: 'https://www.linkedin.com/in/dr-k-m-sharath-kumar-ph-d-80400714',
  },
  {
    name: 'Dr. Subhadeep Mukherjee',
    role: 'Advisor (LEADS Next Gen Centre) | CEO, Ramaiah Technology Business Incubator (RTBI)',
    message:
      'We unite venture builders, policymakers, and young entrepreneurs to turn high-conviction ideas into lasting, ethical enterprises.',
    image: '/images/leadership/subhadeep-mukherjee.webp',
    linkedin: 'https://www.linkedin.com/in/dr-subhadeep-mukherjee-aa78a182',
  },
];

export const HIGHLIGHTS = [
  {
    title: 'Founder Keynotes & Playbooks',
    description:
      'Candid lessons on zero-to-one execution, distribution, and category creation from operators who built at scale.',
    icon: Mic,
    color: 'bg-ember-600',
  },
  {
    title: 'Deep-Tech & AI Panels',
    description:
      'Unfiltered debates on commercializing applied AI, robotics, and frontier engineering out of India.',
    icon: Cpu,
    color: 'bg-ink',
  },
  {
    title: 'Venture Fireside Chats',
    description:
      'Intimate conversations on sustainable unit economics, defence-tech, and resilient founder mental models.',
    icon: Target,
    color: 'bg-ember-600',
  },
  {
    title: 'Idea-to-Investment Workshop',
    description:
      'Hands-on fundraising clinic covering pitch decks, cap tables, and closing your first institutional check.',
    icon: Rocket,
    color: 'bg-ink',
  },
  {
    title: 'Startup Expo & Capital Connect',
    description:
      'Live product demos, investor office hours, and strategic corporate-startup partnership roundtables.',
    icon: Globe,
    color: 'bg-ember-600',
  },
];

export const SPEAKERS = {
  governing: [
    {
      name: 'Dr. Ramanan Ramanathan',
      image: '/images/speakers/ramanan-ramanathan.webp',
      title: 'Chairperson, Dept. of Science & Technology, GoI',
      role: 'Founder Mission Director, Atal Innovation Mission (AIM)',
      linkedin: 'https://www.linkedin.com/in/rramanan27',
    },
    {
      name: 'Dr. Rishikesh Patankar',
      image: '/images/speakers/rishikesh-patankar.webp',
      title: 'Vice President',
      role: 'National Skill Development Corporation (NSDC)',
      linkedin: 'https://www.linkedin.com/in/rishikesh-patankar-ph-d-a0bb0863',
    },
    {
      name: 'Mr. Balakrisnan I',
      image: '/images/speakers/balakrisnan-i.webp',
      title: 'Joint Director / Scientist',
      role: 'Ministry of Electronics & Information Technology, GoI',
      linkedin: 'https://www.linkedin.com/in/balakrishna-i-9a4257181',
    },
    {
      name: 'Mr. Apurva Kumar Mishra',
      image: '/images/speakers/apurva-mishra.webp',
      title: 'Consultant',
      role: 'Economic Advisory Board, Prime Minister of India',
      linkedin: 'https://www.linkedin.com/in/apurvakumarmishra/',
    },
    {
      name: 'Mr. Ashish Somani',
      image: '/images/speakers/ashish-somani.webp',
      title: 'Program Director',
      role: 'MeitY & INDIAai, Government of India',
      linkedin: 'https://www.linkedin.com/in/anishsomani/',
    },
    {
      name: 'Mr. Aman Bhaiya',
      image: '/images/speakers/aman-bhaiya.webp',
      title: 'Vice President',
      role: 'SBI Foundation',
      linkedin: 'https://www.linkedin.com/in/amanbhaiya',
    },
  ],
  corporate: [
    {
      name: 'Mr. Vidur Dewan',
      image: '/images/speakers/vidur-dewan.webp',
      title: 'Associate Vice President',
      role: 'Edelman Global Advisory & Former Associate PMO',
      linkedin: 'https://www.linkedin.com/in/vidur-d',
    },
    {
      name: 'Dr. Ganesaraman K',
      image: '/images/speakers/ganesaraman-k.webp',
      title: 'Vice President & Head of Global Internal Audit',
      role: '[24]7.ai & CSR Trustee',
      linkedin: 'https://www.linkedin.com/in/ganesaraman',
    },
    {
      name: 'Dr. Praveen Kamath Kumbla',
      image: '/images/speakers/praveen-kamath.webp',
      title: 'General Manager HR',
      role: 'Global Strategic Hiring & Redeployment Head, Wipro',
      linkedin: 'https://www.linkedin.com/in/dr-praveen-kamath-kumbla-04111811a',
    },
    {
      name: 'Mr. Vithal Madyalkar',
      image: '/images/speakers/vithal-madyalkar.webp',
      title: 'Director',
      role: 'IBM Innovation Centre for Education',
      linkedin: 'https://www.linkedin.com/in/vithalm',
    },
    {
      name: 'Mr. Manoj Prasad',
      image: '/images/speakers/manoj-prasad.webp',
      title: 'Regional Head',
      role: 'Tata Capital',
      linkedin: 'https://www.linkedin.com/in/prasadmanoj',
    },
  ],
  academic: [
    {
      name: 'Prof. Govind R. Kadambi',
      image: '/images/speakers/govind-kadambi.webp',
      title: 'Professor',
      role: 'Ramaiah University of Applied Sciences',
      linkedin: 'https://www.linkedin.com/in/govind-kadambi-64106a141',
    },
    {
      name: 'Dr. M.H. Bala Subramanya',
      image: '/images/speakers/bala-subramanya.webp',
      title: 'Professor, Dept. of Management Studies',
      role: 'Indian Institute of Science (IISc), Bangalore',
      linkedin: 'https://www.linkedin.com/in/bala-subrahmanya-m-h-680b968/',
    },
    {
      name: 'Dr. Jon Thomas',
      image: '/images/speakers/jon-thomas.webp',
      title: 'Associate Professor',
      role: 'University of Fraser Valley, Canada',
      linkedin: 'https://www.linkedin.com/in/drvjthomas',
    },
    {
      name: 'Dr. Suchit Ahuja',
      image: '/images/speakers/suchit-ahuja.webp',
      title: 'Associate Professor, Business Technology Management',
      role: 'Concordia University, Canada',
      linkedin: 'https://www.linkedin.com/in/asuchit',
    },
  ],
};

export const COMMITTEES = {
  executive: [
    {
      name: 'Prof. Kuldeep Kumar Raina',
      image: '/images/leadership/kuldeep-raina.webp',
      role: 'Patron (LEADS Next Gen Centre)',
      designation: 'Hon. Vice-Chancellor, RUAS',
      linkedin: 'https://www.linkedin.com/in/dr-kuldeep-raina-b4207524',
    },
    {
      name: 'Dr. K. M. Sharath Kumar',
      image: '/images/leadership/sharath-kumar.webp',
      role: 'Chief Advisor (LEADS Next Gen Centre)',
      designation: 'Dean, Faculty of Management and Commerce, RUAS',
      linkedin: 'https://www.linkedin.com/in/dr-k-m-sharath-kumar-ph-d-80400714',
    },
    {
      name: 'Dr. Subhadeep Mukherjee',
      image: '/images/leadership/subhadeep-mukherjee.webp',
      role: 'Advisor (LEADS Next Gen Centre)',
      designation: 'CEO, Ramaiah Technology Business Incubator (RTBI)',
      linkedin: 'https://www.linkedin.com/in/dr-subhadeep-mukherjee-aa78a182',
    },
    {
      name: 'Dr. Pallabi Mund',
      image: '/images/committee/pallabi-mund.webp',
      role: 'Centre Head (LEADS Next Gen Centre)',
      designation: 'Associate Professor of FMC, RUAS',
      linkedin: 'https://www.linkedin.com/in/dr-pallabi-mund-53163a20',
    },
    {
      name: 'Dr. Ajay R',
      image: '/images/committee/ajay-r.webp',
      role: 'Finance Advisor & Auditor (LEADS Next Gen Centre)',
      designation: 'Sr. Assistant Professor & Program Head - BCom, FMC, RUAS',
      linkedin: 'https://www.linkedin.com/in/ajay-r-50b467270',
    },
    {
      name: 'Dr. Kiran Kumar B.M.',
      image: '/images/committee/kiran-kumar.webp',
      role: 'Head Events (RTC Campus)',
      designation: 'Associate Professor of FET, RUAS | Head - IIC, RUAS',
      linkedin: 'https://www.linkedin.com/in/dr-kiran-kumar-b-m-17539769',
    },
    {
      name: 'Ms. Sujata Bijwe',
      image: '/images/committee/sujata-bijwe.webp',
      role: 'Head Industry Connect (LEADS Next Gen Centre)',
      designation: 'Adjunct Faculty of FMC, RUAS',
      linkedin: null,
    },
  ],
  core: [
    {
      name: 'Mr. Gurutejas C',
      image: '/images/committee/gurutejas-c.webp',
      role: 'Sr. President',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: 'https://www.linkedin.com/in/gurutejas-c-215216291/',
    },
    {
      name: 'Mr. Abhijit Arya',
      image: '/images/committee/abhijit-arya.webp',
      role: 'Sr. Vice President',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: 'https://www.linkedin.com/in/abhijit-arya-402570285/',
    },
    {
      name: 'Mr. Laksh Soorya Singh',
      image: '/images/committee/laksh-soorya-singh.webp',
      role: 'Sr. Events & Operations Head',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: 'https://www.linkedin.com/in/laksh-soorya-singh-ab4212291/',
    },
    {
      name: 'Mr. Bhawen Maroo',
      image: '/images/committee/bhawen-maroo.webp',
      role: 'Sr. Events & Operations Head',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: 'https://www.linkedin.com/in/bhawen-maroo/',
    },
    {
      name: 'Ms. Shreesha S.N',
      image: '/images/committee/shreesha-sn.webp',
      role: 'Sr. Social Media & Design Head',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: 'https://www.linkedin.com/in/shreesha-s-n-549536292/',
    },
    {
      name: 'Ms. Bharvi A Padia',
      image: '/images/committee/bharvi-padia.webp',
      role: 'Sr. PR Head',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: 'https://www.linkedin.com/in/bharvi-a-7063a62a0/',
    },
    {
      name: 'Mr. Arvind Rakshith G',
      image: '/images/committee/arvind-rakshith.webp',
      role: 'Sr. Finance & Sponsorship Head',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: 'https://www.linkedin.com/in/arvind-rakshith-94a36a375/',
    },
    {
      name: 'Mr. Syed Furqaan Ahmed',
      image: '/images/committee/syed-furqaan.webp',
      role: 'Sr. Research & Development Head',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: 'https://www.linkedin.com/in/sydkwests/',
    },
    {
      name: 'Ms. Sadiya Sawood',
      image: '/images/committee/sadiya-sawood.webp',
      role: 'Sr. Leadership & Development Head',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: null,
    },
    {
      name: 'Ms. Nimisha K M',
      image: '/images/committee/nimisha-km.webp',
      role: 'Sr. Sustainability & Innovation Head',
      designation: 'Alumni Student Council, LEADS Next Gen Centre',
      linkedin: null,
    },
  ],
  organizingMembers: [
    { name: 'Mr. Nuthan H', image: '/images/committee/nuthan-h.webp', role: 'President', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Mr. Kunal Bhadauria', image: '/images/committee/kunal-bhadauria.webp', role: 'Vice President', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Mr. Kayomarz Pavri', image: '/images/committee/kayomarz-pavri.webp', role: 'Head - Design & Digital Media', designation: 'Core Committee & Tech Lead', linkedin: null },
    { name: 'Ms. Shwetha S', image: '/images/committee/shwetha-s.webp', role: 'Head - Design and Social Media', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Mr. Sudev Mitra', image: '/images/committee/sudev-mitra.webp', role: 'Chief Coordinator', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Ms. Jyotsna Karn', image: '/images/committee/jyotsna-karn.webp', role: 'Chief Coordinator', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Mr. Pranav P J', image: '/images/committee/pranav-pj.webp', role: 'Chief Coordinator', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Ms. Shravya T', image: '/images/committee/shravya-t.webp', role: 'Chief Coordinator', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Mr. Shriram SG', image: '/images/committee/shriram-sg.webp', role: 'General Secretary', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'S Bhavya Shree', image: '/images/committee/bhavya-shree.webp', role: 'General Secretary', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Mr. Manoj Petakamsetty', image: '/images/committee/manoj-petakamsetty.webp', role: 'General Secretary', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Mr. Yash Chandak', image: '/images/committee/yash-chandak.webp', role: 'Head - Operations and Logistics', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Ms. Niyati Chawra', image: '/images/committee/niyati-chawra.webp', role: 'Head - Leadership and Development', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Kishan KP', image: '/images/committee/kishan-kp.webp', role: 'Head - Marketing and Branding', designation: 'Core Committee, LEADS', linkedin: null },
    { name: 'Mr. Aravind Manashetti', image: '/images/committee/arvind-manashetti.webp', role: 'Head - Finance and Sponsorship', designation: 'Core Committee, LEADS', linkedin: null },
  ],
  collaborativePartners: [
    {
      name: 'Ms. Sahana Mahadev',
      image: '/images/committee/sahana-mahadev.webp',
      role: 'Sr. Student Advisor',
      designation: 'Student Advisory Council, LEADS',
      linkedin:
        'https://www.linkedin.com/in/sahana-mahadev-7b7532154?utm_source=share&utm_via&utm_content=profile&utm_medium=member_android',
    },
    {
      name: 'Mr. Anurag Pandey',
      image: '/images/committee/anurag-pandey.webp',
      role: 'Sr. Student Advisor',
      designation: 'Student Advisory Council, LEADS',
      linkedin:
        'https://www.linkedin.com/in/anurag-pandey-126b5326b?utm_source=share&utm_via&utm_content=profile&utm_medium=member_android',
    },
  ],
};

export const SPONSORSHIP_MATRIX = {
  corporate: {
    title: 'Startups, Corporate Firms, MNCs',
    tiers: [
      {
        name: 'Event Sponsor',
        price: '₹3,00,000',
        benefits: [
          'Standy and Banners',
          'Digital Promotions',
          'Branding in Summit Badges & Bands',
          'Summit Dinner Invitation',
          'Exhibition Stall',
          'Title Association',
        ],
      },
      {
        name: 'Co-Sponsor',
        price: '₹4,00,000',
        benefits: [
          'Logo on Main Screen and Banners (Co-Sponsor Recognition)',
          'Digital Promotions',
          'Video Feature During Inauguration',
          'LED Screen Display',
          'Summit Dinner Invitation',
          'Exhibition Stall',
        ],
      },
      {
        name: 'Title Sponsor',
        price: '₹5,00,000',
        benefits: [
          'Title Logo Association Across Summit Platforms',
          'Branding on Banners and Promotions',
          'Video Feature During Inauguration',
          'Summit Podium Presence & LED Screen Display',
          'Summit Dinner Invitation',
          'Recognition Memento',
          'Exhibition Stall',
        ],
      },
      {
        name: 'Gold Sponsor',
        price: '₹10,00,000',
        benefits: [
          'Title Association & Branding on Banners/Promotions',
          'Video Feature During Inauguration',
          'Mention During Inauguration & Valedictory Ceremony',
          'Summit Podium Presence & LED Screen Display',
          'Gala Dinner Branding (Invitation Visibility)',
          'Panel Speaker Opportunity',
          'Branding in Summit Kit, Badges & Bands',
          'Networking Arena Access',
          'Exhibition Stall',
        ],
      },
      {
        name: 'Platinum Sponsor',
        price: '₹15,00,000',
        benefits: [
          'Title Association & Bharat Lead Award Recognition',
          'Branding on Banners, Posters, and Digital Promotions',
          'Video Feature During Inauguration and Key Sessions',
          'Mention During Inauguration & Valedictory Ceremony',
          'Summit Podium Presence & LED Screen Display',
          'Exclusive Branding during the Summit Gala Dinner',
          'Product Launch Opportunity',
          'Panel Speaker in Panel Discussions',
          'Branding in Summit Kit, Badges & Bands',
          'Networking Arena Access',
          'Exhibition Stall',
        ],
      },
    ],
  },
  educational: {
    title: 'Educational Institutions',
    tiers: [
      {
        name: 'Co-Host',
        price: '₹2,00,000',
        benefits: [
          'Title Association',
          'Banners',
          'Online Ads Sharing',
          'Event Promotions',
          'Posters',
          'Video at Inauguration',
          'Mention during Inauguration',
          'Video / Intro during Events',
          'Conclave Podium',
          'LED Screen Display',
          'Conclave Dinner Invitation',
          'Panel Discussion / Speaker',
          'Special Recognition (Memento)',
          'Passes: 20',
        ],
      },
      {
        name: 'Academic Sponsor',
        price: '₹5,00,000',
        benefits: [
          'Title Association',
          'Banners',
          'Online Ads Sharing',
          'Event Promotions',
          'Posters',
          'Video at Inauguration',
          'Mention during Inauguration',
          'Video / Intro during Events',
          'Conclave Podium',
          'LED Screen Display',
          'Conclave Dinner Invitation',
          'Panel Discussion / Speaker',
          'Special Recognition (Memento)',
          'Passes: 30',
        ],
      },
    ],
  },
};

export const BRAND_AMPLIFICATION = {
  digital: [
    'Dedicated posts and reels on official social media channels',
    'Tagging in all event-related content for maximum visibility',
    'Promotion through social media broadcasts and email campaigns',
  ],
  onGround: [
    'Prominent booth space at the main conference venue',
    'Product launches, sampling, and interactive contests',
    'Live announcements and special mentions during key sessions and games',
  ],
  legacy: [
    'Branding on delegate kits, lanyards, event brochures, conference booklets',
    'Logo placement on banners, posters, backdrops, volunteer T-shirts',
  ],
  engagement: [
    'Opportunity to conduct workshops or host a Masterclass',
    'Sponsor specific activities such as the Startup Pitch or Treasure Hunt',
  ],
};

export const GALLERY_IMAGES = [
  { src: '/images/gallery/g1.webp', alt: 'Summit Highlights' },
  { src: '/images/gallery/g2.webp', alt: 'Keynote Session' },
  { src: '/images/gallery/g3.webp', alt: 'Panel Discussion' },
  { src: '/images/gallery/g4.webp', alt: 'Networking' },
  { src: '/images/gallery/g5.webp', alt: 'Cultural Event' },
  { src: '/images/gallery/g6.webp', alt: 'Awards' },
  { src: '/images/gallery/g7.webp', alt: 'Innovation Expo' },
  { src: '/images/gallery/g8.webp', alt: 'Workshops' },
  { src: '/images/gallery/g9.webp', alt: 'Delegates' },
  { src: '/images/gallery/g10.webp', alt: 'Campus Tour' },
  { src: '/images/gallery/g11.webp', alt: 'Guest Speakers' },
  { src: '/images/gallery/g12.webp', alt: 'Closing Ceremony' },
  { src: '/images/gallery/g13.webp', alt: 'Interactive Sessions' },
  { src: '/images/gallery/g14.webp', alt: 'Student Engagement' },
  { src: '/images/gallery/g15.webp', alt: 'Exhibition Stalls' },
  { src: '/images/gallery/g16.webp', alt: 'Team Celebration' },
];

export const VIDEO_UPDATES = [
  {
    id: '1',
    type: 'linkedin',
    url: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7427804347389902848?compact=1',
    title: 'LinkedIn Update 1',
  },
  {
    id: '2',
    type: 'linkedin',
    url: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7428137070902177792?compact=1',
    title: 'LinkedIn Update 2',
  },
];

export const EVENT_TICKER_ITEMS = [
  'Catalyst Insight EP 1',
  'DegreeLab',
  'Expert Talk',
  'Fireside Talk',
  'Founders Fireside',
  'REEN Conference',
  'Policy Workshop',
  'Catalyst Insight EP 2',
  'Catalyst Ep 3',
  'BMA Summit',
  'Deeksharambh',
  'IPHEX Delhi',
  'Transformation Seminar',
  'Green Leaders Circle',
];
