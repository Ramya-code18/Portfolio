export const profile = {
  name: 'Ramya K',
  brandTitle: 'RAMYA',
  initials: 'RK',
  headline: 'B.Tech CSBS Student | Aspiring Software Developer',
  subHeadline: 'Aspiring Data Scientist · AI/ML Enthusiast · Full-Stack Developer',
  roles: [
    'B.Tech CSBS Student',
    'Aspiring Software Developer',
    'AI / ML Enthusiast',
    'Full-Stack Builder',
  ],
  yearBadge: '3rd Year B.Tech · Computer Science & Business Systems',
  location: 'Rajapalayam, Tamil Nadu, India',
  phone: '+91 7418738393',
  workPreference: 'Remote & India Opportunities',
  availability:
    'Open to internships, collaborative projects, hackathons, and entry-level opportunities.',
  encouragingTagline:
    'Turning curiosity into practical, human-centered software and intelligent ML solutions.',
  bio: "I'm a Computer Science and Business Systems undergraduate passionate about building practical technology solutions using programming, artificial intelligence, and data science. I enjoy transforming ideas into functional applications, exploring machine learning, and developing projects that solve real-world problems. My approach combines continuous learning, problem-solving, and hands-on experimentation.",
  careerGoals:
    'Seeking software engineering, full-stack, and AI/ML internships where I can contribute clean code, collaborate with strong engineering teams, and build impactful real-world products.',
  email: 'ramyaselvikannan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ramya-k-890b64317/',
  github: 'https://github.com/Ramya-code18',
  instagram: '', // Optional: add your Instagram URL here anytime
  resumePath: '/Ramya_K_Resume.pdf',
  avatarPath: '/ramya-profile.jpg',
  dollPath: '/ramya-doll.jpg',
  dollGreetings: [
    "Hey there! I'm Ramya — pick a profile to explore my portfolio!",
    "Curious about Study Sphere or BugFlow? Click 'My Projects'!",
    "Want to see my skills & internships? Choose 'Developer' or 'My Journey'!",
  ],
};

export const viewerProfiles = [
  {
    id: 'about',
    label: 'About Me',
    subtitle: 'Story & CSBS Vision',
    targetId: 'about',
    gradient: 'from-[#E50914] to-[#831010]',
    usePhoto: true,
    iconName: 'User',
  },
  {
    id: 'developer',
    label: 'Developer',
    subtitle: 'Skills & Tech Stack',
    targetId: 'skills',
    gradient: 'from-zinc-800 to-[#B20710]',
    usePhoto: false,
    iconName: 'Code2',
  },
  {
    id: 'projects',
    label: 'My Projects',
    subtitle: 'Featured Originals',
    targetId: 'projects',
    gradient: 'from-[#B20710] to-zinc-900',
    usePhoto: false,
    iconName: 'Clapperboard',
  },
  {
    id: 'journey',
    label: 'My Journey',
    subtitle: 'Internships & Milestones',
    targetId: 'journey',
    gradient: 'from-red-900 to-neutral-900',
    usePhoto: false,
    iconName: 'Compass',
  },
];

export const roleLenses = [
  {
    id: 'fullstack',
    label: 'Software & Full-Stack',
    tagline: 'Crafting clean interfaces backed by reliable APIs & databases',
    description:
      'Experienced in building responsive React + Tailwind CSS interfaces paired with Node.js/Express or Python/FastAPI backends, PostgreSQL schemas, and JWT/RBAC security.',
    proofPoints: [
      'Study Sphere (React, Node.js, Express, PostgreSQL, JWT)',
      'BugFlow (FastAPI, SQLAlchemy, PostgreSQL, RBAC)',
      'Oasis Infobyte Web Dev Internship & Real Estate System',
    ],
  },
  {
    id: 'data-science',
    label: 'Data Scientist',
    tagline: 'Turning raw datasets into clear insights & predictive models',
    description:
      'Comfortable exploring, cleaning, and visualizing tabular datasets with Pandas, NumPy, and Matplotlib, then building and serializing Scikit-learn classification and prediction workflows.',
    proofPoints: [
      'ML Data Processing & Prediction Dashboard (Employee Leave, Zomato, COVID-19)',
      'Codefobe Python Technical Training (NumPy, Matplotlib)',
      'Infosys Springboard Internship 7.0 — Python Stack',
    ],
  },
  {
    id: 'ai-ml',
    label: 'AI / ML Builder',
    tagline: 'Applying intelligent models to real-world problems',
    description:
      'Passionate about combining NLP, classification algorithms, and sensor-driven concepts to solve practical challenges across software engineering, education, and agriculture.',
    proofPoints: [
      'HitaSoft AI/ML Internship (Madurai · Offline)',
      'BugFlow NLP & XGBoost severity/duplicate exploration',
      'EcoEar (AgriTech AI) & MilkSense (Multispectral AI Research)',
    ],
  },
];

