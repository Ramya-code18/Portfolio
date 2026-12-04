export const profile = {
  name: 'Ramya K',
  initials: 'RK',
  headline: 'Aspiring Data Scientist | AI/ML Enthusiast | Full-Stack Developer',
  roles: [
    'Aspiring Data Scientist',
    'AI/ML Enthusiast',
    'Full-Stack Developer',
    'CSBS Undergraduate',
  ],
  yearBadge: '3rd Year B.Tech · Computer Science & Business Systems',
  location: 'Tamil Nadu, India',
  workPreference: 'Remote & India Opportunities',
  availability:
    'Open to internships, collaborative projects, hackathons, and entry-level opportunities.',
  encouragingTagline:
    'Turning curiosity into practical, human-centered software and intelligent ML solutions.',
  bio: "I'm a Computer Science and Business Systems undergraduate passionate about building practical technology solutions using programming, artificial intelligence, and data science. I enjoy transforming ideas into functional applications, exploring machine learning, and developing projects that solve real-world problems. My approach combines continuous learning, problem-solving, and hands-on experimentation.",
  email: 'ramyaselvikannan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ramya-k-890b64317/',
  github: 'https://github.com/Ramya-code18',
  resumePath: '/Ramya_K_Resume.pdf',
  avatarPath: '/ramya-profile.jpg',
};

export const roleLenses = [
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
  {
    id: 'fullstack',
    label: 'Full-Stack Developer',
    tagline: 'Crafting clean interfaces backed by reliable APIs & databases',
    description:
      'Experienced in building responsive React + Tailwind CSS interfaces paired with Node.js/Express or Python/FastAPI backends, PostgreSQL schemas, and JWT/RBAC security.',
    proofPoints: [
      'Study Sphere (React, Node.js, Express, PostgreSQL, JWT)',
      'BugFlow (FastAPI, SQLAlchemy, PostgreSQL, RBAC)',
      'Oasis Infobyte Web Dev Internship & Real Estate System',
    ],
  },
];

