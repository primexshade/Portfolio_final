// ─── Personal Data ───────────────────────────────────────────────────────────
export const PERSONAL_DATA = {
  name: 'Aryan Tiwari',
  title: 'Full-Stack Engineer & AI Researcher',
  email: 'aaryan.tiwari54@gmail.com',
  phone: '+91-8318574536',
  tagline: 'Building systems that ship.',
  tagline2: 'Explaining AI that matters.',
  summary: 'Final-year CS student at SRMIST Delhi-NCR building full-stack systems and AI-powered applications. Led development of Chitkaar — a complaint management platform deployed for an NGO with 50–100 active users on AWS with JWT/RBAC. Research focuses on Explainable IDS using CNN-LSTM with SHAP and LIME for zero-day attack detection. Campus Mantri at GeeksforGeeks and Chairperson of the GFG chapter — organized Code Wizards 2.0, a 24-hour national AI hackathon for 100+ developers. Open to SDE internship and full-time roles.',
  github: 'primexshade',
  leetcode: 'primexshade',
  resumePath: '/resume/Aryan_Tiwari.pdf',
  profileImage: '/images/profile.jpg',
  socialLinks: {
    github: 'https://github.com/primexshade',
    linkedin: 'https://www.linkedin.com/in/aryan-tiwari-dev',
    leetcode: 'https://leetcode.com/u/primexshade/',
  }
}

// ─── Skills ──────────────────────────────────────────────────────────────────
export const SKILLS = {
  languages: ['JavaScript', 'Python', 'Java', 'C++', 'SQL', 'HTML5', 'CSS3', 'Solidity'],
  frameworks: ['React.js', 'Node.js', 'Express.js', 'Tailwind', 'Bootstrap', 'Socket.io'],
  databases: ['MongoDB', 'SQL', 'Firebase'],
  tools: ['AWS', 'Docker', 'Git', 'JWT', 'Postman', 'Vite', 'Vercel'],
  ai: ['Python (ML)', 'CNN-LSTM', 'SHAP', 'LIME', 'Scikit-learn', 'Pandas']
}

// ─── Experience ───────────────────────────────────────────────────────────────
export const EXPERIENCE = [
  {
    title: 'Chairperson & Campus Mantri',
    company: 'GeeksforGeeks — SRMIST Delhi-NCR Chapter',
    period: 'Jul 2025 — Present',
    description: [
      'Lead GFG chapter as Chairperson — managing community of 200+ student developers, core team of 12, and institutional partnerships.',
      'Organized Code Wizards 2.0 — 24-hour national AI/GenAI hackathon (Apr 2026) with 100+ participants, full event ownership from logistics to keynote outreach.',
      'Spearheaded AeroChain — blockchain hackathon focused on Solidity smart contracts for aviation maintenance; authored problem sets, judge guide, and mentor handbook.',
    ]
  },
  {
    title: 'Creative Team Lead',
    company: 'Computer Society of India — SRMIST NCR',
    period: 'Jan 2025 — Apr 2025',
    description: [
      'Led creative team for CSI chapter — owned visual identity, design assets, and event branding for 4-month tenure.',
      'Produced all digital collateral across social media and print for chapter events.',
    ]
  }
]

