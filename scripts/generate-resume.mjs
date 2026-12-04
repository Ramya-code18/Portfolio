import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';

const outDir = path.resolve('public');
const outFile = path.join(outDir, 'Ramya_K_Resume.pdf');

fs.mkdirSync(outDir, { recursive: true });

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 42, bottom: 40, left: 46, right: 46 },
  info: {
    Title: 'Ramya K - Resume',
    Author: 'Ramya K',
    Subject: 'Aspiring Data Scientist | AI/ML Enthusiast | Full-Stack Developer',
  },
});

const stream = fs.createWriteStream(outFile);
doc.pipe(stream);

const COLORS = {
  ink: '#09090b',
  muted: '#52525b',
  accent: '#b91c1c',
  accentDark: '#7f1d1d',
  rule: '#d4d4d8',
  pillBg: '#fef2f2',
};

const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

function sectionTitle(title) {
  doc.moveDown(0.55);
  const y = doc.y;
  doc
    .font('Helvetica-Bold')
    .fontSize(10.5)
    .fillColor(COLORS.accent)
    .text(title.toUpperCase(), { characterSpacing: 0.9 });
  doc
    .moveTo(doc.page.margins.left, doc.y + 2)
    .lineTo(doc.page.margins.left + pageWidth, doc.y + 2)
    .lineWidth(0.75)
    .strokeColor(COLORS.rule)
    .stroke();
  doc.moveDown(0.35);
}

function bullet(text) {
  const startX = doc.page.margins.left + 10;
  const width = pageWidth - 10;
  const y = doc.y;
  doc.font('Helvetica').fontSize(9.2).fillColor(COLORS.accent).text('•', doc.page.margins.left + 1, y);
  doc.font('Helvetica').fontSize(9.2).fillColor(COLORS.ink).text(text, startX, y, {
    width,
    lineGap: 1.5,
  });
}

// Header
doc
  .font('Helvetica-Bold')
  .fontSize(21)
  .fillColor(COLORS.ink)
  .text('RAMYA K', { align: 'left' });

doc
  .font('Helvetica-Bold')
  .fontSize(10.5)
  .fillColor(COLORS.accent)
  .text('Aspiring Data Scientist  |  AI/ML Enthusiast  |  Full-Stack Developer');

doc.moveDown(0.2);
doc
  .font('Helvetica')
  .fontSize(9)
  .fillColor(COLORS.muted)
  .text(
    'Tamil Nadu, India   •   ramyaselvikannan@gmail.com   •   linkedin.com/in/ramya-k-890b64317   •   github.com/Ramya-code18'
  );

// Professional Summary
sectionTitle('Summary');
doc
  .font('Helvetica')
  .fontSize(9.3)
  .fillColor(COLORS.ink)
  .text(
    '3rd-year B.Tech Computer Science and Business Systems (CSBS) undergraduate passionate about building practical technology solutions using programming, artificial intelligence, and data science. Experienced in turning ideas into functional full-stack and machine learning applications through internships, hackathons, and hands-on experimentation. Open to internships, collaborative projects, and entry-level opportunities (Remote & India).',
    { lineGap: 1.8 }
  );

// Education
sectionTitle('Education');
doc
  .font('Helvetica-Bold')
  .fontSize(10)
  .fillColor(COLORS.ink)
  .text('Ramco Institute of Technology', { continued: true });
doc
  .font('Helvetica')
  .fontSize(9.2)
  .fillColor(COLORS.muted)
  .text('   |   Tamil Nadu, India', { align: 'left' });
doc
  .font('Helvetica-Oblique')
  .fontSize(9.3)
  .fillColor(COLORS.ink)
  .text('B.Tech in Computer Science and Business Systems (CSBS) — Currently 3rd Year');
doc
  .font('Helvetica')
  .fontSize(9)
  .fillColor(COLORS.muted)
  .text('Academic Focus: Programming, Data Science, Artificial Intelligence, and Software Development.');

// Technical Skills
sectionTitle('Technical Skills');
const skillRows = [
  ['Programming Languages:', 'Python, Java, C, SQL, JavaScript'],
  ['Web Development:', 'HTML, CSS, React.js, Node.js, Express.js, Tailwind CSS, PHP'],
  [
    'Data Science & AI/ML:',
    'NumPy, Pandas, Matplotlib, Scikit-learn, Machine Learning, Data Preprocessing, Classification Algorithms, NLP Fundamentals',
  ],
  [
    'Professional Skills:',
    'Problem-solving, Team collaboration, Analytical thinking, Continuous learning, Project development',
  ],
];

