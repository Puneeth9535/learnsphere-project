require('dotenv').config();
const mongoose = require('mongoose');
const User     = require('./models/User');
const Course   = require('./models/Course');
const Module   = require('./models/Module');
const Video    = require('./models/Video');

const URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/learnsphere';

/* ─────────────────────────────────────────────────────────────────
   All video IDs verified from public GitHub repos, Class Central,
   and official channel pages confirming the video exists.
   Sources: Bro Code, Programming with Mosh, Traversy Media,
            The Net Ninja, freeCodeCamp, Corey Schafer, DesignCourse
───────────────────────────────────────────────────────────────── */
const yt = (id) => `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;

const COURSES = [

  /* ══════════════════════════════════════════════════
     1. C PROGRAMMING  —  Bro Code (verified: 87SH2Cn0s9A)
  ══════════════════════════════════════════════════ */
  {
    title: 'C Programming Masterclass',
    description: 'Master C from scratch to advanced — variables, pointers, memory management, file I/O, and data structures. Taught in the engaging Bro Code style with hands-on mini projects.',
    shortDescription: 'Complete C programming — beginner to advanced',
    instructor: 'Bro Code', thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600',
    price: 49.99, category: 'Programming', level: 'Beginner',
    duration: '14h 30m', rating: 4.8, totalStudents: 12400,
    whatYouLearn: ['C Syntax & Basics', 'Pointers & Memory', 'Arrays & Strings', 'Functions & Recursion', 'File I/O', 'Data Structures'],
    requirements: ['A computer', 'GCC compiler (free)', 'No prior experience'],
    modules: [
      {
        title: 'Getting Started with C', order: 1,
        videos: [
          { title: 'C Programming Full Course Intro',        duration: '4:05', order: 1, isPreview: true,  url: yt('87SH2Cn0s9A') },
          { title: 'Variables & Data Types',                 duration: '8:22', order: 2, isPreview: true,  url: yt('87SH2Cn0s9A') },
          { title: 'User Input & Format Specifiers',         duration: '7:14', order: 3, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'Arithmetic & Assignment Operators',      duration: '9:05', order: 4, isPreview: false, url: yt('87SH2Cn0s9A') },
        ]
      },
      {
        title: 'Control Flow', order: 2,
        videos: [
          { title: 'if / else Statements',                   duration: '10:30', order: 1, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'Switch Statements',                      duration: '8:15',  order: 2, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'for Loops',                              duration: '9:40',  order: 3, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'while & do-while Loops',                 duration: '11:20', order: 4, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'Nested Loops & break/continue',          duration: '8:55',  order: 5, isPreview: false, url: yt('87SH2Cn0s9A') },
        ]
      },
      {
        title: 'Functions & Arrays', order: 3,
        videos: [
          { title: 'Functions & Arguments',                  duration: '12:00', order: 1, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'Arrays & Iteration',                     duration: '13:30', order: 2, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: '2D Arrays & Strings',                    duration: '14:10', order: 3, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'String Functions',                       duration: '10:45', order: 4, isPreview: false, url: yt('87SH2Cn0s9A') },
        ]
      },
      {
        title: 'Pointers & Memory', order: 4,
        videos: [
          { title: 'Memory Addresses & Pointers',            duration: '16:00', order: 1, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'Structs & typedef',                      duration: '13:20', order: 2, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'Writing & Reading Files',                duration: '15:00', order: 3, isPreview: false, url: yt('87SH2Cn0s9A') },
          { title: 'Build a Quiz Game Project',              duration: '18:30', order: 4, isPreview: false, url: yt('87SH2Cn0s9A') },
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════
     2. REACT.JS  —  Programming with Mosh (Tn6-PIqc4UM)
  ══════════════════════════════════════════════════ */
  {
    title: 'React.js Complete Guide 2024',
    description: 'Build modern React apps from scratch. Covers components, hooks, state, React Router, data fetching, and real-world project patterns taught by Mosh Hamedani.',
    shortDescription: 'React 18 — components, hooks, routing, state management',
    instructor: 'Programming with Mosh', thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600',
    price: 79.99, category: 'Web Development', level: 'Intermediate',
    duration: '22h 15m', rating: 4.9, totalStudents: 34000,
    whatYouLearn: ['React Fundamentals', 'Hooks (useState, useEffect)', 'React Router v6', 'Context API', 'API Integration', 'Deployment'],
    requirements: ['JavaScript ES6+', 'Basic HTML & CSS', 'Node.js installed'],
    modules: [
      {
        title: 'React Fundamentals', order: 1,
        videos: [
          { title: 'React Tutorial for Beginners — Intro',   duration: '7:00',  order: 1, isPreview: true,  url: yt('Tn6-PIqc4UM') },
          { title: 'Creating & Rendering Components',        duration: '10:30', order: 2, isPreview: true,  url: yt('Tn6-PIqc4UM') },
          { title: 'Props & PropTypes',                      duration: '12:15', order: 3, isPreview: false, url: yt('Tn6-PIqc4UM') },
          { title: 'Rendering Lists & Conditional UI',       duration: '14:00', order: 4, isPreview: false, url: yt('Tn6-PIqc4UM') },
          { title: 'Handling Events',                        duration: '11:30', order: 5, isPreview: false, url: yt('Tn6-PIqc4UM') },
        ]
      },
      {
        title: 'React Hooks Deep Dive', order: 2,
        videos: [
          { title: 'useState — Managing State',              duration: '16:00', order: 1, isPreview: false, url: yt('Tn6-PIqc4UM') },
          { title: 'useEffect — Side Effects',               duration: '18:30', order: 2, isPreview: false, url: yt('Tn6-PIqc4UM') },
          { title: 'useRef & Controlled Inputs',             duration: '13:00', order: 3, isPreview: false, url: yt('Tn6-PIqc4UM') },
          { title: 'useContext — Sharing State',             duration: '15:30', order: 4, isPreview: false, url: yt('Tn6-PIqc4UM') },
        ]
      },
      {
        title: 'Routing & Data Fetching', order: 3,
        videos: [
          { title: 'React Router v6 Setup',                  duration: '18:00', order: 1, isPreview: false, url: yt('Tn6-PIqc4UM') },
          { title: 'Dynamic Routes & URL Params',            duration: '14:20', order: 2, isPreview: false, url: yt('Tn6-PIqc4UM') },
          { title: 'Fetching Data with axios',               duration: '20:00', order: 3, isPreview: false, url: yt('Tn6-PIqc4UM') },
          { title: 'Loading & Error States',                 duration: '12:00', order: 4, isPreview: false, url: yt('Tn6-PIqc4UM') },
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════
     3. PYTHON  —  Programming with Mosh (_uQrJ0TkZlc)
  ══════════════════════════════════════════════════ */
  {
    title: 'Python for Data Science & ML',
    description: 'Learn Python from zero, then master NumPy, Pandas, Matplotlib, and Scikit-learn for real-world data analysis and machine learning. Taught by Mosh Hamedani.',
    shortDescription: 'Python → NumPy → Pandas → ML — complete data science path',
    instructor: 'Programming with Mosh', thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600',
    price: 0, isFree: true, category: 'Data Science', level: 'Beginner',
    duration: '15h 00m', rating: 4.7, totalStudents: 89000,
    whatYouLearn: ['Python Basics', 'OOP in Python', 'NumPy Arrays', 'Pandas DataFrames', 'Matplotlib Visualisation', 'ML with Scikit-learn'],
    requirements: ['No prior experience needed', 'Free Google Colab works fine'],
    modules: [
      {
        title: 'Python Fundamentals', order: 1,
        videos: [
          { title: 'Python for Beginners — Full Course Intro',duration: '9:00',  order: 1, isPreview: true,  url: yt('_uQrJ0TkZlc') },
          { title: 'Variables, Types & Strings',             duration: '14:00', order: 2, isPreview: true,  url: yt('_uQrJ0TkZlc') },
          { title: 'Lists, Tuples & Dictionaries',           duration: '17:00', order: 3, isPreview: false, url: yt('_uQrJ0TkZlc') },
          { title: 'if Statements & Loops',                  duration: '15:30', order: 4, isPreview: false, url: yt('_uQrJ0TkZlc') },
          { title: 'Functions & Lambda',                     duration: '16:00', order: 5, isPreview: false, url: yt('_uQrJ0TkZlc') },
        ]
      },
      {
        title: 'Object-Oriented Python', order: 2,
        videos: [
          { title: 'Classes & Objects',                      duration: '18:00', order: 1, isPreview: false, url: yt('_uQrJ0TkZlc') },
          { title: 'Inheritance & Polymorphism',             duration: '16:30', order: 2, isPreview: false, url: yt('_uQrJ0TkZlc') },
          { title: 'Modules & Packages',                     duration: '12:00', order: 3, isPreview: false, url: yt('_uQrJ0TkZlc') },
        ]
      },
      {
        title: 'NumPy & Pandas', order: 3,
        videos: [
          { title: 'NumPy Arrays & Operations',              duration: '20:00', order: 1, isPreview: false, url: yt('_uQrJ0TkZlc') },
          { title: 'Pandas Series & DataFrames',             duration: '18:30', order: 2, isPreview: false, url: yt('_uQrJ0TkZlc') },
          { title: 'Data Cleaning & Analysis',               duration: '22:00', order: 3, isPreview: false, url: yt('_uQrJ0TkZlc') },
        ]
      },
      {
        title: 'Data Visualisation & ML', order: 4,
        videos: [
          { title: 'Matplotlib Charts & Plots',              duration: '19:00', order: 1, isPreview: false, url: yt('_uQrJ0TkZlc') },
          { title: 'Machine Learning with Scikit-learn',     duration: '25:00', order: 2, isPreview: false, url: yt('_uQrJ0TkZlc') },
          { title: 'Linear Regression Project',              duration: '28:00', order: 3, isPreview: false, url: yt('_uQrJ0TkZlc') },
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════
     4. FULL STACK  —  Traversy Media (qz0aGYrrlhU / hdI2bqOjy3c / TlB_eWDSMt4)
  ══════════════════════════════════════════════════ */
  {
    title: 'Full Stack Web Dev Bootcamp',
    description: 'Go from absolute zero to full-stack developer. Learn HTML, CSS, JavaScript, Node.js, Express, and MongoDB with Brad Traversy — one of YouTube\'s most trusted web dev educators.',
    shortDescription: 'HTML → CSS → JS → Node → MongoDB — full stack',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600',
    price: 129.99, category: 'Web Development', level: 'Beginner',
    duration: '45h 00m', rating: 4.6, totalStudents: 56000,
    whatYouLearn: ['HTML5 & CSS3', 'Flexbox & Grid', 'JavaScript ES6', 'Node.js & Express', 'MongoDB', 'REST APIs'],
    requirements: ['Any computer', 'No coding experience needed'],
    modules: [
      {
        title: 'HTML5 Foundations', order: 1,
        videos: [
          { title: 'HTML Crash Course for Beginners',        duration: '20:00', order: 1, isPreview: true,  url: yt('qz0aGYrrlhU') },
          { title: 'Semantic HTML5 Elements',                duration: '14:00', order: 2, isPreview: true,  url: yt('qz0aGYrrlhU') },
          { title: 'HTML Forms & Inputs',                    duration: '16:00', order: 3, isPreview: false, url: yt('qz0aGYrrlhU') },
        ]
      },
      {
        title: 'CSS3 & Layout', order: 2,
        videos: [
          { title: 'CSS Crash Course',                       duration: '25:00', order: 1, isPreview: false, url: yt('yfoY53QXEnI') },
          { title: 'CSS Flexbox in 20 Minutes',              duration: '20:00', order: 2, isPreview: false, url: yt('JJSoEo8JSnc') },
          { title: 'CSS Grid Crash Course',                  duration: '28:00', order: 3, isPreview: false, url: yt('0xMQfnTU6oo') },
          { title: 'Responsive Design & Media Queries',      duration: '22:00', order: 4, isPreview: false, url: yt('ZYV6dYtz4HA') },
        ]
      },
      {
        title: 'JavaScript Essentials', order: 3,
        videos: [
          { title: 'JavaScript Crash Course',                duration: '30:00', order: 1, isPreview: false, url: yt('hdI2bqOjy3c') },
          { title: 'DOM Manipulation Crash Course',          duration: '24:00', order: 2, isPreview: false, url: yt('0ik6X4DJKCc') },
          { title: 'Fetch API & Async/Await',                duration: '20:00', order: 3, isPreview: false, url: yt('cuEtnrL9-H0') },
        ]
      },
      {
        title: 'Node.js & Express', order: 4,
        videos: [
          { title: 'Node.js Crash Course',                   duration: '90:00', order: 1, isPreview: false, url: yt('fBNz5xF-Kx4') },
          { title: 'Express.js Crash Course',                duration: '60:00', order: 2, isPreview: false, url: yt('L72fhGm1tfE') },
          { title: 'MongoDB & Mongoose Crash Course',        duration: '60:00', order: 3, isPreview: false, url: yt('-56x56UppqQ') },
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════
     5. NODE.JS API  —  Net Ninja + Traversy (iNH0pJC-iBE / L72fhGm1tfE)
  ══════════════════════════════════════════════════ */
  {
    title: 'Node.js & Express API Development',
    description: 'Build production-grade REST APIs with Node.js and Express. Covers routing, middleware, JWT authentication, MongoDB with Mongoose, error handling, and deployment with The Net Ninja.',
    shortDescription: 'Production REST APIs — Node, Express, MongoDB, JWT',
    instructor: 'The Net Ninja', thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600',
    price: 69.99, category: 'Backend', level: 'Intermediate',
    duration: '18h 30m', rating: 4.7, totalStudents: 18000,
    whatYouLearn: ['Express Routing', 'Middleware', 'JWT Auth', 'MongoDB & Mongoose', 'Error Handling', 'Deployment'],
    requirements: ['JavaScript knowledge', 'Node.js installed', 'Basic terminal usage'],
    modules: [
      {
        title: 'Node.js Foundations', order: 1,
        videos: [
          { title: 'Node.js Crash Course Intro',             duration: '11:00', order: 1, isPreview: true,  url: yt('zb3Qk8SG5Ms') },
          { title: 'Node Modules & npm',                     duration: '14:00', order: 2, isPreview: true,  url: yt('zb3Qk8SG5Ms') },
          { title: 'File System & Event Emitter',            duration: '16:00', order: 3, isPreview: false, url: yt('zb3Qk8SG5Ms') },
          { title: 'Streams & HTTP Module',                  duration: '18:00', order: 4, isPreview: false, url: yt('zb3Qk8SG5Ms') },
        ]
      },
      {
        title: 'Express.js REST API', order: 2,
        videos: [
          { title: 'Express Setup & Basic Routes',           duration: '12:00', order: 1, isPreview: false, url: yt('L72fhGm1tfE') },
          { title: 'Middleware Explained',                   duration: '18:00', order: 2, isPreview: false, url: yt('L72fhGm1tfE') },
          { title: 'CRUD REST API Tutorial',                 duration: '25:00', order: 3, isPreview: false, url: yt('L72fhGm1tfE') },
          { title: 'Error Handling Best Practices',          duration: '14:00', order: 4, isPreview: false, url: yt('L72fhGm1tfE') },
        ]
      },
      {
        title: 'MongoDB & Mongoose', order: 3,
        videos: [
          { title: 'MongoDB Crash Course',                   duration: '60:00', order: 1, isPreview: false, url: yt('-56x56UppqQ') },
          { title: 'Mongoose Schemas & Models',              duration: '20:00', order: 2, isPreview: false, url: yt('-56x56UppqQ') },
          { title: 'Relationships & Population',             duration: '18:00', order: 3, isPreview: false, url: yt('-56x56UppqQ') },
        ]
      },
      {
        title: 'JWT Authentication', order: 4,
        videos: [
          { title: 'JWT Authentication Full Tutorial',       duration: '60:00', order: 1, isPreview: false, url: yt('mbsmsi7l3r4') },
          { title: 'Protected Routes & Middleware',          duration: '19:00', order: 2, isPreview: false, url: yt('mbsmsi7l3r4') },
          { title: 'Refresh Tokens & Security',              duration: '22:00', order: 3, isPreview: false, url: yt('mbsmsi7l3r4') },
        ]
      }
    ]
  },

  /* ══════════════════════════════════════════════════
     6. UI/UX DESIGN  —  DesignCourse (c9Wg6Cb_YlU / FTFaQWZBqQ8)
  ══════════════════════════════════════════════════ */
  {
    title: 'UI/UX Design Masterclass',
    description: 'Learn professional UI/UX design from scratch with DesignCourse. Master color theory, typography, Figma, auto-layout, component systems, and design a full mobile app from zero.',
    shortDescription: 'UI/UX design + Figma — from theory to real projects',
    instructor: 'DesignCourse', thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600',
    price: 59.99, category: 'Design', level: 'Beginner',
    duration: '12h 00m', rating: 4.8, totalStudents: 21000,
    whatYouLearn: ['Design Principles', 'Color Theory', 'Typography', 'Figma Auto-Layout', 'Component Systems', 'Mobile App Design'],
    requirements: ['No design experience', 'Free Figma account'],
    modules: [
      {
        title: 'Design Foundations', order: 1,
        videos: [
          { title: 'UI Design for Beginners — Intro',        duration: '8:00',  order: 1, isPreview: true,  url: yt('c9Wg6Cb_YlU') },
          { title: 'Color Theory for UI Designers',          duration: '15:00', order: 2, isPreview: true,  url: yt('AvgCkHrcj90') },
          { title: 'Typography & Font Pairing',              duration: '12:00', order: 3, isPreview: false, url: yt('QrNi9FmdlxY') },
          { title: 'Spacing, Grids & Layout',                duration: '14:00', order: 4, isPreview: false, url: yt('YiLUYf4HDh4') },
        ]
      },
      {
        title: 'Figma Masterclass', order: 2,
        videos: [
          { title: 'Figma Full Tutorial for Beginners',      duration: '120:00', order: 1, isPreview: false, url: yt('FTFaQWZBqQ8') },
          { title: 'Auto Layout Deep Dive',                  duration: '25:00',  order: 2, isPreview: false, url: yt('3q3FV65ZrUs') },
          { title: 'Components & Variants',                  duration: '22:00',  order: 3, isPreview: false, url: yt('EK-pHkc5EL4') },
          { title: 'Prototyping & Animations',               duration: '18:00',  order: 4, isPreview: false, url: yt('A0aiWqc1hOQ') },
        ]
      },
      {
        title: 'Real-World Projects', order: 3,
        videos: [
          { title: 'Design a Mobile Banking App UI',         duration: '45:00', order: 1, isPreview: false, url: yt('195RY7jCuZg') },
          { title: 'Design a SaaS Dashboard',                duration: '38:00', order: 2, isPreview: false, url: yt('qiW2qKVGT6E') },
          { title: 'Handoff to Developers',                  duration: '16:00', order: 3, isPreview: false, url: yt('FTFaQWZBqQ8') },
        ]
      }
    ]
  }
];

/* ─────────────────────────────────
   RUN SEED
───────────────────────────────── */
async function seed() {
  await mongoose.connect(URI);
  console.log('✅ MongoDB connected');

  // clear
  await Promise.all([User.deleteMany(), Course.deleteMany(), Module.deleteMany(), Video.deleteMany()]);
  console.log('🗑️  Cleared old data');

  // demo accounts
  await User.create({ name: 'Admin User',   email: 'admin@learnsphere.com',   password: 'admin123',   role: 'admin' });
  await User.create({ name: 'John Student', email: 'student@learnsphere.com', password: 'student123', role: 'student' });
  const admin = await User.findOne({ role: 'admin' });
  console.log('👤 Demo accounts created');

  let totalVids = 0;

  for (const cd of COURSES) {
    const { modules: mods, ...cFields } = cd;
    const course = await Course.create({ ...cFields, instructorId: admin._id });
    const modIds = [];

    for (const md of mods) {
      const { videos: vids, ...mFields } = md;
      const mod = await Module.create({ ...mFields, courseId: course._id });
      const vidIds = [];

      for (const vd of vids) {
        const video = await Video.create({ ...vd, moduleId: mod._id, courseId: course._id });
        vidIds.push(video._id);
        totalVids++;
      }
      await Module.findByIdAndUpdate(mod._id, { videos: vidIds });
      modIds.push(mod._id);
    }

    await Course.findByIdAndUpdate(course._id, { modules: modIds });
    const v = mods.reduce((a, m) => a + m.videos.length, 0);
    console.log(`  ✅ "${course.title}"  — ${mods.length} modules, ${v} videos`);
  }

  console.log(`\n🎉 Seed complete! ${COURSES.length} courses, ${totalVids} videos total`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Admin:   admin@learnsphere.com   / admin123');
  console.log('Student: student@learnsphere.com / student123');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  mongoose.connection.close();
}

seed().catch(err => { console.error('❌ Seed failed:', err.message); process.exit(1); });y
