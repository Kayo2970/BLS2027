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
  theme: 'Resilient Entrepreneurship and Transformational Leadership, Towards Viksit Bharat 2047',
  tagline: 'Resilient Entrepreneurship, Transformational Leadership, Viksit Bharat 2047',
  subtitle:
    'Two days of policy dialogues, DeepTech & AI panels, founder playbooks, investor dealrooms, and student venture showcases at Ramaiah University of Applied Sciences, Bengaluru.',
  dates: 'Feb 25-26, 2027 | 2-Day Flagship Conclave',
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
    code: 'L1–L4',
    group: 'L' as const,
    name: 'Leadership & Policy',
    audience: 'Policymakers, Vice-Chancellors & Unicorn Founders',
    focus: 'Fireside chats and panels on national policy, entrepreneurial universities, scaling to billion-dollar ventures, and women-led development.',
  },
  {
    code: 'E1–E3',
    group: 'E' as const,
    name: 'Emerging Technologies',
    audience: 'DeepTech Builders, AI Researchers & MedTech Innovators',
    focus: 'Patient capital for Indian DeepTech, sovereign and agentic AI, and homegrown AI diagnostics and MedTech.',
  },
  {
    code: 'A1–A3',
    group: 'A' as const,
    name: 'Accelerator Masterclasses',
    audience: 'Student Founders & Early-Stage Entrepreneurs',
    focus: 'Hands-on workshops on IP awareness and harvesting, go-to-market Business Model Canvas, and funding fluency.',
  },
  {
    code: 'D1–D4',
    group: 'D' as const,
    name: 'Dealroom & Discovery',
    audience: 'Angels, VCs & Student Venture Teams',
    focus: 'Investor fireside insights, The Idea Gallery poster rounds and finals, and Elevate live investor pitches.',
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
          { name: 'Centre Leadership', href: '/about#centers-leadership' },
          { name: 'Alumni Student Council', href: '/about#alumni-student-council' },
          { name: 'Student Advisory Council', href: '/about#student-advisory-council' },
          { name: 'Core Committee', href: '/about#core-committee' },
          { name: 'Training Associates', href: '/about#training-associates' },
        ],
      },
    ],
  },
  {
    name: 'The Summit',
    href: '/summit',
    subLinks: [
      { name: 'Registration', href: '/register', icon: UserPlus },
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

export const SUMMIT_SCHEDULE = {
  day1: [
    { time: '9:00–10:00 AM', event: 'Registration and Networking', icon: Users },
    { time: '10:00–10:10 AM', event: 'Welcome Address', icon: Mic },
    { time: '10:10–10:25 AM', event: 'Summit Theme Introduction', icon: Target },
    { time: '10:25–10:45 AM', event: 'Inaugural Address', icon: Sparkles },
    { time: '10:45–11:15 AM', event: 'Chief Guest Address', icon: Mic },
    { time: '11:15–11:30 AM', event: 'Tea and Networking', icon: Coffee },
    {
      time: '11:30 AM–12:15 PM',
      trackCode: 'L1',
      trackGroup: 'L' as const,
      event: 'Policy to Possibility',
      subtitle: 'Where bold policy becomes national progress',
      format: 'Fireside chat with government leaders',
      icon: Compass,
    },
    {
      time: '12:15–1:00 PM',
      trackCode: 'L2',
      trackGroup: 'L' as const,
      event: 'Leadership Vision 2047: Transforming Entrepreneurial Universities',
      subtitle: 'Campuses that create job creators',
      format: 'Panel of Vice-Chancellors and senior professors',
      icon: GraduationCap,
    },
    { time: '1:00–2:00 PM', event: 'Networking Lunch', icon: Utensils },
    {
      time: '1:00–1:45 PM',
      hall: 'Display Area',
      parallelNote: 'Parallel over lunch',
      trackCode: 'D2',
      trackGroup: 'D' as const,
      event: 'The Idea Gallery: Round One',
      subtitle: 'Big ideas on a single sheet',
      format: 'Student business posters, judged over lunch',
      icon: Lightbulb,
    },
    {
      time: '2:00–2:40 PM',
      trackCode: 'E1',
      trackGroup: 'E' as const,
      event: 'DeepTech Bharat',
      subtitle: 'From Lab to Market: Patient Capital for Indian DeepTech',
      format: 'Panel on DeepTech',
      icon: Rocket,
    },
    {
      time: '2:40–3:20 PM',
      trackCode: 'E2',
      trackGroup: 'E' as const,
      event: 'Intelligent Bharat',
      subtitle: 'Sovereign and Agentic AI: Building India’s Own Intelligence',
      format: 'Panel on artificial intelligence',
      icon: Cpu,
    },
    { time: '3:20–3:35 PM', event: 'Tea Break', icon: Coffee },
    {
      time: '3:35–4:15 PM',
      trackCode: 'E3',
      trackGroup: 'E' as const,
      event: 'Healthier Bharat',
      subtitle: 'Innovate in India: AI Diagnostics and Homegrown MedTech',
      format: 'Panel on MedTech and HealthTech',
      icon: ShieldCheck,
    },
    {
      time: '4:15–5:00 PM',
      trackCode: 'A1',
      trackGroup: 'A' as const,
      event: 'Own Your Idea',
      subtitle: 'Protect it before you pitch it',
      format: 'Workshop on IP awareness and harvesting',
      icon: Scroll,
    },
    { time: '5:00–5:15 PM', event: 'Day One Reflections and Close', icon: Sparkles },
  ],
  day2: [
    { time: '9:00–9:30 AM', event: 'Registration and Networking', icon: Users },
    { time: '9:30–9:45 AM', event: 'Welcome and Recap of Day One', icon: Mic },
    {
      time: '9:45–10:30 AM',
      trackCode: 'L3',
      trackGroup: 'L' as const,
      event: 'The Unicorn Playbook',
      subtitle: 'From first customer to billion-dollar company',
      format: 'Fireside chat with unicorn founders',
      icon: Rocket,
    },
    {
      time: '10:30–11:15 AM',
      trackCode: 'A2',
      trackGroup: 'A' as const,
      event: 'Model to Market',
      subtitle: 'From a one-page model to the first paying customer',
      format: 'Masterclass on go-to-market and Business Model Canvas',
      icon: Target,
    },
    { time: '11:15–11:30 AM', event: 'Tea Break', icon: Coffee },
    {
      time: '11:30 AM–12:15 PM',
      trackCode: 'A3',
      trackGroup: 'A' as const,
      event: 'Funding Fluency',
      subtitle: 'Know your numbers, know your options',
      format: 'Masterclass on funding pathways and financial literacy',
      icon: TrendingUp,
    },
    {
      time: '12:15–1:00 PM',
      trackCode: 'D1',
      trackGroup: 'D' as const,
      event: 'Inside the Investor’s Mind',
      subtitle: 'What makes an investor say yes',
      format: 'Fireside chat with investors and venture capitalists',
      icon: Briefcase,
    },
    { time: '1:00–2:00 PM', event: 'Networking Lunch', icon: Utensils },
    {
      time: '1:00–1:45 PM',
      hall: 'Display Area',
      parallelNote: 'Parallel over lunch',
      trackCode: 'D2',
      trackGroup: 'D' as const,
      event: 'The Idea Gallery: Round Two',
      subtitle: 'Big ideas on a single sheet',
      format: 'Student business posters, judged over lunch',
      icon: Lightbulb,
    },
    {
      time: '1:45–2:00 PM',
      hall: 'Display Area',
      event: 'Jury names five finalist teams from both days',
      icon: Award,
    },
    {
      time: '2:00–2:50 PM',
      trackCode: 'L4',
      trackGroup: 'L' as const,
      event: 'Women-Led Development: From Beneficiaries to Builders',
      subtitle: 'Women founders shaping the economy of Viksit Bharat',
      format: 'Panel of women leaders and founders',
      icon: Users,
    },
    {
      time: '2:50–3:30 PM',
      trackCode: 'D4',
      trackGroup: 'D' as const,
      event: 'The Idea Gallery Finals',
      subtitle: 'The best student ideas take the main stage',
      format: 'Five shortlisted teams before a dedicated panel',
      icon: Sparkles,
    },
    {
      time: '2:00–3:30 PM',
      hall: 'Parallel Hall',
      parallelNote: 'Parallel session',
      trackCode: 'D3',
      trackGroup: 'D' as const,
      event: 'Elevate: The Live Pitch',
      subtitle: 'Ten minutes to win over an investor',
      format: 'Student entrepreneurs and young innovators pitch live',
      icon: TrendingUp,
    },
    { time: '3:30–3:45 PM', event: 'Tea Break', icon: Coffee },
    { time: '3:45–4:15 PM', event: 'Valedictory Address and Summit Recommendations', icon: Mic },
    {
      time: '4:15–4:30 PM',
      event: 'Awards and Cash Prizes',
      subtitle: 'Best student teams and Elevate winners',
      icon: Award,
    },
    { time: '4:30–4:45 PM', event: 'Vote of Thanks and National Anthem', icon: Globe },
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
  'Advance resilient entrepreneurship and transformational leadership toward Viksit Bharat 2047.',
  'Bridge policy, entrepreneurial universities, and industry ecosystems to create job creators.',
  'Accelerate DeepTech, sovereign and agentic AI, and homegrown MedTech innovation.',
  'Equip founders with IP protection, go-to-market execution, and funding fluency.',
  'Connect student innovators and emerging startups directly with venture investors.',
  'Champion women-led development and inclusive economic leadership across India.',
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
    role: 'Chief Advisor (LEADS Next Gen Centre) | Dean, Faculty of Management and Commerce - RUAS',
    message:
      'A platform for students, faculty, and industry leaders to tackle contemporary challenges and work towards Viksit Bharat 2047 through non-technical skill upliftment.',
    image: '/images/leadership/sharath-kumar.webp',
    linkedin: 'https://www.linkedin.com/in/dr-k-m-sharath-kumar-ph-d-80400714',
  },
  {
    name: 'Dr. Subhadeep Mukherjee',
    role: 'Advisor (LEADS Next Gen Centre) | CEO of Ramaiah Technology Business Incubator',
    message:
      'We unite industry leaders and young change-makers to discuss innovative solutions, emphasizing dialogue, collaborative execution, and ethical leadership.',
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
      name: 'Ms. Sujata Bijwe',
      image: '/images/committee/sujata-bijwe.webp',
      role: 'Head Industry Connect (LEADS Next Gen Centre)',
      designation: 'Adjunct Faculty of FMC, RUAS',
      linkedin: null,
    },
    {
      name: 'Dr. Ajay R',
      image: '/images/committee/ajay-r.webp',
      role: 'Finance Advisor & Auditor (LEADS Next Gen Centre)',
      designation: 'Sr. Assistant Professor & Program Head - BCom, FMC, RUAS',
      linkedin: 'https://www.linkedin.com/in/ajay-r-50b467270',
    },
    {
      name: 'Dr. Sahiba Sharma',
      image: '/images/committee/sahiba-sharma.webp',
      role: 'Head, Events (GG Campus)',
      designation: 'Sr. Assistant Professor, Faculty of Management and Commerce, RUAS',
      linkedin: null,
    },
    {
      name: 'Dr. Kiran Kumar B.M.',
      image: '/images/committee/kiran-kumar.webp',
      role: 'Head Events (RTC Campus)',
      designation: 'Associate Professor of FET, RUAS | Head - IIC, RUAS',
      linkedin: 'https://www.linkedin.com/in/dr-kiran-kumar-b-m-17539769',
    },
    {
      name: 'Dr. Tapas Kumar Sahoo',
      image: '/images/committee/tapas-kumar-sahoo.webp',
      role: 'Finance Officer',
      designation: 'Assistant Professor of Faculty of Management and Commerce, RUAS',
      linkedin: null,
    },
  ],
  alumni: [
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
  studentAdvisory: [
    {
      name: 'Mr. Kunal Bhadauria',
      image: '/images/committee/kunal-bhadauria.webp',
      role: 'Sr. Vice President',
      designation: 'Student Advisory Council, LEADS',
      linkedin: null,
    },
    {
      name: 'Mr. Kayomarz Pavri',
      image: '/images/committee/kayomarz-pavri.webp',
      role: 'Sr. Head, Design and Social Media',
      designation: 'Student Advisory Council, LEADS',
      linkedin: null,
    },
    {
      name: 'Mr. Rohit Kumar Raj',
      image: '/images/committee/rohit-kumar-raj.webp',
      role: 'Student Advisor',
      designation: 'Student Advisory Council, LEADS',
      linkedin: null,
    },
    {
      name: 'Ms. Niyati Chawra',
      image: '/images/committee/niyati-chawra.webp',
      role: 'Sr. Head, Leadership & Development',
      designation: 'Student Advisory Council, LEADS',
      linkedin: null,
    },
    {
      name: 'Mr. P Koushik Reddy',
      image: '/images/committee/p-koushik-reddy.webp',
      role: 'Student Advisor',
      designation: 'Student Advisory Council, LEADS',
      linkedin: null,
    },
  ],
  coreCommittee: [
    { name: 'Mr. Pranav Bansal', image: '/images/committee/pranav-bansal.webp', role: 'President', designation: 'Core Committee', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Siddharth Gupta', image: '/images/committee/siddharth-gupta.webp', role: 'Vice President', designation: 'Core Committee', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Aryan Yadav', image: '/images/committee/aryan-yadav.webp', role: 'Vice President', designation: 'Core Committee', campus: 'RTC' as const, linkedin: null },
    { name: 'Mr. Sudev Mitra', image: '/images/committee/sudev-mitra.webp', role: 'General Secretary', designation: 'Core Committee', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Aryman Sisodia', image: '/images/committee/aryman-sisodia.webp', role: 'General Secretary', designation: 'Core Committee', campus: 'RTC' as const, linkedin: null },
    { name: 'Mr. Jagannadh R Krishna', image: '/images/committee/jagannadh-r-krishna.webp', role: 'Chief Coordinator', designation: 'Core Committee', campus: 'GG' as const, linkedin: null },
    { name: 'Ms. Jyotsna Karn', image: '/images/committee/jyotsna-karn.webp', role: 'Chief Coordinator', designation: 'Core Committee', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. T Ashok Vyshnav Kumar Reddy', image: '/images/committee/t-ashok-vyshnav-kumar-reddy.webp', role: 'Chief Coordinator', designation: 'Core Committee', campus: 'RTC' as const, linkedin: null },
    { name: 'Ms. Fiona Karen Felix', image: '/images/committee/fiona-karen-felix.webp', role: 'Chief Coordinator', designation: 'Core Committee', campus: 'RTC' as const, linkedin: null },
    { name: 'Mr. Shreyas M', image: '/images/committee/shreyas-m.webp', role: 'Head - Design, Media and PR Division', designation: 'Core Committee', campus: 'GG' as const, linkedin: null },
    { name: 'Ms. Sudeshna Ghosh', image: '/images/committee/sudeshna-ghosh.webp', role: 'Head - Design, Media and PR Division', designation: 'Core Committee', campus: 'RTC' as const, linkedin: null },
    { name: 'Mr. Pruthvi Arya Singh', image: '/images/committee/pruthvi-arya-singh.webp', role: 'Head, Operations and Logistics Division', designation: 'Core Committee', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Abdul Samad Khatta', image: '/images/committee/abdul-samad-khatta.webp', role: 'Coordinator, Leadership Development Division', designation: 'Core Committee', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Aravind Manashetti', image: '/images/committee/arvind-manashetti.webp', role: 'Head - Finance and Sponsorship', designation: 'Core Committee', campus: 'GG' as const, linkedin: null },
  ],
  trainingAssociates: [
    { name: 'Ms. Aanya Rai', image: '/images/committee/aanya-rai.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'GG' as const, linkedin: null },
    { name: 'Ms. Aashi Singh', image: '/images/committee/aashi-singh.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
    { name: 'Mr. Aman Kumar Patel', image: '/images/committee/aman-kumar-patel.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Amran Akmal', image: '/images/committee/amran-akmal.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
    { name: 'Ms. Anju S', image: '/images/committee/anju-s.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'GG' as const, linkedin: null },
    { name: 'Ms. Archana S Nair', image: '/images/committee/archana-s-nair.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Ayush Jha', image: '/images/committee/ayush-jha.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
    { name: 'Mr. Eshan Pandita', image: '/images/committee/eshan-pandita.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
    { name: 'Ms. Gouri Madhav Aroli', image: '/images/committee/gouri-madhav-aroli.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
    { name: 'Ms. Kiranmayi Dabir', image: '/images/committee/kiranmayi-dabir.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Kothapalli Phalani', image: '/images/committee/kothapalli-phalani.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
    { name: 'Mr. Nishesh Vashisht', image: '/images/committee/nishesh-vashisht.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
    { name: 'Ms. Palak Adhikari', image: '/images/committee/palak-adhikari.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
    { name: 'Ms. Pragya Suman Sinha', image: '/images/committee/pragya-suman-sinha.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
    { name: 'Ms. Pranati Ravi', image: '/images/committee/pranati-ravi.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Shashank', image: '/images/committee/shashank.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'GG' as const, linkedin: null },
    { name: 'Ms. Shristi Bothra', image: '/images/committee/shristi-bothra.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'GG' as const, linkedin: null },
    { name: 'Ms. Tuhina M Prabhu', image: '/images/committee/tuhina-m-prabhu.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'GG' as const, linkedin: null },
    { name: 'Mr. Tushar Gaurav', image: '/images/committee/tushar-gaurav.webp', role: 'Student Trainee Associate', designation: 'LEADS Next Gen Centre', campus: 'RTC' as const, linkedin: null },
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