export const highlights = [
  {
    label: 'Internships & Training',
    value: '4',
    detail: 'AI/ML, Python & Web Dev',
  },
  {
    label: 'Original Projects',
    value: '6',
    detail: 'Full-Stack, AI/ML & Research',
  },
  {
    label: 'Certifications',
    value: '5',
    detail: 'Security, Python & AI Tools',
  },
  {
    label: 'Academic Standing',
    value: '3rd Yr',
    detail: 'B.Tech CSBS · Ramco Institute',
  },
];

export const featuredProjects = [
  {
    id: 'study-sphere',
    title: 'Study Sphere',
    subtitle: 'AI-Powered Smart Learning Platform',
    category: 'Full-Stack & EdTech',
    episodeTag: 'ORIGINAL · FEATURED 01',
    status: 'Completed',
    statusTone: 'crimson',
    accent: 'from-red-600/25 via-rose-600/20 to-zinc-900/40',
    imagePath: '/projects/study-sphere.jpg',
    summary:
      'An AI-powered smart learning platform designed to help students organize learning materials, manage study schedules, track academic progress, and improve productivity.',
    techStack: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'JWT',
      'bcrypt',
      'Multer',
    ],
    contributions: [
      'Designed a centralized learning platform to unify academic resources and planning.',
      'Developed secure user authentication and account management using JWT and bcrypt.',
      'Planned and implemented study resources, notes, bookmarks, reminders, and progress tracking.',
      'Designed productivity features including study timers, daily streaks, and revision activities.',
      'Explored AI-powered flashcard functionality for active recall.',
    ],
    githubUrl: 'https://github.com/Ramya-code18',
    liveUrl: null,
  },
  {
    id: 'bugflow',
    title: 'BugFlow',
    subtitle: 'Intelligent Bug Tracking System',
    category: 'Backend, RBAC & Applied ML',
    episodeTag: 'ORIGINAL · FEATURED 02',
    status: 'In Active Development',
    statusTone: 'scarlet',
    accent: 'from-red-500/25 via-red-700/20 to-zinc-900/40',
    imagePath: '/projects/bugflow.jpg',
    summary:
      'A role-based issue tracking system that streamlines the software development lifecycle—from bug reporting and triage to assignment, testing, and resolution.',
    techStack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'JWT',
      'RBAC',
      'NLP',
      'XGBoost',
    ],
    contributions: [
      'Designed separate role-based permissions for administrators, managers, developers, and users.',
      'Implemented issue prioritization and severity classification mechanisms.',
      'Engineered the end-to-end lifecycle: Report → Triage → Assign → Develop → Test → Resolve → Close.',
      'Explored duplicate issue detection and ML-based severity prediction using NLP and XGBoost.',
      'Planned GitHub and CI/CD workflow integration for seamless developer collaboration.',
    ],
    githubUrl: 'https://github.com/Ramya-code18',
    liveUrl: null,
  },
  {
    id: 'ecoear',
    title: 'EcoEar',
    subtitle: 'AI Agricultural Insect Monitoring Concept',
    category: 'Hackathon & AgriTech AI',
    episodeTag: 'RESEARCH · FEATURED 03',
    status: 'Hackathon & Research',
    statusTone: 'rose',
    accent: 'from-rose-500/25 via-red-600/20 to-zinc-900/40',
    imagePath: '/projects/ecoear.jpg',
    summary:
      'An AI-based agricultural insect monitoring concept focused on supporting sustainable farming through intelligent early detection and environmental pattern awareness.',
    techStack: [
      'Artificial Intelligence',
      'Pattern Recognition',
      'AgriTech Concept',
      'Problem Solving',
    ],
    contributions: [
      'Conceptualized an AI-assisted monitoring workflow tailored to agricultural pest awareness.',
      'Explored how intelligent sensing can support timely, eco-conscious crop protection decisions.',
      'Presented and refined the concept through hackathon and academic innovation initiatives.',
    ],
    githubUrl: 'https://github.com/Ramya-code18',
    liveUrl: null,
  },
  {
    id: 'milksense',
    title: 'MilkSense',
    subtitle: 'AI & Multispectral Sensing Research',
    category: 'Applied AI Research',
    episodeTag: 'RESEARCH · FEATURED 04',
    status: 'Research Project',
    statusTone: 'crimson',
    accent: 'from-red-700/25 via-rose-500/20 to-zinc-900/40',
    imagePath: '/projects/milksense.jpg',
    summary:
      'An AI and multispectral sensing research project exploring how sensor signals and machine learning models can work together for intelligent quality analysis.',
    techStack: [
      'Artificial Intelligence',
      'Multispectral Sensing',
      'Data Analysis',
      'Applied Research',
    ],
    contributions: [
      'Investigated multispectral data patterns alongside machine learning analysis techniques.',
      'Explored structured research workflows for accurate, non-destructive quality assessment.',
      'Collaborated on framing practical engineering applications from academic sensing concepts.',
    ],
    githubUrl: 'https://github.com/Ramya-code18',
    liveUrl: null,
  },
];

