// ────────────────────────────────────────────────────────────
// Single source of truth for portfolio content.
// Edit this file to update copy — no need to touch components.
// ────────────────────────────────────────────────────────────

export const person = {
  name: 'Samir Wankhede',
  firstName: 'Samir',
  lastName: 'Wankhede',
  role: 'Frontend & MERN Stack Developer',
  location: 'Pune, Maharashtra, India',
  locationShort: 'Pune, India',
  email: 'contactsamir@gmail.com',
  github: 'https://github.com/isamirwankhede',
  githubUsername: 'isamirwankhede',
  linkedin: 'https://linkedin.com/in/samirwankhede',
  tagline: 'Building interfaces that feel as good as they function.',
  brand: 'HUMAN × TECHNOLOGY',
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const stats = [
  { value: 9.03, suffix: '', label: 'CGPA', decimals: 2 },
  { value: 500, suffix: '+', label: 'Problems Solved', decimals: 0 },
  { value: 200, suffix: '+', label: 'Day Streak', decimals: 0 },
  { value: 45, suffix: '', label: 'Day Internship', decimals: 0 },
];

export const about = {
  eyebrow: '01 / About',
  heading: ['I Build', 'Digital', 'Experiences.'],
  paragraphs: [
    "I'm a frontend and MERN stack developer based in Pune, focused on building interfaces that are precise, fast, and considered — not just functional.",
    'My work sits at the intersection of engineering and interaction: React and Node on the inside, motion and detail on the outside. I care about how a product feels to use as much as how it performs.',
    "Currently completing my B.E. in Information Technology while building full-stack applications, solving algorithmic problems daily, and refining a design instinct through practice.",
  ],
};

export type TechNode = {
  id: string;
  label: string;
  group: 'frontend' | 'backend' | 'language' | 'core';
};

export const techNodes: TechNode[] = [
  { id: 'javascript', label: 'JavaScript', group: 'language' },
  { id: 'react', label: 'React', group: 'frontend' },
  { id: 'html5', label: 'HTML5', group: 'frontend' },
  { id: 'css3', label: 'CSS3', group: 'frontend' },
  { id: 'tailwind', label: 'TailwindCSS', group: 'frontend' },
  { id: 'nodejs', label: 'Node.js', group: 'backend' },
  { id: 'express', label: 'Express', group: 'backend' },
  { id: 'mongodb', label: 'MongoDB', group: 'backend' },
  { id: 'mysql', label: 'MySQL', group: 'backend' },
  { id: 'java', label: 'Java', group: 'language' },
  { id: 'cpp', label: 'C++', group: 'language' },
  { id: 'dsa', label: 'DSA', group: 'core' },
];

// Edges describe which nodes light up together, and optionally which
// project they connect through (used for the hover trace labels).
export const techEdges: { from: string; to: string; via?: string }[] = [
  { from: 'react', to: 'javascript' },
  { from: 'react', to: 'html5' },
  { from: 'react', to: 'css3' },
  { from: 'react', to: 'tailwind' },
  { from: 'react', to: 'nodejs', via: 'CareerLink' },
  { from: 'nodejs', to: 'express', via: 'CareerLink' },
  { from: 'express', to: 'mongodb', via: 'CareerLink' },
  { from: 'nodejs', to: 'mysql' },
  { from: 'javascript', to: 'dsa' },
  { from: 'dsa', to: 'cpp' },
  { from: 'dsa', to: 'java' },
  { from: 'css3', to: 'tailwind' },
  { from: 'html5', to: 'css3' },
];

export const projects = {
  shoppygram: {
    id: 'shoppygram',
    index: '01',
    name: 'ShoppyGram',
    kind: 'React E-Commerce Website',
    description:
      'A responsive shopping experience built around a real-time cart — quantity updates, item removal, and totals recalculate instantly without a page reload.',
    tech: ['React.js', 'JavaScript', 'CSS3'],
    features: [
      '10+ reusable components',
      'Dynamic shopping cart',
      'Real-time add / remove / quantity updates',
      'Fully responsive UI',
    ],
    // Drop a screenshot at /public/projects/shoppygram.jpg (or .png/.webp)
    // and set the filename here. Leave null to keep the generic mockup.
    // screenshot: null as string | null,
    screenshot: '/projects/shoppygram.png',
    links: {
      github: 'https://github.com/isamirwankhede/shoppygram',
    },
  },
  careerlink: {
    id: 'careerlink',
    index: '02',
    name: 'CareerLink',
    kind: 'Full-Stack MERN Job Portal',
    description:
      'A two-sided job platform connecting recruiters and job-seekers — role-based dashboards, authenticated applications, and applicant tracking, built on a REST API with JWT authorization.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'TailwindCSS', 'JWT'],
    features: [
      'Recruiter dashboard',
      'Job-seeker dashboard',
      'JWT authentication & role-based authorization',
      'Job posting & applicant tracking',
      'Profile management & saved jobs',
      'REST CRUD APIs',
      'Responsive UI',
    ],
    flow: ['Recruiter', 'Job Post', 'Application', 'Applicant', 'Tracking'],
    // Drop screenshots at /public/projects/careerlink-browser.jpg (main
    // browser mockup) and /public/projects/careerlink-recruiter.jpg /
    // careerlink-jobseeker.jpg (the two dashboard cards below the flow
    // diagram). Leave any of them null to keep the generic mockup for
    // just that spot.
    // screenshot: null as string | null,
    // dashboardScreenshots: {
    //   recruiter: null as string | null,
    //   jobseeker: null as string | null,
    // },
    screenshot: '/projects/careerlink-browser.png',
dashboardScreenshots: {
  recruiter: '/projects/careerlink-recruiter.png',
  jobseeker: '/projects/careerlink-jobseeker.png',
},
    links: {
      github: 'https://github.com/isamirwankhede/careerlink',
    },
  },
};

export const experience = [
  {
    company: 'Apex Planet',
    role: 'Frontend Development Intern',
    period: 'Jan 2026 – Feb 2026',
    duration: '45 Days',
    points: [
      'Built responsive web interfaces using HTML, CSS, and JavaScript',
      'Contributed to UI/UX implementation across client-facing pages',
      'Delivered assigned tasks independently within sprint timelines',
    ],
  },
];

export const education = {
  eyebrow: '06 / Education',
  degree: 'B.E. Information Technology',
  period: '2023 — 2027',
  cgpa: '9.03',
  prior: [
    { label: 'Class XII', value: '55.33%' },
    { label: 'Class X', value: '87%' },
  ],
};

export const achievements = [
  { label: '500+ Coding Problems Solved', meta: 'DSA · Practice' },
  { label: '200+ Day Coding Streak', meta: 'Consistency' },
  { label: 'LeetCode 100 Days Badge — 2026', meta: 'Certification' },
  { label: 'C++ Programming — IIT Bombay Spoken Tutorial', meta: 'Certification' },
  { label: 'Web Development — SoloLearn', meta: 'Certification' },
];

export const marqueeItems = [
  'Frontend Development',
  'MERN Stack',
  'Interactive Web',
  'Creative Technology',
  'Problem Solving',
];