// ─── Projects ────────────────────────────────────────────────────────────────
export const FEATURED_PROJECTS = [
  {
    title: 'Chitkaar',
    tech: 'MERN + AWS + JWT/RBAC',
    year: '2026',
    type: 'app',
    github: 'https://github.com/primexshade/chitkaar',
    description: [
      'Complaint management platform deployed for an NGO — actively used by 50–100 real users.',
      'Secure JWT authentication with role-based access control for citizens, NGO staff, and administrators.',
      'MongoDB schemas and REST APIs for complaint lifecycle, status transitions, and resolution workflows — backend on AWS.',
    ],
    tags: ['Node.js', 'Express', 'MongoDB', 'React.js', 'JWT', 'AWS', 'REST API']
  },
  {
    title: 'Explainable IDS — Zero-Day Detection',
    tech: 'CNN-LSTM + SHAP + LIME',
    year: '2025',
    type: 'research',
    github: 'private',
    description: [
      'Hybrid CNN-LSTM model for zero-day cyberattack detection — benchmarked on CICIDS2017 and UNSW-NB15 datasets.',
      'SHAP and LIME explainability layers make every model decision transparent and auditable.',
      'Final-year research project under Dr. M. Pushpalatha — targeting IEEE/Springer publication.',
    ],
    tags: ['Python', 'CNN-LSTM', 'SHAP', 'LIME', 'Scikit-learn', 'Pandas', 'Cybersecurity']
  },
  {
    title: 'Alumni Management System',
    tech: 'MERN + Three.js',
    year: '2025',
    type: 'app',
    github: 'https://github.com/primexshade/alumni-management',
    description: [
      'Full-stack platform with JWT auth, role-based access, and optimized MongoDB schema design.',
      'Three.js for interactive 3D visuals — alumni interaction flows and secure event posting.',
    ],
    tags: ['Node.js', 'Express', 'MongoDB', 'React.js', 'Three.js', 'JWT']
  },
  {
    title: 'Code Wizards 2.0',
    tech: 'Event — AI/GenAI Hackathon',
    year: '2026',
    type: 'leadership',
    github: null,
    description: [
      '24-hour national hackathon on AI and Generative AI — co-organized with ISTE, 100+ developers.',
      'Full ownership: logistics, discipline policy, sponsor outreach, keynote coordination, and participant experience.',
      'Partner event of GeeksforGeeks Campus Body SRMIST Delhi-NCR.',
    ],
    tags: ['Event Management', 'AI/GenAI', 'Leadership', 'GFG', 'ISTE', 'Hackathon']
  }
]

// ─── Leadership ───────────────────────────────────────────────────────────────
export const LEADERSHIP = [
  {
    role: 'Chairperson & Campus Mantri',
    org: 'GeeksforGeeks — SRMIST Delhi-NCR',
    period: 'Jul 2025 — Present',
    metric: '200+ students led',
    accent: 'purple'
  },
  {
    role: 'Code Wizards 2.0 Organizer',
    org: 'GFG × ISTE — National Hackathon',
    period: 'Apr 2026',
    metric: '100+ developers, 24 hours',
    accent: 'amber'
  },
  {
    role: 'AeroChain Lead Organizer',
    org: 'GeeksforGeeks — Blockchain Hackathon',
    period: '2025',
    metric: 'Full event ownership',
    accent: 'teal'
  },
  {
    role: 'Creative Team Lead',
    org: 'Computer Society of India — SRMIST NCR',
    period: 'Jan–Apr 2025',
    metric: '4-month tenure',
    accent: 'teal'
  }
]

// ─── Achievements ─────────────────────────────────────────────────────────────
export const ACHIEVEMENTS = [
  'Chairperson, GFG SRMIST Delhi-NCR Chapter — Jul 2025 to present',
  'Organized Code Wizards 2.0 — 24hr national AI hackathon, 100+ participants',
  'Organized AeroChain — Solidity blockchain hackathon for aviation maintenance',
  'Campus Mantri (Official GFG Representative) — appointed 2025–26 session',
  'Conducted technical workshops on AWS, Web Development, and AI/ML',
]

// ─── Education ────────────────────────────────────────────────────────────────
export const EDUCATION = {
  degree: 'B.Tech — Computer Science & Engineering',
  institution: 'SRM Institute of Science & Technology, NCR Campus (Ghaziabad)',
  period: '2023 — 2027',
  year: '3rd Year (Final Year)',
  creditScore: '89/89'
}

// ─── UI Colors ────────────────────────────────────────────────────────────────
export const COLORS = {
  dark: {
    background: '#0D1117',
    text: '#C9D1D9',
    accent: '#2F81F7',
    amber: '#EF9F27',
    teal: '#1D9E75',
    purple: '#7F77DD',
  },
  light: {
    background: '#F5F5F5',
    text: '#1A1A1A',
    accent: '#0078D4',
  },
}

// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/projects', label: 'Projects' },
  { path: '/#leadership', label: 'Leadership' },
  { path: '/stats', label: 'Stats' },
  { path: '/contact', label: 'Contact' },
]