export const additionalProjects = [
  {
    id: 'ml-dashboard',
    title: 'ML Data Processing & Prediction Dashboard',
    subtitle: 'Interactive Streamlit Machine Learning Workbench',
    category: 'Data Science & ML',
    episodeTag: 'SERIES · BUILD 05',
    status: 'Completed',
    statusTone: 'crimson',
    accent: 'from-red-600/20 to-zinc-900/40',
    imagePath: '/projects/ml-dashboard.jpg',
    summary:
      'A dark-themed Streamlit application for exploring datasets, preprocessing tabular data, visualizing trends, and building reusable machine learning prediction workflows.',
    techStack: [
      'Python',
      'Streamlit',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Scikit-learn',
      'Joblib',
      'SQLite',
    ],
    contributions: [
      'Explored and processed real-world employee leave, Zomato, and COVID-19 datasets.',
      'Implemented data cleaning, exploratory visualization, and supervised ML workflows.',
      'Used Joblib model serialization to persist and reuse trained models efficiently.',
      'Designed an intuitive dark-themed interactive dashboard for smooth experimentation.',
    ],
    githubUrl: 'https://github.com/Ramya-code18',
    liveUrl: null,
  },
  {
    id: 'real-estate-leads',
    title: 'Real Estate Lead Generation System',
    subtitle: 'Property Organization & Lead Management Platform',
    category: 'Full-Stack Web',
    episodeTag: 'SERIES · BUILD 06',
    status: 'Portfolio Project',
    statusTone: 'scarlet',
    accent: 'from-rose-600/20 to-zinc-900/40',
    imagePath: '/projects/real-estate.jpg',
    summary:
      'A full-stack real estate web system focused on organizing property listings cleanly and supporting structured client lead generation and management.',
    techStack: [
      'Full-Stack Web Development',
      'Frontend UI',
      'Backend Architecture',
      'Database Design',
    ],
    contributions: [
      'Structured property data presentation and inquiry capture flows for clarity and usability.',
      'Planned and developed as a deployable portfolio build suitable for live hosting and academic review.',
    ],
    githubUrl: 'https://github.com/Ramya-code18',
    liveUrl: null,
  },
];

export const education = {
  institution: 'Ramco Institute of Technology, Rajapalayam',
  degree: 'Bachelor of Technology (B.Tech)',
  department: 'Computer Science and Business Systems (CSBS)',
  status: 'Currently in 3rd Year',
  cgpa: '8.29/10',
  location: 'Rajapalayam, Tamil Nadu, India',
  focus: [
    'Programming & Software Engineering',
    'Data Science & Analytics',
    'Artificial Intelligence & Machine Learning',
    'Business-Aligned Technology Solutions',
  ],
};