export const highlights = [
  {
    label: 'Technical Internships & Training',
    value: '4',
    detail: 'AI/ML, Python & Web Dev',
  },
  {
    label: 'Featured & Applied Projects',
    value: '6',
    detail: 'Full-Stack, AI/ML & Research',
  },
  {
    label: 'Verified Certifications',
    value: '5',
    detail: 'Cybersecurity, Python & AI Tools',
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
    status: 'Completed',
    statusTone: 'crimson',
    accent: 'from-red-600/25 via-rose-600/20 to-zinc-900/40',
    visualType: 'study-sphere',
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
    status: 'In Active Development',
    statusTone: 'scarlet',
    accent: 'from-red-500/25 via-red-700/20 to-zinc-900/40',
    visualType: 'bugflow',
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
    status: 'Hackathon & Research',
    statusTone: 'rose',
    accent: 'from-rose-500/25 via-red-600/20 to-zinc-900/40',
    visualType: 'ecoear',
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
    status: 'Research Project',
    statusTone: 'crimson',
    accent: 'from-red-700/25 via-rose-500/20 to-zinc-900/40',
    visualType: 'milksense',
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
    status: 'Completed',
    statusTone: 'crimson',
    accent: 'from-red-600/20 to-zinc-900/40',
    visualType: 'ml-dashboard',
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
    status: 'Portfolio Project',
    statusTone: 'scarlet',
    accent: 'from-rose-600/20 to-zinc-900/40',
    visualType: 'real-estate',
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
  institution: 'Ramco Institute of Technology',
  degree: 'Bachelor of Technology (B.Tech)',
  department: 'Computer Science and Business Systems (CSBS)',
  status: 'Currently in 3rd Year',
  location: 'Tamil Nadu, India',
  focus: [
    'Programming & Software Engineering',
    'Data Science & Analytics',
    'Artificial Intelligence & Machine Learning',
    'Business-Aligned Technology Solutions',
  ],
};

export const internships = [
  {
    organization: 'HitaSoft',
    role: 'AI/ML Internship',
    mode: 'Offline · Madurai',
    highlight:
      'Applied artificial intelligence and machine learning concepts in an in-person industry training environment.',
    tag: 'AI / ML',
  },
  {
    organization: 'Infosys Springboard',
    role: 'Internship 7.0 — Python Technology Stack',
    mode: 'Online · Selected',
    highlight:
      'Selected for the Python Technology Stack cohort, strengthening Python engineering and structured problem-solving.',
    tag: 'Python Stack',
  },
  {
    organization: 'Oasis Infobyte',
    role: 'Web Development Internship',
    mode: 'Online',
    highlight:
      'Built responsive web interfaces and strengthened foundational frontend and full-stack development skills.',
    tag: 'Web Dev',
  },
  {
    organization: 'Codefobe',
    role: 'Python Bootcamp / Internship',
    mode: 'Online',
    highlight:
      'Completed hands-on Python technical training covering NumPy, Matplotlib, and practical AI tool workflows.',
    tag: 'Python & Data',
  },
];

export const certifications = [
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Infosys Springboard',
    area: 'Security Fundamentals',
  },
  {
    title: 'Cryptography',
    issuer: 'Infosys Springboard',
    area: 'Data Protection',
  },
  {
    title: 'Network Fundamentals',
    issuer: 'Infosys Springboard',
    area: 'Networking',
  },
  {
    title: 'Information Security',
    issuer: 'Infosys Springboard',
    area: 'Security Practices',
  },
  {
    title: 'Python Technical Training (NumPy, Matplotlib & AI Tools)',
    issuer: 'Codefobe',
    area: 'Python & AI',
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
    accent: 'from-red-600 to-rose-700',
    description: 'Core languages for algorithms, backend logic, and data workflows.',
    skills: ['Python', 'Java', 'C', 'SQL', 'JavaScript'],
  },
  {
    id: 'web',
    title: 'Web Development',
    iconName: 'Globe',
    accent: 'from-red-500 to-red-800',
    description: 'Building responsive interfaces, REST APIs, and full-stack apps.',
    skills: ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js', 'Tailwind CSS', 'PHP'],
  },
  {
    id: 'aiml',
    title: 'Data Science & AI/ML',
    iconName: 'BrainCircuit',
    accent: 'from-rose-500 to-red-700',
    description: 'Exploring datasets, preprocessing, modeling, and intelligent systems.',
    skills: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Scikit-learn',
      'Machine Learning',
      'Data Preprocessing',
      'Classification Algorithms',
      'NLP Fundamentals',
    ],
  },
  {
    id: 'professional',
    title: 'Professional Strengths',
    iconName: 'Sparkles',
    accent: 'from-red-700 to-zinc-600',
    description: 'Habits that drive growth across teams, hackathons, and projects.',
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
  'React.js': ['Study Sphere Frontend', 'Interactive Portfolio UI'],
  'Node.js': ['Study Sphere Backend APIs'],
  'Express.js': ['Study Sphere REST Server & Auth'],
  'Tailwind CSS': ['Study Sphere UI', 'Portfolio Design System'],
  NumPy: ['ML Prediction Dashboard', 'Codefobe Python Training'],
  Pandas: ['ML Dashboard (Leave, Zomato & COVID-19 Datasets)'],
  Matplotlib: ['ML Dashboard Visualizations', 'Codefobe Python Training'],
  'Scikit-learn': ['ML Dashboard Prediction & Serialization'],
  'Machine Learning': ['HitaSoft AI/ML Internship', 'BugFlow Severity Prediction', 'MilkSense & EcoEar'],
  'Data Preprocessing': ['ML Dashboard Pipelines', 'MilkSense Sensor Analysis'],
  'Classification Algorithms': ['BugFlow Severity Classification', 'ML Prediction Workflows'],
  'NLP Fundamentals': ['BugFlow Duplicate Issue Detection'],
};

