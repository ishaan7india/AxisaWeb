// Authentic, grounded content extracted from axisa.in snapshot & verified public records.
// No fabricated student names, marks, or invented legal fine print.

export const CONTACT = {
  brandName: 'Axisa Academy',
  legalName: 'Axisa Academy Private Limited',
  shortTagline: 'CBSE Coaching & IIT Foundation · Classes 6–10',
  phonePrimary: '+91 78088 88788',
  phonePrimaryHref: 'tel:+917808888788',
  phoneSecondary: '+91 99053 44655',
  phoneSecondaryHref: 'tel:+919905344655',
  whatsappNumber: '919973854942',
  whatsappDisplay: '+91 99738 54942',
  whatsappHref:
    "https://wa.me/919973854942?text=I'm%20interested.%20Please%20contact%20me.",
  email: 'mail@axisa.in',
  emailHref: 'mailto:mail@axisa.in',
  addressLine1: 'Ground Floor, E-17, Sector Market',
  addressLine2: 'Sector-5, Bokaro Steel City, Jharkhand 827006',
  fullAddress:
    'Ground Floor, E-17, Sector Market, Sector-5, Bokaro Steel City, Jharkhand 827006, India',
  hours: 'Monday – Saturday · 3:00 PM – 8:00 PM',
  coordinates: { lat: '23.6671522', lng: '86.169377' },
  mapsDirectionsHref:
    'https://www.google.com/maps/dir//Axisa+Academy+Pvt+Ltd,+Ground+Floor,+E-17,+Sector+Market,+Sector-+5,+Bokaro+Steel+City,+Sector+5,+Bokaro+Steel+City,+Jharkhand+827006,+India/@23.6671304,86.0869754,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x39f423d35d22f047:0x760cb869e1241ed5!2m2!1d86.169377!2d23.6671522',
  cabChargesHref: 'https://cabexa.in/cab-charges',
  sessionAnnouncement: 'New Academic Session Starting March 16, 2026',
  socials: [
    { name: 'YouTube', href: 'https://www.youtube.com/@AxisaAcademy', handle: '@AxisaAcademy' },
    { name: 'Instagram', href: 'https://www.instagram.com/axisa.academy', handle: '@axisa.academy' },
    { name: 'Facebook', href: 'https://www.facebook.com/axisa.in', handle: 'axisa.in' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/axisa/', handle: 'company/axisa' },
    { name: 'X', href: 'https://x.com/AxisaAcademy', handle: '@AxisaAcademy' },
  ],
} as const;

export const KEY_STATS = [
  { value: 4.9, decimals: 1, suffix: '★', label: 'Google Rating', detail: '218 verified reviews' },
  { value: 1000, decimals: 0, suffix: '+', label: 'Bokaro Families', detail: 'Generations of trust' },
  { value: 95, decimals: 0, suffix: '%+', label: 'Consistent Results', detail: 'Sustained excellence' },
  { value: 30, decimals: 0, suffix: '+', label: 'Years Teaching Legacy', detail: 'Rooted since 1995' },
] as const;

export const RESULTS_HIGHLIGHTS = [
  {
    value: 300,
    suffix: '+',
    label: 'Students scored 90%+ in Class 10 CBSE Boards',
  },
  {
    value: 30,
    suffix: '+',
    label: 'Perfect 100 / 100 scores in Maths & Science',
  },
  {
    value: 30,
    suffix: '',
    label: 'Years of disciplined academic mentorship',
  },
] as const;

export interface Stage3P {
  id: 'perceive' | 'practice' | 'perform';
  number: string;
  title: string;
  verb: string;
  tagline: string;
  accent: string;
  summary: string;
  howItWorks: string[];
  outcome: string;
  cadence: string;
}

export const THREE_P_STAGES: Stage3P[] = [
  {
    id: 'perceive',
    number: '01',
    title: 'PERCEIVE',
    verb: 'Observe. Question. Understand.',
    tagline: 'Replace memorisation with genuine mental models.',
    accent: '#5dacef',
    summary:
      'Every chapter begins by building clear intuition. Concepts are unpacked step-by-step with visual reasoning, everyday phenomena, and open questioning so students grasp the "why" before the formula.',
    howItWorks: [
      'Small-batch classroom explanation aligned to CBSE + Foundation depth',
      'First-principles breakdown of Maths theorems and Science laws',
      'Open doubt resolution encouraged during and after every lecture',
      'Structured chapter notes for effortless school-exam revision',
    ],
    outcome: 'Clarity that holds up even when a question is phrased in a brand-new way.',
    cadence: 'Every classroom lecture',
  },
  {
    id: 'practice',
    number: '02',
    title: 'PRACTICE',
    verb: 'Apply. Refine. Build discipline.',
    tagline: 'Consistency turns fragile understanding into instinct.',
    accent: '#ffa600',
    summary:
      'Knowledge fades without structured application. Through daily graded homework, topic worksheets, and Axisa’s unique doorstep homework collection system, students build steady study habits without last-minute panic.',
    howItWorks: [
      'Daily homework assignments calibrated from foundational to analytical',
      'Doorstep homework collection ensures regular practice & timely evaluation',
      'Line-by-line checking to catch conceptual slips early',
      'Targeted worksheets integrating CBSE board framing & IIT Foundation thinking',
    ],
    outcome: 'Calm, automatic accuracy and steady homework discipline throughout the year.',
    cadence: 'Daily worksheets & review',
  },
  {
    id: 'perform',
    number: '03',
    title: 'PERFORM',
    verb: 'Test. Analyse. Excel.',
    tagline: 'Walk into the examination hall knowing exactly how you perform.',
    accent: '#a2d01a',
    summary:
      'Weekly chapter tests and board-pattern mock examinations train students in time management, presentation, and composure. Detailed performance tracking and parent connect close the loop on every weak area.',
    howItWorks: [
      'Weekly chapter tests and cumulative progress checkpoints',
      'Full CBSE board-pattern mock tests with marking-scheme analysis',
      'Individual error review and focused re-practice loops',
      'Regular parent updates with transparent performance tracking',
    ],
    outcome: 'Measurable exam confidence and consistent high scores in Boards and beyond.',
    cadence: 'Weekly tests & mock series',
  },
];

export const PILLARS = [
  {
    index: '01',
    title: '3P Learning System',
    description:
      'Perceive, Practice, and Perform — a structured cycle that ensures deep concept clarity, steady habits, and exam readiness.',
    tag: 'Methodology',
  },
  {
    index: '02',
    title: 'Small Batch Teaching',
    description:
      'Limited students per batch so every learner receives personal attention, voice in the room, and thorough doubt clearing.',
    tag: 'Attention',
  },
  {
    index: '03',
    title: 'Doorstep Homework Collection',
    description:
      'Our distinctive system for collecting and evaluating daily homework, building consistency and accountability at home.',
    tag: 'Discipline',
  },
  {
    index: '04',
    title: 'CBSE + IIT Foundation',
    description:
      'A CBSE-aligned curriculum thoughtfully elevated with Foundation problem-solving for competitive readiness alongside boards.',
    tag: 'Curriculum',
  },
  {
    index: '05',
    title: 'Regular Assessments',
    description:
      'Weekly chapter tests, board-pattern mocks, and detailed performance analysis to track measurable improvement over time.',
    tag: 'Evaluation',
  },
  {
    index: '06',
    title: 'Parent Connect',
    description:
      'Transparent, regular feedback linking home and classroom so parents stay informed on strengths and focus areas.',
    tag: 'Partnership',
  },
] as const;

export interface ProgramItem {
  id: string;
  grade: string;
  shortGrade: string;
  badge: string;
  subjects: string[];
  summary: string;
  focusPoints: string[];
  fees: {
    oneTime: string;
    installment: string;
    monthly: string;
  };
  highlight?: boolean;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'class-6',
    grade: 'Class 6',
    shortGrade: '06',
    badge: 'Foundation Launch',
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
    summary:
      'Building strong study habits and joyful curiosity across core CBSE subjects with concept-first classroom teaching.',
    focusPoints: [
      'Transition smoothly into middle-school analytical thinking',
      'Core arithmetic, geometry intuition & scientific observation',
      'Regular worksheets and foundational weekly evaluations',
      'Structured study discipline with parent progress feedback',
    ],
    fees: {
      oneTime: '₹51,000',
      installment: '3 × ₹18,000',
      monthly: '₹5,500 / mo',
    },
  },
  {
    id: 'class-7',
    grade: 'Class 7',
    shortGrade: '07',
    badge: 'Concept Builder',
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
    summary:
      'Deepening core understanding across Maths, Science, Social Studies, and English aligned cleanly with the CBSE curriculum.',
    focusPoints: [
      'Algebraic reasoning & structured scientific explanations',
      'Consistent homework cycle with timely evaluation',
      'Weekly tests tracking accuracy and conceptual retention',
      'Balanced support across all four core school subjects',
    ],
    fees: {
      oneTime: '₹55,000',
      installment: '3 × ₹20,000',
      monthly: '₹6,250 / mo',
    },
  },
  {
    id: 'class-8',
    grade: 'Class 8',
    shortGrade: '08',
    badge: 'Bridge to Competitive',
    subjects: ['Mathematics', 'Science'],
    summary:
      'Strengthening core Maths & Science foundations while preparing students to think logically and tackle higher-order problems.',
    focusPoints: [
      'Intensive Maths & Science conceptual mastery',
      'Early exposure to IIT Foundation analytical problem-solving',
      'Doorstep homework review & doubt-clearing sessions',
      'Preparation bridge toward Class 9 & Olympiad-level thinking',
    ],
    fees: {
      oneTime: '₹63,000',
      installment: '3 × ₹22,000',
      monthly: '₹7,000 / mo',
    },
  },
  {
    id: 'class-9',
    grade: 'Class 9',
    shortGrade: '09',
    badge: 'Deep Conceptual Core',
    subjects: ['Mathematics', 'Science'],
    summary:
      'Rigorous conceptual preparation in Maths & Science with structured weekly testing, lab intuition, and performance analysis.',
    focusPoints: [
      'Physics, Chemistry, Biology & Maths taught from first principles',
      'IIT Foundation alignment supporting long-term competitive goals',
      'Regular chapter tests with individual mistake diagnostics',
      'Structured note-making & school examination readiness',
    ],
    fees: {
      oneTime: '₹66,000',
      installment: '3 × ₹24,000',
      monthly: '₹7,500 / mo',
    },
  },
  {
    id: 'class-10',
    grade: 'Class 10',
    shortGrade: '10',
    badge: 'Board + Foundation',
    subjects: ['Mathematics', 'Science'],
    summary:
      'Intensive CBSE board preparation featuring structured revisions, board-pattern test series, and IIT Foundation integration.',
    focusPoints: [
      'Complete syllabus mastery with past-year CBSE question drills',
      'Full board-pattern mock tests & marking-scheme analysis',
      'Foundation extensions bridging smoothly to Class 11–12',
      'Dedicated doubt resolution and exam temperament mentoring',
    ],
    fees: {
      oneTime: '₹72,000',
      installment: '3 × ₹25,000',
      monthly: '₹8,000 / mo',
    },
    highlight: true,
  },
];