export const internships = [
  {
    episode: 'EP 01',
    organization: 'HitaSoft',
    role: 'AI/ML Internship',
    mode: 'Offline · Madurai',
    highlight:
      'Applied artificial intelligence and machine learning concepts in an in-person industry training environment.',
    tag: 'AI / ML',
    milestoneType: 'Industry Experience',
  },
  {
    episode: 'EP 02',
    organization: 'Infosys Springboard',
    role: 'Internship 7.0 — Python Technology Stack',
    mode: 'Online · Selected',
    highlight:
      'Selected for the Python Technology Stack cohort, strengthening Python engineering and structured problem-solving.',
    tag: 'Python Stack',
    milestoneType: 'Selected Cohort',
  },
  {
    episode: 'EP 03',
    organization: 'Oasis Infobyte',
    role: 'Web Development Internship',
    mode: 'Online · July 2025 – Aug 2025',
    highlight:
      'Designed and developed responsive web pages and a personal portfolio using HTML, CSS, and JavaScript.',
    tag: 'Web Dev',
    milestoneType: 'Web Engineering',
  },
  {
    episode: 'EP 04',
    organization: 'Codefobe',
    role: 'Python Bootcamp / Internship',
    mode: 'Online',
    highlight:
      'Completed hands-on Python technical training covering NumPy, Matplotlib, and practical AI tool workflows.',
    tag: 'Python & Data',
    milestoneType: 'Technical Bootcamp',
  },
];

export const journeyMilestones = [
  {
    phase: 'Season 1 · Foundation',
    title: 'B.Tech in Computer Science & Business Systems',
    place: 'Ramco Institute of Technology',
    detail:
      'Built strong fundamentals in C, Java, Python, SQL, and business-aligned problem-solving.',
  },
  {
    phase: 'Season 2 · Web & Python',
    title: 'Web Development & Python Stack Training',
    place: 'Oasis Infobyte · Codefobe · Infosys Springboard 7.0',
    detail:
      'Transitioned from classroom coding to responsive web apps, NumPy/Matplotlib workflows, and full-stack projects like Study Sphere.',
  },
  {
    phase: 'Season 3 · AI/ML & Research',
    title: 'Applied Machine Learning & Hackathons',
    place: 'HitaSoft (Madurai) · EcoEar · MilkSense',
    detail:
      'Explored offline AI/ML training, Streamlit ML dashboards, FastAPI + NLP/XGBoost in BugFlow, and multispectral/AgriTech research.',
  },
  {
    phase: 'Season 4 · Next Chapter',
    title: 'Ready for Internships & Software Development Roles',
    place: 'Remote & India',
    detail:
      'Actively seeking impactful internships, collaborative builds, and hackathons to keep shipping and learning.',
  },
];

export const certifications = [
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Infosys Springboard',
    area: 'Security Fundamentals',
    kind: 'Certification',
  },
  {
    title: 'Cryptography',
    issuer: 'Infosys Springboard',
    area: 'Data Protection',
    kind: 'Certification',
  },
  {
    title: 'Network Fundamentals',
    issuer: 'Infosys Springboard',
    area: 'Networking',
    kind: 'Certification',
  },
  {
    title: 'Information Security',
    issuer: 'Infosys Springboard',
    area: 'Security Practices',
    kind: 'Certification',
  },
  {
    title: 'Python Technical Training (NumPy, Matplotlib & AI Tools)',
    issuer: 'Codefobe',
    area: 'Python & AI',
    kind: 'Workshop & Training',
  },
];

