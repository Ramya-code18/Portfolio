import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';

const outDir = path.resolve('public');
const outFile = path.join(outDir, 'Ramya_K_Resume.pdf');

fs.mkdirSync(outDir, { recursive: true });

const doc = new PDFDocument({
  size: 'A4',
  bufferPages: true,
  margins: { top: 34, bottom: 30, left: 46, right: 46 },
  info: {
    Title: 'K. Ramya - Resume',
    Author: 'Ramya K',
    Subject: 'B.Tech CSBS | Software Development | Data Science & AI/ML',
  },
});

const stream = fs.createWriteStream(outFile);
doc.pipe(stream);

const COLORS = {
  black: '#111111',
  text: '#1f2937',
  muted: '#374151',
  link: '#1d4ed8',
  rule: '#111111',
};

const leftX = doc.page.margins.left;
const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
const rightX = leftX + pageWidth;

function drawFullRule(y, weight = 1.1) {
  doc
    .moveTo(leftX, y)
    .lineTo(rightX, y)
    .lineWidth(weight)
    .strokeColor(COLORS.rule)
    .stroke();
}

function sectionHeader(title) {
  doc.moveDown(0.45);
  doc
    .font('Helvetica-Bold')
    .fontSize(10.5)
    .fillColor(COLORS.black)
    .text(title.toUpperCase(), leftX, doc.y);
  const lineY = doc.y + 1;
  drawFullRule(lineY, 1.1);
  doc.y = lineY + 5;
}

function bulletLine(text) {
  const bulletX = leftX + 12;
  const textX = leftX + 22;
  const textW = pageWidth - 22;
  const y = doc.y;
  doc.font('Helvetica').fontSize(9.1).fillColor(COLORS.black).text('•', bulletX, y);
  doc.font('Helvetica').fontSize(9.1).fillColor(COLORS.text).text(text, textX, y, {
    width: textW,
    lineGap: 1.2,
  });
}

// ===== HEADER =====
doc
  .font('Helvetica-Bold')
  .fontSize(16.5)
  .fillColor(COLORS.black)
  .text('K. RAMYA', leftX, doc.y, { width: pageWidth, align: 'center' });

drawFullRule(doc.y + 2, 1.4);
doc.y += 8;

// Centered contact row with clickable links
const contactParts = [
  { text: 'ramyaselvikannan@gmail.com', link: 'mailto:ramyaselvikannan@gmail.com', color: COLORS.link, underline: true },
  { text: '  |  +91 7418738393  |  ', link: null, color: COLORS.black, underline: false },
  { text: 'LinkedIn', link: 'https://www.linkedin.com/in/ramya-k-890b64317/', color: COLORS.link, underline: true },
  { text: '  |  ', link: null, color: COLORS.black, underline: false },
  { text: 'GitHub', link: 'https://github.com/Ramya-code18', color: COLORS.link, underline: true },
];

doc.font('Helvetica').fontSize(9.2);
const totalContactWidth = contactParts.reduce((acc, part) => acc + doc.widthOfString(part.text), 0);
let cx = leftX + (pageWidth - totalContactWidth) / 2;
const cy = doc.y;

for (const part of contactParts) {
  const w = doc.widthOfString(part.text);
  const opts = { width: w + 4 };
  if (part.underline) opts.underline = true;
  doc.fillColor(part.color).text(part.text, cx, cy, opts);
  if (part.link) {
    doc.link(cx, cy - 1, w, 12, part.link);
  }
  cx += w;
}
doc.y = cy + 14;

// ===== SKILLS =====
sectionHeader('SKILLS');

const skillRows = [
  ['Programming Languages:', 'C, C++, Java, Python, JavaScript, SQL'],
  ['Web & Full-Stack:', 'HTML, CSS, React.js, Tailwind CSS, Node.js, Express.js, FastAPI, PHP'],
  ['Data Science & AI/ML:', 'NumPy, Pandas, Matplotlib, Scikit-learn, XGBoost, NLP Fundamentals, Data Preprocessing'],
  ['Databases & Tools:', 'PostgreSQL, SQLite, SQLAlchemy, Streamlit, Joblib, VS Code, Git, GitHub'],
];

const valueColX = leftX + 145;
const valueColW = pageWidth - 145;

for (const [label, val] of skillRows) {
  const y = doc.y;
  doc.font('Helvetica-Bold').fontSize(9.2).fillColor(COLORS.black).text(label, leftX, y, {
    width: 140,
  });
  doc.font('Helvetica').fontSize(9.2).fillColor(COLORS.text).text(val, valueColX, y, {
    width: valueColW,
    lineGap: 1.2,
  });
  doc.moveDown(0.15);
}

// ===== PROJECTS =====
sectionHeader('PROJECTS');