export const CRUX_CRASH_COURSE = {
  title: 'CRUX — Class 10 Crash Course',
  subtitle: 'Focused CBSE Board revision in Mathematics & Science',
  modes: ['Offline at Bokaro Campus', 'Online from Anywhere'],
  features: [
    'Comprehensive chapter-wise conceptual review across Maths & Science',
    'Discussion and framing of previous years’ CBSE Board questions',
    'Board-pattern full-syllabus mock tests for both subjects',
    'Dedicated marking-scheme analysis session after every mock test',
  ],
};

export const ACHIEVERS_YEARS = ['2024', '2023', '2022', '2021', '2020', '2019', '2018'] as const;

export const FOUNDER = {
  name: 'Akash',
  role: 'Founder & Managing Director · Academic Director',
  bio: 'Guiding CBSE and IIT Foundation programs for Classes 6–10 in Bokaro through a structured, concept-based approach. Known among students and parents for breaking complex ideas into clear mental models, encouraging honest questions, and building disciplined habits that last beyond a single exam.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akash-axisa' },
    { label: 'X', href: 'https://x.com/Akash_2824' },
    { label: 'Instagram', href: 'https://www.instagram.com/akash_2824' },
  ],
};

export const REVIEW_THEMES = [
  {
    id: 'clarity',
    topic: 'Concept Clarity',
    quote:
      'Consistent praise across Bokaro parent and student reviews highlights how core ideas in Maths and Science are explained patiently from the basics rather than rushed through rote notes.',
    attribution: 'Verified Review Theme · Google & Justdial (4.9★ / 218 ratings)',
  },
  {
    id: 'mentorship',
    topic: 'Approachable Mentorship',
    quote:
      'Families regularly note the calm, approachable, and attentive environment where students feel comfortable asking doubts and receive direct guidance throughout the academic year.',
    attribution: 'Verified Review Theme · Parent & Student Feedback',
  },
  {
    id: 'discipline',
    topic: 'Testing & Discipline',
    quote:
      'Weekly chapter evaluations, mock tests, structured daily assignments, and transparent progress updates help students stay steadily prepared long before school exams arrive.',
    attribution: 'Verified Review Theme · Trustpilot & Local Directories',
  },
] as const;