export const hackathonHighlights = [
  {
    name: 'EcoEar',
    description: 'AI-based agricultural insect monitoring concept.',
    badge: 'AgriTech AI',
  },
  {
    name: 'MilkSense',
    description: 'AI and multispectral sensing research project.',
    badge: 'Research',
  },
  {
    name: 'Study Sphere',
    description: 'Smart learning & e-learning productivity platform.',
    badge: 'EdTech',
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'Code2',
    accent: 'from-[#E50914] to-red-800',
    description: 'Core languages used across coursework, algorithms, APIs, and ML workflows.',
    indicatorLabel: 'Applied in Academic & Industry Projects',
    skills: ['Python', 'Java', 'C', 'C++', 'SQL', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    iconName: 'Layout',
    accent: 'from-red-500 to-rose-700',
    description: 'Crafting clean, responsive user interfaces and interactive web experiences.',
    indicatorLabel: 'Used in Study Sphere, Oasis Infobyte & Portfolio',
    skills: ['HTML', 'CSS', 'React.js', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    iconName: 'Server',
    accent: 'from-rose-600 to-red-900',
    description: 'Designing REST APIs, role-based access control, and authentication flows.',
    indicatorLabel: 'Applied in Study Sphere & BugFlow APIs',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'PHP', 'JWT & RBAC'],
  },
  {
    id: 'database',
    title: 'Database Management',
    iconName: 'Database',
    accent: 'from-red-700 to-zinc-700',
    description: 'Structuring relational schemas, queries, ORMs, and local data stores.',
    indicatorLabel: 'Applied in PostgreSQL & SQLite Builds',
    skills: ['PostgreSQL', 'SQLite', 'SQLAlchemy', 'SQL Queries'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    iconName: 'Wrench',
    accent: 'from-[#E50914] to-zinc-800',
    description: 'Data science libraries, ML frameworks, and interactive app tooling.',
    indicatorLabel: 'Used in ML Dashboard, BugFlow & Training',
    skills: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
      'Streamlit',
      'XGBoost',
      'Joblib',
      'NLP Fundamentals',
      'Multer',
      'VS Code',
      'Git & GitHub',
    ],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    iconName: 'Sparkles',
    accent: 'from-rose-500 to-zinc-700',
    description: 'Collaboration and mindset habits honed across internships and hackathons.',
    indicatorLabel: 'Practiced Across Teams & Hackathons',
    skills: [
      'Problem-solving',
      'Team collaboration',
      'Analytical thinking',
      'Continuous learning',
      'Project development',
    ],
  },
];

export const skillConnections = {
  Python: ['BugFlow (FastAPI)', 'ML Prediction Dashboard', 'Infosys Springboard 7.0', 'Codefobe Bootcamp'],
  SQL: ['Study Sphere (PostgreSQL)', 'BugFlow (SQLAlchemy)', 'ML Dashboard (SQLite)'],
  JavaScript: ['Study Sphere (React & Node.js)', 'Oasis Infobyte Web Dev', 'This Portfolio'],
  'React.js': ['Study Sphere Frontend', 'Netflix-Inspired Portfolio UI'],
  'Tailwind CSS': ['Study Sphere UI', 'Portfolio Design System'],
  'Node.js': ['Study Sphere Backend APIs'],
  'Express.js': ['Study Sphere REST Server & Auth'],
  FastAPI: ['BugFlow High-Performance API & RBAC'],
  'JWT & RBAC': ['Study Sphere Auth', 'BugFlow Multi-Role Workflows'],
  PostgreSQL: ['Study Sphere Persistence', 'BugFlow Issue Database'],
  SQLite: ['ML Dashboard Local Storage'],
  SQLAlchemy: ['BugFlow ORM & Models'],
  NumPy: ['ML Prediction Dashboard', 'Codefobe Python Training'],
  Pandas: ['ML Dashboard (Leave, Zomato & COVID-19 Datasets)'],
  Matplotlib: ['ML Dashboard Visualizations', 'Codefobe Python Training'],
  'Scikit-learn': ['ML Dashboard Prediction & Serialization'],
  Streamlit: ['ML Data Processing & Prediction Dashboard UI'],
  XGBoost: ['BugFlow Severity Prediction Exploration'],
  Joblib: ['ML Dashboard Model Serialization'],
  'NLP Fundamentals': ['BugFlow Duplicate Issue Detection'],
  Multer: ['Study Sphere File Uploads'],
  'Git & GitHub': ['Portfolio & Project Version Control'],
};