const projects = [
  {
    title: 'Study Sphere — AI-Powered Smart Learning Platform',
    linkText: 'GitHub',
    linkUrl: 'https://github.com/Ramya-code18',
    bullets: [
      'Designed a centralized learning platform to manage study resources, notes, bookmarks, reminders, and academic progress.',
      'Implemented secure JWT & bcrypt authentication, study timers, streaks, revision activities, and AI flashcard exploration.',
    ],
    tools: 'React, Tailwind CSS, Node.js, Express.js, PostgreSQL, JWT, bcrypt, Multer',
  },
  {
    title: 'BugFlow — Intelligent Bug Tracking System',
    linkText: 'GitHub',
    linkUrl: 'https://github.com/Ramya-code18',
    bullets: [
      'Built a role-based issue tracking lifecycle (Report -> Triage -> Assign -> Develop -> Test -> Resolve -> Close) with RBAC.',
      'Explored duplicate issue detection and ML-based severity classification using NLP and XGBoost.',
    ],
    tools: 'Python, FastAPI, PostgreSQL, SQLAlchemy, JWT, RBAC, NLP, XGBoost',
  },
  {
    title: 'ML Data Processing & Prediction Dashboard',
    linkText: 'GitHub',
    linkUrl: 'https://github.com/Ramya-code18',
    bullets: [
      'Developed an interactive dark-themed Streamlit dashboard for preprocessing, visualizing, and predicting across Employee Leave, Zomato, and COVID-19 datasets.',
      'Applied Scikit-learn modeling workflows with Joblib model serialization and SQLite persistence.',
    ],
    tools: 'Python, Streamlit, Pandas, NumPy, Matplotlib, Scikit-learn, Joblib, SQLite',
  },
  {
    title: 'EcoEar & MilkSense — Applied AI & Research Initiatives',
    linkText: null,
    linkUrl: null,
    bullets: [
      'EcoEar: Conceptualized an AI-based agricultural insect monitoring workflow for sustainable early pest awareness.',
      'MilkSense: Investigated AI and multispectral sensing signals for automated quality assessment.',
    ],
    tools: 'Artificial Intelligence, Multispectral Sensing, Pattern Recognition, Applied Research',
  },
];

for (const proj of projects) {
  const y = doc.y;
  doc.font('Helvetica-Bold').fontSize(9.5).fillColor(COLORS.black).text(proj.title, leftX, y, {
    width: pageWidth - 60,
  });
  if (proj.linkText && proj.linkUrl) {
    const lw = doc.font('Helvetica').fontSize(9).widthOfString(proj.linkText);
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(COLORS.link)
      .text(proj.linkText, rightX - lw, y, {
        width: lw + 4,
        underline: true,
      });
    doc.link(rightX - lw, y - 1, lw, 12, proj.linkUrl);
  }
  doc.y = Math.max(doc.y, y + 12);
  for (const b of proj.bullets) {
    bulletLine(b);
  }
  doc
    .font('Helvetica-Bold')
    .fontSize(9)
    .fillColor(COLORS.black)
    .text('Tools: ', leftX + 12, doc.y + 1, { continued: true });
  doc.font('Helvetica').fontSize(9).fillColor(COLORS.text).text(proj.tools);
  doc.moveDown(0.32);
}

// ===== INTERNSHIP =====
sectionHeader('INTERNSHIP');

const internships = [
  {
    role: 'AI/ML Intern',
    org: 'HitaSoft, Madurai (Offline)',
    bullets: [
      'Completed in-person AI/ML industry training, applying machine learning workflows and problem-solving techniques.',
    ],
  },
  {
    role: 'Python Technology Stack Intern (Internship 7.0)',
    org: 'Infosys Springboard (Online · Selected)',
    bullets: [
      'Selected for the Python Technology Stack cohort, building structured Python programming and analytical skills.',
    ],
  },
  {
    role: 'Web Development Intern',
    org: 'Oasis Infobyte (Online)  |  July 2025 – Aug 2025',
    bullets: [
      'Designed and developed responsive web applications and a personal portfolio using HTML, CSS, and JavaScript.',
    ],
  },
  {
    role: 'Python Bootcamp / Intern',
    org: 'Codefobe (Online)',
    bullets: [
      'Completed hands-on Python technical training covering NumPy, Matplotlib, and practical AI tool usage.',
    ],
  },
];

for (const item of internships) {
  doc.font('Helvetica-Bold').fontSize(9.4).fillColor(COLORS.black).text(item.role, leftX, doc.y);
  doc.font('Helvetica').fontSize(9.1).fillColor(COLORS.muted).text(item.org, leftX, doc.y);
  for (const b of item.bullets) {
    bulletLine(b);
  }
  doc.moveDown(0.22);
}

// ===== EDUCATION =====
sectionHeader('EDUCATION');

const eduY = doc.y;
doc
  .font('Helvetica-Bold')
  .fontSize(9.5)
  .fillColor(COLORS.black)
  .text('B.Tech. Computer Science & Business Systems', leftX, eduY, {
    width: pageWidth - 130,
  });
const eduDate = '3rd Year · Present';
const eduDateW = doc.font('Helvetica-Bold').fontSize(9.2).widthOfString(eduDate);
doc
  .font('Helvetica-Bold')
  .fontSize(9.2)
  .fillColor(COLORS.black)
  .text(eduDate, rightX - eduDateW, eduY, { width: eduDateW + 4 });

doc.y = Math.max(doc.y, eduY + 12);
doc
  .font('Helvetica')
  .fontSize(9.2)
  .fillColor(COLORS.text)
  .text('Ramco Institute of Technology, Rajapalayam', leftX, doc.y);
doc
  .font('Helvetica-Bold')
  .fontSize(9.2)
  .fillColor(COLORS.black)
  .text('CGPA: 8.29/10', leftX, doc.y);

// ===== ACHIEVEMENTS =====
sectionHeader('ACHIEVEMENTS');

const achievements = [
  'Certified in Introduction to Cybersecurity, Cryptography, Network Fundamentals, and Information Security — Infosys Springboard',
  'Certified in Python Programming & Technical Training (NumPy, Matplotlib, AI Tools) — Codefobe',
  'Built hackathon and academic research concepts: EcoEar (AgriTech AI) and MilkSense (Multispectral AI Sensing)',
];

for (const ach of achievements) {
  bulletLine(ach);
}

const pageRange = doc.bufferedPageRange();
console.log(`Total PDF pages rendered: ${pageRange.count}`);

doc.end();

stream.on('finish', () => {
  console.log(`Generated resume PDF at: ${outFile}`);
});