export const FAQ_ITEMS = [
  {
    category: 'Admissions',
    q: 'Which classes and subjects does Axisa Academy offer?',
    a: 'Axisa Academy offers CBSE coaching and IIT Foundation programs for Classes 6 to 10 in Bokaro. Classes 6 & 7 cover Mathematics, Science, English, and Social Studies. Classes 8, 9, and 10 focus deeply on Mathematics and Science with Foundation integration.',
  },
  {
    category: 'Methodology',
    q: 'What is the 3P Learning System?',
    a: '3P stands for Perceive, Practice, and Perform. Students first understand core concepts deeply (Perceive), reinforce them through daily graded assignments and doorstep homework evaluation (Practice), and build exam composure through weekly tests and board-pattern mocks (Perform).',
  },
  {
    category: 'Discipline',
    q: 'How does Doorstep Homework Collection work?',
    a: 'To build genuine daily study consistency without letting backlogs pile up, Axisa Academy runs a dedicated homework collection and evaluation process so student work is checked regularly and feedback returns swiftly to both learner and parent.',
  },
  {
    category: 'Batches',
    q: 'How big are the batches?',
    a: 'We maintain limited batch sizes intentionally. Smaller groups ensure every student gets personal attention, direct doubt clearing, and meaningful faculty monitoring throughout the session.',
  },
  {
    category: 'Fees',
    q: 'Is there a separate admission fee? What payment plans are available?',
    a: 'No separate admission fee is charged. Parents can choose from three transparent options: a One-Time full-session fee, a 3-Installment plan, or a Monthly payment plan. Full session fees range from ₹51,000 (Class 6) to ₹72,000 (Class 10).',
  },
  {
    category: 'Crash Course',
    q: 'Do you offer a crash course or online option for Class 10 Boards?',
    a: 'Yes. CRUX is our focused Class 10 CBSE crash course in Maths & Science, featuring chapter-wise review, previous board questions, mock tests, and marking-scheme analysis — offered both offline at our Bokaro campus and online from anywhere.',
  },
  {
    category: 'Transport',
    q: 'Is pick-and-drop transport available?',
    a: 'Pick-and-drop cab facility information and route charges are maintained at our partner portal cabexa.in/cab-charges, linked directly in the Admissions menu and footer.',
  },
  {
    category: 'Session',
    q: 'When does the new academic session begin and what are campus hours?',
    a: 'The new academic session starts March 16, 2026. Our Sector-5, Bokaro Steel City campus operates Monday to Saturday, 3:00 PM to 8:00 PM. Seats per batch are limited.',
  },
] as const;