for (const [label, items] of skillRows) {
  doc
    .font('Helvetica-Bold')
    .fontSize(9.2)
    .fillColor(COLORS.ink)
    .text(`${label} `, { continued: true });
  doc.font('Helvetica').fontSize(9.2).fillColor(COLORS.muted).text(items, { lineGap: 1.5 });
}

// Internships & Training
sectionTitle('Internships & Technical Training');
const experienceItems = [
  {
    title: 'HitaSoft — AI/ML Internship',
    meta: 'Madurai (Offline)',
    desc: 'Completed offline industry internship focused on practical Artificial Intelligence and Machine Learning workflows.',
  },
  {
    title: 'Infosys Springboard — Internship 7.0 (Python Technology Stack)',
    meta: 'Online · Selected',
    desc: 'Selected for the Python Technology Stack track, developing strong Python programming and problem-solving proficiency.',
  },
  {
    title: 'Oasis Infobyte — Web Development Internship',
    meta: 'Online',
    desc: 'Built responsive web interfaces and applied core frontend and web application development practices.',
  },
  {
    title: 'Codefobe — Python Bootcamp / Internship',
    meta: 'Online',
    desc: 'Completed technical training in Python, NumPy, Matplotlib, and practical AI tool usage.',
  },
];

for (const exp of experienceItems) {
  doc
    .font('Helvetica-Bold')
    .fontSize(9.4)
    .fillColor(COLORS.ink)
    .text(exp.title, { continued: true });
  doc.font('Helvetica').fontSize(8.8).fillColor(COLORS.accent).text(`   (${exp.meta})`);
  doc.font('Helvetica').fontSize(9).fillColor(COLORS.muted).text(exp.desc, { lineGap: 1.2 });
  doc.moveDown(0.18);
}

// Key Projects
sectionTitle('Key Projects');
const projects = [
  {
    name: 'Study Sphere — AI-Powered Smart Learning Platform',
    stack: 'React, Tailwind CSS, Node.js, Express.js, PostgreSQL, JWT, bcrypt, Multer',
    bullets: [
      'Designed a centralized learning platform with secure JWT & bcrypt authentication and user management.',
      'Implemented notes, study resources, bookmarks, reminders, progress tracking, study timers, streaks, and AI flashcard exploration.',
    ],
  },
  {
    name: 'BugFlow — Intelligent Bug Tracking System',
    stack: 'Python, FastAPI, PostgreSQL, SQLAlchemy, JWT, RBAC, NLP, XGBoost',
    bullets: [
      'Architected role-based workflows (Admin, Manager, Developer, User) across Report → Triage → Assign → Develop → Test → Resolve → Close.',
      'Implemented issue prioritization, severity classification, and explored NLP + XGBoost for duplicate detection and severity prediction.',
    ],
  },
  {
    name: 'ML Data Processing & Prediction Dashboard',
    stack: 'Python, Streamlit, Pandas, NumPy, Matplotlib, Scikit-learn, Joblib, SQLite',
    bullets: [
      'Built a dark-themed interactive dashboard for preprocessing, visualizing, and training ML models on employee leave, Zomato, and COVID-19 datasets with Joblib serialization.',
    ],
  },
  {
    name: 'EcoEar & MilkSense — Applied AI & Research Initiatives',
    stack: 'AI/ML, Multispectral Sensing, AgriTech Concepts',
    bullets: [
      'EcoEar: AI-based agricultural insect monitoring concept. MilkSense: AI and multispectral sensing research project.',
    ],
  },
];

for (const proj of projects) {
  doc.font('Helvetica-Bold').fontSize(9.4).fillColor(COLORS.ink).text(proj.name);
  doc
    .font('Helvetica-Oblique')
    .fontSize(8.6)
    .fillColor(COLORS.accent)
    .text(`Tech & Focus: ${proj.stack}`);
  for (const b of proj.bullets) {
    bullet(b);
  }
  doc.moveDown(0.2);
}

// Certifications
sectionTitle('Certifications');
const certs = [
  'Infosys Springboard: Introduction to Cybersecurity, Cryptography, Network Fundamentals, Information Security',
  'Codefobe: Python Technical Training (NumPy, Matplotlib, and AI Tool Usage)',
];
for (const c of certs) {
  bullet(c);
}

doc.end();

stream.on('finish', () => {
  console.log(`Generated resume PDF at: ${outFile}`);
});