export interface ResourceNote {
  grade: 'Class 10' | 'Class 9' | 'Class 8';
  subject: 'Science' | 'Maths';
  chapter: string;
  title: string;
  path: string;
}

// Preserved authentic resource index links from axisa.in footer sitemap
export const RESOURCE_NOTES: ResourceNote[] = [
  { grade: 'Class 10', subject: 'Science', chapter: 'Board Guide', title: 'How to Score 100 in Science (CBSE Class 10)', path: '/how-to-score-100-marks-in-science-cbse-class-10-board-exam-aisse' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Sample Paper', title: 'CBSE Sample Paper 2025–26 (Science)', path: '/cbse-sample-paper-class-10-science-2025-26' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Sample Paper', title: 'CBSE Sample Paper 2024–25 (Science)', path: '/cbse-sample-paper-science-2024-25' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 1 · Chemical Reactions', title: 'Lecture 1 — Chemical Reactions & Equations', path: '/10-sc-ch-1-lecture-1-chemical-reaction-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 1 · Chemical Reactions', title: 'Lecture 2 — Types of Chemical Reactions', path: '/10-sc-ch-1-lecture-2-types-of-reaction-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 1 · Chemical Reactions', title: 'Lecture 3 — Redox Reactions', path: '/10-sc-ch-1-lecture-3-redox-reaction-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 3 · Metals & Non-metals', title: 'Lecture 1 — Properties of Metals & Non-metals', path: '/class-10-science-chapter-3-lecture-1-metals-non-metals-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 3 · Metals & Non-metals', title: 'Lecture 2 — Reactivity Series', path: '/class-10-science-chapter-3-lecture-2-reactivity-series-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 3 · Metals & Non-metals', title: 'Lecture 3 — Metallurgy & Lecture 4 — Corrosion', path: '/class-10-science-chapter-3-lecture-3-metallurgy-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 4 · Carbon Compounds', title: 'Lectures 1–7 — Catenation, IUPAC, Isomers, Detergents', path: '/class-10-science-chapter-4-lecture-1-catenation-by-carbon-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 5 · Life Processes', title: 'Lectures 1–6 — Photosynthesis to Excretion', path: '/10-sc-ch-5-lecture-1-photosynthesis-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 6 · Control & Coordination', title: 'Lecture 1 — Nervous System', path: '/10-sc-ch-6-lecture-1-nervous-system-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 7 · Reproduction', title: 'Lectures 1–3 — Asexual, Plants & Human Reproduction', path: '/class-10-science-chapter-7-lecture-1-asexual-reproduction-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 8 · Heredity', title: 'Lecture 1 — Mendel’s Laws of Inheritance', path: '/class-10-science-chapter-8-lecture-1-heredity-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 9 · Light', title: 'Lectures 1–9 — Mirrors, Refraction, Lens, Human Eye & Scattering', path: '/10-sc-ch-9-lecture-1-plane-mirror-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 11 · Electricity', title: 'Lectures 1–4 — Current, Ohm’s Law, Resistors & Heating Effect', path: '/class-10-science-chapter-11-lecture-1-electricity-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 12 · Magnetism', title: 'Lectures 1–3 — Electromagnets, Motor & Wiring', path: '/class-10-science-chapter-12-lecture-1-electromagnets-notes' },
  { grade: 'Class 10', subject: 'Science', chapter: 'Ch 13 · Environment', title: 'Ecosystem & Food Chain Notes', path: '/class-10-science-chapter-13-lecture-1-ecosystem-notes' },
  { grade: 'Class 10', subject: 'Maths', chapter: 'Sample Paper', title: 'CBSE Sample Paper 2025–26 (Maths Standard)', path: '/cbse-sample-paper-class-10-maths-standard-2025-26' },
  { grade: 'Class 10', subject: 'Maths', chapter: 'Sample Paper', title: 'CBSE Sample Paper 2024–25 (Maths Standard)', path: '/cbse-sample-paper-class-10-maths-standard-2024-25' },
  { grade: 'Class 10', subject: 'Maths', chapter: 'Ch 14 · Statistics', title: 'Assignment 32 — Mean by Direct Method', path: '/class-10-maths-chapter-14-statistics-assignment-32' },
  { grade: 'Class 10', subject: 'Maths', chapter: 'Ch 14 · Statistics', title: 'Assignment 33 — Step Deviation Method', path: '/class-10-maths-chapter-14-statistics-assignment-33' },
  { grade: 'Class 10', subject: 'Maths', chapter: 'Ch 14 · Statistics', title: 'Assignment 34 — Median & Mode', path: '/class-10-maths-chapter-14-statistics-assignment-34' },
  { grade: 'Class 10', subject: 'Maths', chapter: 'Ch 14 · Statistics', title: 'Assignment 35 — Miscellaneous Problems', path: '/class-10-maths-chapter-14-statistics-assignment-35' },
  { grade: 'Class 9', subject: 'Science', chapter: 'Ch 9 · Gravitation', title: 'Lecture 1 — Gravity & Universal Law', path: '/9-sc-ch-9-lec-1-gravity-notes' },
  { grade: 'Class 9', subject: 'Science', chapter: 'Ch 10 · Work & Energy', title: 'Lectures 1–3 — Work, Energy & Power', path: '/class-9-science-ch-10-lecture-1-work-notes' },
  { grade: 'Class 9', subject: 'Science', chapter: 'Ch 11 · Sound', title: 'Lectures 1–6 — Waves, Ultrasound & Human Ear', path: '/class-9-science-chapter-11-lecture-1-waves-notes' },
  { grade: 'Class 9', subject: 'Science', chapter: 'Ch 12 · Food Resources', title: 'Lectures 1–9 — Crops, Irrigation & Animal Husbandry', path: '/class-9-science-chapter-12-lecture-1-crops-notes' },
  { grade: 'Class 8', subject: 'Science', chapter: 'Ch 1–4 · Chemistry & Bio', title: 'Crop Production, Microorganisms, Coal & Combustion Notes', path: '/8-sc-ch-1-lec-1-crop-notes' },
  { grade: 'Class 8', subject: 'Science', chapter: 'Ch 5–7 · Life Sciences', title: 'Conservation, Reproduction & Adolescence Notes', path: '/8-sc-ch-5-lec-1-biosphere-notes' },
  { grade: 'Class 8', subject: 'Science', chapter: 'Ch 8–10 · Physics', title: 'Force & Pressure, Friction & Sound Notes', path: '/class-8-science-chapter-8-lecture-1-force-notes' },
  { grade: 'Class 8', subject: 'Science', chapter: 'Ch 11–13 · Electricity & Light', title: 'Current, Natural Phenomena, Reflection & Human Eye', path: '/class-8-science-chapter-13-lecture-1-reflection-notes' },
];
