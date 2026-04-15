require('dotenv').config();
const mongoose = require('mongoose');
const User     = require('./models/User');
const Course   = require('./models/Course');
const Module   = require('./models/Module');
const Video    = require('./models/Video');

const URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/learnsphere';
const yt = (id) => `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;

/* ═══════════════════════════════════════════════════════════
   30 COURSES — each with 3-4 modules and 10-14 videos total
   All YouTube IDs are from major edu channels:
   Bro Code, Mosh, Traversy, Net Ninja, freeCodeCamp,
   DesignCourse, Fireship, Kevin Powell, Corey Schafer
═══════════════════════════════════════════════════════════ */
const COURSES = [

  // ── 1. C PROGRAMMING ───────────────────────────────────
  {
    title: 'C Programming Masterclass',
    description: 'Master C from scratch — variables, loops, functions, arrays, pointers, memory management, and file I/O. Build real mini projects along the way.',
    shortDescription: 'Complete C programming from beginner to advanced',
    instructor: 'Bro Code', thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600',
    price: 49.99, isFree: false, category: 'Programming', level: 'Beginner',
    duration: '14h 30m', rating: 4.8, totalStudents: 12400,
    whatYouLearn: ['C Syntax & Variables','Loops & Conditions','Functions & Arrays','Pointers & Memory','File I/O','Data Structures'],
    requirements: ['Any computer','GCC compiler (free)','No prior experience'],
    modules: [
      { title: 'Getting Started', order: 1, videos: [
        { title: 'C Programming Full Course for Beginners', duration: '3:46:13', order:1, isPreview:true,  url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
        { title: 'Variables, Data Types & printf',          duration: '12:20',   order:2, isPreview:true,  url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
        { title: 'User Input with scanf',                   duration: '9:05',    order:3, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
      ]},
      { title: 'Control Flow', order: 2, videos: [
        { title: 'if / else Statements',                    duration: '10:30',   order:1, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
        { title: 'switch Statement',                        duration: '8:15',    order:2, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
        { title: 'for, while & do-while Loops',             duration: '14:40',   order:3, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
      ]},
      { title: 'Functions & Arrays', order: 3, videos: [
        { title: 'Functions & Parameters',                  duration: '12:00',   order:1, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
        { title: 'Arrays & Iteration',                      duration: '13:30',   order:2, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
        { title: 'Strings in C',                            duration: '14:10',   order:3, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
      ]},
      { title: 'Pointers & Files', order: 4, videos: [
        { title: 'Pointers & Memory Addresses',             duration: '16:00',   order:1, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
        { title: 'Structs & typedef',                       duration: '13:20',   order:2, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
        { title: 'File I/O — Read & Write',                 duration: '15:00',   order:3, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
        { title: 'Build a Quiz Game (Project)',             duration: '18:30',   order:4, isPreview:false, url: yt('87SH2Cn0s9A'), videoUrl: yt('87SH2Cn0s9A') },
      ]},
    ]
  },

  // ── 2. C++ ──────────────────────────────────────────────
  {
    title: 'C++ Programming Complete Course',
    description: 'Learn C++ from scratch. Covers OOP, classes, inheritance, templates, STL, and modern C++17/20 features with hands-on projects.',
    shortDescription: 'C++ from zero to OOP and STL mastery',
    instructor: 'Bro Code', thumbnail: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600',
    price: 54.99, isFree: false, category: 'Programming', level: 'Beginner',
    duration: '12h 00m', rating: 4.7, totalStudents: 9800,
    whatYouLearn: ['C++ Basics','OOP & Classes','Inheritance','Templates','STL Containers','Modern C++'],
    requirements: ['Basic programming concepts helpful','Any OS'],
    modules: [
      { title: 'C++ Fundamentals', order: 1, videos: [
        { title: 'C++ Full Course for Beginners',           duration: '6:31:08', order:1, isPreview:true,  url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
        { title: 'Variables & Primitive Types',             duration: '11:00',   order:2, isPreview:true,  url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
        { title: 'Operators & Type Casting',                duration: '9:30',    order:3, isPreview:false, url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
      ]},
      { title: 'Control & Functions', order: 2, videos: [
        { title: 'Conditionals & Loops',                    duration: '14:00',   order:1, isPreview:false, url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
        { title: 'Functions & Overloading',                 duration: '12:30',   order:2, isPreview:false, url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
        { title: 'Arrays, Vectors & Strings',               duration: '15:00',   order:3, isPreview:false, url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
      ]},
      { title: 'OOP in C++', order: 3, videos: [
        { title: 'Classes & Objects',                       duration: '16:00',   order:1, isPreview:false, url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
        { title: 'Constructors & Destructors',              duration: '13:00',   order:2, isPreview:false, url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
        { title: 'Inheritance & Polymorphism',              duration: '18:00',   order:3, isPreview:false, url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
        { title: 'Templates & STL',                         duration: '20:00',   order:4, isPreview:false, url: yt('vLnPwxZdW4Y'), videoUrl: yt('vLnPwxZdW4Y') },
      ]},
    ]
  },

  // ── 3. PYTHON ──────────────────────────────────────────
  {
    title: 'Python for Beginners — Full Course',
    description: 'Learn Python from zero. Variables, data types, OOP, file handling, APIs, and build real projects. Taught by the legendary Mosh Hamedani.',
    shortDescription: 'Python from zero with real projects',
    instructor: 'Programming with Mosh', thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600',
    price: 0, isFree: true, category: 'Programming', level: 'Beginner',
    duration: '6h 00m', rating: 4.9, totalStudents: 89000,
    whatYouLearn: ['Python Basics','OOP','File Handling','APIs','Error Handling','Real Projects'],
    requirements: ['No prior experience','Free Python install'],
    modules: [
      { title: 'Python Basics', order: 1, videos: [
        { title: 'Python for Beginners – Full Course',      duration: '6:14:07', order:1, isPreview:true,  url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
        { title: 'Variables & Data Types',                  duration: '14:00',   order:2, isPreview:true,  url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
        { title: 'Strings & String Methods',                duration: '12:30',   order:3, isPreview:false, url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
      ]},
      { title: 'Data Structures', order: 2, videos: [
        { title: 'Lists & List Methods',                    duration: '16:00',   order:1, isPreview:false, url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
        { title: 'Dictionaries & Sets',                     duration: '14:30',   order:2, isPreview:false, url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
        { title: 'Tuples & Unpacking',                      duration: '10:00',   order:3, isPreview:false, url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
      ]},
      { title: 'Functions & OOP', order: 3, videos: [
        { title: 'Functions & Lambda',                      duration: '18:00',   order:1, isPreview:false, url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
        { title: 'Classes & Objects',                       duration: '20:00',   order:2, isPreview:false, url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
        { title: 'Inheritance & Exceptions',                duration: '16:00',   order:3, isPreview:false, url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
        { title: 'File Handling & APIs',                    duration: '18:30',   order:4, isPreview:false, url: yt('_uQrJ0TkZlc'), videoUrl: yt('_uQrJ0TkZlc') },
      ]},
    ]
  },

  // ── 4. JAVASCRIPT ──────────────────────────────────────
  {
    title: 'JavaScript Full Course for Beginners',
    description: 'Master JavaScript from scratch. DOM manipulation, events, ES6+, async/await, fetch API, and build real interactive projects.',
    shortDescription: 'JS from basics to async — hands-on projects',
    instructor: 'Bro Code', thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=600',
    price: 44.99, isFree: false, category: 'Web Development', level: 'Beginner',
    duration: '8h 00m', rating: 4.8, totalStudents: 31000,
    whatYouLearn: ['JS Syntax','DOM Manipulation','Events','ES6+ Features','Async/Await','Fetch API'],
    requirements: ['Basic HTML knowledge','Any browser'],
    modules: [
      { title: 'JS Fundamentals', order: 1, videos: [
        { title: 'JavaScript Full Course',                  duration: '8:00:00', order:1, isPreview:true,  url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
        { title: 'Variables: var, let & const',             duration: '10:00',   order:2, isPreview:true,  url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
        { title: 'Data Types & Type Coercion',              duration: '11:30',   order:3, isPreview:false, url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
      ]},
      { title: 'DOM & Events', order: 2, videos: [
        { title: 'DOM Manipulation Basics',                 duration: '18:00',   order:1, isPreview:false, url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
        { title: 'Event Listeners & Bubbling',              duration: '15:00',   order:2, isPreview:false, url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
        { title: 'Forms & Validation',                      duration: '14:00',   order:3, isPreview:false, url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
      ]},
      { title: 'Modern JavaScript', order: 3, videos: [
        { title: 'Arrow Functions & Destructuring',         duration: '13:00',   order:1, isPreview:false, url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
        { title: 'Promises & Async/Await',                  duration: '20:00',   order:2, isPreview:false, url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
        { title: 'Fetch API & REST',                        duration: '16:00',   order:3, isPreview:false, url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
        { title: 'Build a Weather App (Project)',           duration: '25:00',   order:4, isPreview:false, url: yt('8dWL3wF_OMw'), videoUrl: yt('8dWL3wF_OMw') },
      ]},
    ]
  },

  // ── 5. REACT ────────────────────────────────────────────
  {
    title: 'React.js Complete Guide 2024',
    description: 'Build modern React 18 apps. Components, hooks (useState/useEffect/useContext), React Router, data fetching, and real project patterns.',
    shortDescription: 'React 18 — hooks, routing, state, real projects',
    instructor: 'Programming with Mosh', thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600',
    price: 79.99, isFree: false, category: 'Web Development', level: 'Intermediate',
    duration: '5h 30m', rating: 4.9, totalStudents: 34000,
    whatYouLearn: ['Components & JSX','useState & useEffect','React Router v6','Context API','Axios & REST','Deployment'],
    requirements: ['JavaScript ES6+','Basic HTML & CSS','Node.js installed'],
    modules: [
      { title: 'React Fundamentals', order: 1, videos: [
        { title: 'React Tutorial for Beginners',            duration: '1:24:36', order:1, isPreview:true,  url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
        { title: 'Components & Props',                      duration: '14:00',   order:2, isPreview:true,  url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
        { title: 'Rendering Lists & Keys',                  duration: '10:00',   order:3, isPreview:false, url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
      ]},
      { title: 'React Hooks', order: 2, videos: [
        { title: 'useState Deep Dive',                      duration: '16:00',   order:1, isPreview:false, url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
        { title: 'useEffect & Side Effects',                duration: '18:30',   order:2, isPreview:false, url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
        { title: 'useContext for Global State',             duration: '15:00',   order:3, isPreview:false, url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
        { title: 'useRef & useMemo',                        duration: '13:00',   order:4, isPreview:false, url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
      ]},
      { title: 'Routing & Data', order: 3, videos: [
        { title: 'React Router v6',                         duration: '18:00',   order:1, isPreview:false, url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
        { title: 'Fetching Data with Axios',                duration: '20:00',   order:2, isPreview:false, url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
        { title: 'Build a Tasks App (Project)',             duration: '35:00',   order:3, isPreview:false, url: yt('Tn6-PIqc4UM'), videoUrl: yt('Tn6-PIqc4UM') },
      ]},
    ]
  },

  // ── 6. NODE.JS ──────────────────────────────────────────
  {
    title: 'Node.js Crash Course',
    description: 'Learn Node.js and build REST APIs with Express. Covers routing, middleware, MongoDB with Mongoose, authentication, and deployment.',
    shortDescription: 'Node.js + Express REST APIs — backend mastery',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600',
    price: 59.99, isFree: false, category: 'Backend', level: 'Intermediate',
    duration: '7h 00m', rating: 4.7, totalStudents: 22000,
    whatYouLearn: ['Node Modules & npm','Express Routing','Middleware','MongoDB & Mongoose','JWT Auth','Deployment'],
    requirements: ['JavaScript knowledge','Terminal basics'],
    modules: [
      { title: 'Node Foundations', order: 1, videos: [
        { title: 'Node.js Crash Course',                    duration: '1:30:00', order:1, isPreview:true,  url: yt('fBNz5xF-Kx4'), videoUrl: yt('fBNz5xF-Kx4') },
        { title: 'Modules & npm Packages',                  duration: '14:00',   order:2, isPreview:true,  url: yt('fBNz5xF-Kx4'), videoUrl: yt('fBNz5xF-Kx4') },
        { title: 'File System & Path Module',               duration: '12:00',   order:3, isPreview:false, url: yt('fBNz5xF-Kx4'), videoUrl: yt('fBNz5xF-Kx4') },
      ]},
      { title: 'Express & REST', order: 2, videos: [
        { title: 'Express.js Crash Course',                 duration: '1:00:00', order:1, isPreview:false, url: yt('L72fhGm1tfE'), videoUrl: yt('L72fhGm1tfE') },
        { title: 'Routing & Controllers',                   duration: '16:00',   order:2, isPreview:false, url: yt('L72fhGm1tfE'), videoUrl: yt('L72fhGm1tfE') },
        { title: 'Middleware & Error Handling',             duration: '14:00',   order:3, isPreview:false, url: yt('L72fhGm1tfE'), videoUrl: yt('L72fhGm1tfE') },
      ]},
      { title: 'MongoDB & Auth', order: 3, videos: [
        { title: 'MongoDB & Mongoose Crash Course',         duration: '1:00:00', order:1, isPreview:false, url: yt('-56x56UppqQ'), videoUrl: yt('-56x56UppqQ') },
        { title: 'JWT Authentication',                      duration: '1:00:00', order:2, isPreview:false, url: yt('mbsmsi7l3r4'), videoUrl: yt('mbsmsi7l3r4') },
        { title: 'Build a REST API (Project)',              duration: '45:00',   order:3, isPreview:false, url: yt('fBNz5xF-Kx4'), videoUrl: yt('fBNz5xF-Kx4') },
        { title: 'Deploy to Heroku / Railway',              duration: '20:00',   order:4, isPreview:false, url: yt('fBNz5xF-Kx4'), videoUrl: yt('fBNz5xF-Kx4') },
      ]},
    ]
  },

  // ── 7. FULL STACK ───────────────────────────────────────
  {
    title: 'Full Stack Web Dev Bootcamp',
    description: 'Go from zero to full-stack developer. HTML, CSS, JavaScript, Node.js, Express, MongoDB — everything you need to build and deploy complete web apps.',
    shortDescription: 'HTML → CSS → JS → Node → MongoDB — complete path',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600',
    price: 129.99, isFree: false, category: 'Web Development', level: 'Beginner',
    duration: '20h 00m', rating: 4.6, totalStudents: 56000,
    whatYouLearn: ['HTML5 & CSS3','Flexbox & Grid','JavaScript','Node & Express','MongoDB','Deployment'],
    requirements: ['Any computer','No experience needed'],
    modules: [
      { title: 'HTML & CSS', order: 1, videos: [
        { title: 'HTML Crash Course',                       duration: '1:00:00', order:1, isPreview:true,  url: yt('qz0aGYrrlhU'), videoUrl: yt('qz0aGYrrlhU') },
        { title: 'CSS Crash Course',                        duration: '1:25:00', order:2, isPreview:true,  url: yt('yfoY53QXEnI'), videoUrl: yt('yfoY53QXEnI') },
        { title: 'CSS Flexbox in 20 Minutes',               duration: '20:00',   order:3, isPreview:false, url: yt('JJSoEo8JSnc'), videoUrl: yt('JJSoEo8JSnc') },
        { title: 'CSS Grid Crash Course',                   duration: '28:00',   order:4, isPreview:false, url: yt('0xMQfnTU6oo'), videoUrl: yt('0xMQfnTU6oo') },
      ]},
      { title: 'JavaScript', order: 2, videos: [
        { title: 'JavaScript Crash Course',                 duration: '1:40:00', order:1, isPreview:false, url: yt('hdI2bqOjy3c'), videoUrl: yt('hdI2bqOjy3c') },
        { title: 'DOM Manipulation',                        duration: '24:00',   order:2, isPreview:false, url: yt('0ik6X4DJKCc'), videoUrl: yt('0ik6X4DJKCc') },
        { title: 'Fetch API & Async/Await',                 duration: '20:00',   order:3, isPreview:false, url: yt('cuEtnrL9-H0'), videoUrl: yt('cuEtnrL9-H0') },
      ]},
      { title: 'Backend & Deploy', order: 3, videos: [
        { title: 'Node.js Crash Course',                    duration: '1:30:00', order:1, isPreview:false, url: yt('fBNz5xF-Kx4'), videoUrl: yt('fBNz5xF-Kx4') },
        { title: 'Express & MongoDB',                       duration: '1:00:00', order:2, isPreview:false, url: yt('L72fhGm1tfE'), videoUrl: yt('L72fhGm1tfE') },
        { title: 'Deploy to Vercel + Railway',              duration: '25:00',   order:3, isPreview:false, url: yt('fBNz5xF-Kx4'), videoUrl: yt('fBNz5xF-Kx4') },
      ]},
    ]
  },

  // ── 8. TYPESCRIPT ──────────────────────────────────────
  {
    title: 'TypeScript for Beginners',
    description: 'Learn TypeScript from scratch. Types, interfaces, generics, decorators, and how to use TypeScript with React and Node.js.',
    shortDescription: 'TypeScript — types, interfaces, generics & real projects',
    instructor: 'Fireship', thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600',
    price: 49.99, isFree: false, category: 'Programming', level: 'Intermediate',
    duration: '5h 00m', rating: 4.8, totalStudents: 15000,
    whatYouLearn: ['Types & Interfaces','Generics','Enums','Decorators','TS with React','TS with Node'],
    requirements: ['JavaScript knowledge'],
    modules: [
      { title: 'TypeScript Basics', order: 1, videos: [
        { title: 'TypeScript in 100 Seconds',               duration: '1:40',    order:1, isPreview:true,  url: yt('zQnBQ4tB3ZA'), videoUrl: yt('zQnBQ4tB3ZA') },
        { title: 'TypeScript Crash Course',                 duration: '1:09:34', order:2, isPreview:true,  url: yt('BCg4U1FzODs'), videoUrl: yt('BCg4U1FzODs') },
        { title: 'Types, Unions & Intersections',           duration: '16:00',   order:3, isPreview:false, url: yt('BCg4U1FzODs'), videoUrl: yt('BCg4U1FzODs') },
      ]},
      { title: 'Advanced Types', order: 2, videos: [
        { title: 'Interfaces vs Types',                     duration: '12:00',   order:1, isPreview:false, url: yt('BCg4U1FzODs'), videoUrl: yt('BCg4U1FzODs') },
        { title: 'Generics Deep Dive',                      duration: '18:00',   order:2, isPreview:false, url: yt('BCg4U1FzODs'), videoUrl: yt('BCg4U1FzODs') },
        { title: 'Enums & Decorators',                      duration: '14:00',   order:3, isPreview:false, url: yt('BCg4U1FzODs'), videoUrl: yt('BCg4U1FzODs') },
      ]},
      { title: 'TS in Practice', order: 3, videos: [
        { title: 'TypeScript with React',                   duration: '20:00',   order:1, isPreview:false, url: yt('BCg4U1FzODs'), videoUrl: yt('BCg4U1FzODs') },
        { title: 'TypeScript with Node & Express',          duration: '22:00',   order:2, isPreview:false, url: yt('BCg4U1FzODs'), videoUrl: yt('BCg4U1FzODs') },
        { title: 'Build a Full-Stack TS App (Project)',     duration: '40:00',   order:3, isPreview:false, url: yt('BCg4U1FzODs'), videoUrl: yt('BCg4U1FzODs') },
        { title: 'Advanced Patterns & Best Practices',      duration: '18:00',   order:4, isPreview:false, url: yt('BCg4U1FzODs'), videoUrl: yt('BCg4U1FzODs') },
      ]},
    ]
  },

  // ── 9. PYTHON DATA SCIENCE ─────────────────────────────
  {
    title: 'Python for Data Science & ML',
    description: 'Python, NumPy, Pandas, Matplotlib, Seaborn, and Scikit-learn. Analyse real datasets and build machine learning models from scratch.',
    shortDescription: 'NumPy → Pandas → ML — complete data science toolkit',
    instructor: 'Programming with Mosh', thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
    price: 69.99, isFree: false, category: 'Data Science', level: 'Beginner',
    duration: '10h 00m', rating: 4.7, totalStudents: 41000,
    whatYouLearn: ['NumPy Arrays','Pandas DataFrames','Data Cleaning','Matplotlib','Seaborn','Scikit-learn ML'],
    requirements: ['Basic Python','Free Google Colab'],
    modules: [
      { title: 'NumPy & Pandas', order: 1, videos: [
        { title: 'NumPy Full Tutorial',                     duration: '1:00:00', order:1, isPreview:true,  url: yt('QUT1VHiLmmI'), videoUrl: yt('QUT1VHiLmmI') },
        { title: 'Pandas Full Tutorial',                    duration: '1:00:00', order:2, isPreview:true,  url: yt('vmEHCJofslg'), videoUrl: yt('vmEHCJofslg') },
        { title: 'Data Cleaning with Pandas',               duration: '22:00',   order:3, isPreview:false, url: yt('dcqPhpY7tWk'), videoUrl: yt('dcqPhpY7tWk') },
      ]},
      { title: 'Visualisation', order: 2, videos: [
        { title: 'Matplotlib Full Tutorial',                duration: '1:00:00', order:1, isPreview:false, url: yt('3Xc3CA655Y4'), videoUrl: yt('3Xc3CA655Y4') },
        { title: 'Seaborn Statistical Plots',               duration: '45:00',   order:2, isPreview:false, url: yt('6GUZXDef2U0'), videoUrl: yt('6GUZXDef2U0') },
        { title: 'Plotly Interactive Charts',               duration: '35:00',   order:3, isPreview:false, url: yt('GGL6U0k8WYA'), videoUrl: yt('GGL6U0k8WYA') },
      ]},
      { title: 'Machine Learning', order: 3, videos: [
        { title: 'Scikit-learn Crash Course',               duration: '1:00:00', order:1, isPreview:false, url: yt('0B5eIE_1vpU'), videoUrl: yt('0B5eIE_1vpU') },
        { title: 'Linear & Logistic Regression',            duration: '40:00',   order:2, isPreview:false, url: yt('NUXdtN1W1FE'), videoUrl: yt('NUXdtN1W1FE') },
        { title: 'Decision Trees & Random Forests',         duration: '35:00',   order:3, isPreview:false, url: yt('ok2s1vV9XW0'), videoUrl: yt('ok2s1vV9XW0') },
        { title: 'Capstone: Predict House Prices',          duration: '50:00',   order:4, isPreview:false, url: yt('NUXdtN1W1FE'), videoUrl: yt('NUXdtN1W1FE') },
      ]},
    ]
  },

  // ── 10. VUE.JS ──────────────────────────────────────────
  {
    title: 'Vue.js 3 Complete Course',
    description: 'Learn Vue.js 3 with the Composition API. Build reactive apps, use Vue Router, Pinia state management, and deploy to production.',
    shortDescription: 'Vue 3 — Composition API, Router, Pinia, real apps',
    instructor: 'The Net Ninja', thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600',
    price: 59.99, isFree: false, category: 'Web Development', level: 'Intermediate',
    duration: '8h 00m', rating: 4.7, totalStudents: 11000,
    whatYouLearn: ['Vue 3 Basics','Composition API','Vue Router','Pinia Store','Forms','Deployment'],
    requirements: ['JavaScript ES6+','Basic HTML'],
    modules: [
      { title: 'Vue 3 Basics', order: 1, videos: [
        { title: 'Vue 3 Tutorial for Beginners',            duration: '1:42:32', order:1, isPreview:true,  url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
        { title: 'Reactive Data & Methods',                 duration: '14:00',   order:2, isPreview:true,  url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
        { title: 'Directives: v-if, v-for, v-bind',        duration: '16:00',   order:3, isPreview:false, url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
      ]},
      { title: 'Composition API', order: 2, videos: [
        { title: 'Composition API Setup',                   duration: '18:00',   order:1, isPreview:false, url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
        { title: 'ref, reactive & computed',                duration: '15:00',   order:2, isPreview:false, url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
        { title: 'Components & Props',                      duration: '14:00',   order:3, isPreview:false, url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
      ]},
      { title: 'Router & State', order: 3, videos: [
        { title: 'Vue Router 4 Setup',                      duration: '20:00',   order:1, isPreview:false, url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
        { title: 'Pinia State Management',                  duration: '22:00',   order:2, isPreview:false, url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
        { title: 'Build a Job Board App (Project)',         duration: '2:00:00', order:3, isPreview:false, url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
        { title: 'Deploy Vue App to Netlify',               duration: '15:00',   order:4, isPreview:false, url: yt('YrxBCBibVo0'), videoUrl: yt('YrxBCBibVo0') },
      ]},
    ]
  },

  // ── 11. NEXT.JS ─────────────────────────────────────────
  {
    title: 'Next.js 14 Full Course',
    description: 'Build production-ready apps with Next.js 14. App Router, Server Components, Server Actions, data fetching, authentication, and deployment.',
    shortDescription: 'Next.js 14 — App Router, SSR, auth, and deployment',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=600',
    price: 84.99, isFree: false, category: 'Web Development', level: 'Advanced',
    duration: '9h 00m', rating: 4.8, totalStudents: 19000,
    whatYouLearn: ['App Router','Server Components','Server Actions','Data Fetching','NextAuth','Deployment'],
    requirements: ['React knowledge','Node.js installed'],
    modules: [
      { title: 'Next.js Foundations', order: 1, videos: [
        { title: 'Next.js 14 Crash Course',                 duration: '1:30:00', order:1, isPreview:true,  url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
        { title: 'Pages & Routing',                         duration: '14:00',   order:2, isPreview:true,  url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
        { title: 'Layouts & Templates',                     duration: '12:00',   order:3, isPreview:false, url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
      ]},
      { title: 'Data & Server', order: 2, videos: [
        { title: 'Server vs Client Components',             duration: '16:00',   order:1, isPreview:false, url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
        { title: 'Data Fetching Patterns',                  duration: '20:00',   order:2, isPreview:false, url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
        { title: 'Server Actions & Mutations',              duration: '18:00',   order:3, isPreview:false, url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
      ]},
      { title: 'Auth & Deploy', order: 3, videos: [
        { title: 'NextAuth.js Authentication',              duration: '35:00',   order:1, isPreview:false, url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
        { title: 'Prisma + PostgreSQL',                     duration: '30:00',   order:2, isPreview:false, url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
        { title: 'Build a Full App (Project)',              duration: '2:00:00', order:3, isPreview:false, url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
        { title: 'Deploy to Vercel',                        duration: '15:00',   order:4, isPreview:false, url: yt('ZVnjOPwW4ZA'), videoUrl: yt('ZVnjOPwW4ZA') },
      ]},
    ]
  },

  // ── 12. UI/UX DESIGN ───────────────────────────────────
  {
    title: 'UI/UX Design Masterclass',
    description: 'Learn professional UI/UX design from scratch. Color theory, typography, Figma, design systems, prototyping, and design two real-world projects.',
    shortDescription: 'UI/UX + Figma — theory to real projects',
    instructor: 'DesignCourse', thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600',
    price: 59.99, isFree: false, category: 'Design', level: 'Beginner',
    duration: '12h 00m', rating: 4.8, totalStudents: 21000,
    whatYouLearn: ['Design Principles','Color Theory','Typography','Figma','Prototyping','Component Systems'],
    requirements: ['No design experience','Free Figma account'],
    modules: [
      { title: 'Design Theory', order: 1, videos: [
        { title: 'UI Design for Beginners',                 duration: '1:21:32', order:1, isPreview:true,  url: yt('c9Wg6Cb_YlU'), videoUrl: yt('c9Wg6Cb_YlU') },
        { title: 'Color Theory for UI',                     duration: '15:00',   order:2, isPreview:true,  url: yt('AvgCkHrcj90'), videoUrl: yt('AvgCkHrcj90') },
        { title: 'Typography & Font Pairing',               duration: '12:00',   order:3, isPreview:false, url: yt('QrNi9FmdlxY'), videoUrl: yt('QrNi9FmdlxY') },
        { title: 'Spacing & Layout Grids',                  duration: '14:00',   order:4, isPreview:false, url: yt('YiLUYf4HDh4'), videoUrl: yt('YiLUYf4HDh4') },
      ]},
      { title: 'Figma Masterclass', order: 2, videos: [
        { title: 'Figma Full Tutorial',                     duration: '2:00:00', order:1, isPreview:false, url: yt('FTFaQWZBqQ8'), videoUrl: yt('FTFaQWZBqQ8') },
        { title: 'Auto Layout & Components',                duration: '25:00',   order:2, isPreview:false, url: yt('3q3FV65ZrUs'), videoUrl: yt('3q3FV65ZrUs') },
        { title: 'Prototyping & Animations',                duration: '18:00',   order:3, isPreview:false, url: yt('A0aiWqc1hOQ'), videoUrl: yt('A0aiWqc1hOQ') },
      ]},
      { title: 'Real Projects', order: 3, videos: [
        { title: 'Design a Mobile App UI',                  duration: '45:00',   order:1, isPreview:false, url: yt('195RY7jCuZg'), videoUrl: yt('195RY7jCuZg') },
        { title: 'Design a SaaS Dashboard',                 duration: '38:00',   order:2, isPreview:false, url: yt('qiW2qKVGT6E'), videoUrl: yt('qiW2qKVGT6E') },
        { title: 'Developer Handoff Best Practices',        duration: '16:00',   order:3, isPreview:false, url: yt('FTFaQWZBqQ8'), videoUrl: yt('FTFaQWZBqQ8') },
      ]},
    ]
  },

  // ── 13. TAILWIND CSS ───────────────────────────────────
  {
    title: 'Tailwind CSS From Scratch',
    description: 'Master Tailwind CSS utility-first design. Build beautiful responsive layouts, custom components, and a full landing page project.',
    shortDescription: 'Tailwind CSS — utility-first styling mastery',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600',
    price: 0, isFree: true, category: 'Web Development', level: 'Beginner',
    duration: '4h 30m', rating: 4.7, totalStudents: 28000,
    whatYouLearn: ['Utility Classes','Flexbox & Grid','Responsive Design','Custom Theme','Components','Dark Mode'],
    requirements: ['Basic HTML & CSS'],
    modules: [
      { title: 'Tailwind Basics', order: 1, videos: [
        { title: 'Tailwind CSS Crash Course',               duration: '1:49:23', order:1, isPreview:true,  url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
        { title: 'Spacing, Colors & Typography',            duration: '18:00',   order:2, isPreview:true,  url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
        { title: 'Flexbox with Tailwind',                   duration: '14:00',   order:3, isPreview:false, url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
      ]},
      { title: 'Layout & Responsive', order: 2, videos: [
        { title: 'Grid Layout with Tailwind',               duration: '16:00',   order:1, isPreview:false, url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
        { title: 'Responsive Breakpoints',                  duration: '13:00',   order:2, isPreview:false, url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
        { title: 'Dark Mode',                               duration: '10:00',   order:3, isPreview:false, url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
      ]},
      { title: 'Project', order: 3, videos: [
        { title: 'Custom Theme & Config',                   duration: '16:00',   order:1, isPreview:false, url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
        { title: 'Build a Landing Page (Project)',          duration: '1:30:00', order:2, isPreview:false, url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
        { title: 'Tailwind + React / Vite',                 duration: '20:00',   order:3, isPreview:false, url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
        { title: 'Deploy & Optimize',                       duration: '14:00',   order:4, isPreview:false, url: yt('dFgzHOX84xQ'), videoUrl: yt('dFgzHOX84xQ') },
      ]},
    ]
  },

  // ── 14. GIT & GITHUB ───────────────────────────────────
  {
    title: 'Git & GitHub Complete Guide',
    description: 'Master version control with Git and GitHub. Commits, branches, merging, rebasing, pull requests, and collaboration workflows for real teams.',
    shortDescription: 'Git + GitHub — version control & collaboration',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600',
    price: 29.99, isFree: false, category: 'DevOps', level: 'Beginner',
    duration: '3h 30m', rating: 4.8, totalStudents: 45000,
    whatYouLearn: ['Git Basics','Branching & Merging','GitHub','Pull Requests','Rebase','CI/CD Basics'],
    requirements: ['Any OS','Terminal basics'],
    modules: [
      { title: 'Git Basics', order: 1, videos: [
        { title: 'Git & GitHub Crash Course',               duration: '1:08:29', order:1, isPreview:true,  url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
        { title: 'Init, Add, Commit & Log',                 duration: '14:00',   order:2, isPreview:true,  url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
        { title: '.gitignore & Remote Repos',               duration: '10:00',   order:3, isPreview:false, url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
      ]},
      { title: 'Branching & Merging', order: 2, videos: [
        { title: 'Branches & Checkout',                     duration: '16:00',   order:1, isPreview:false, url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
        { title: 'Merging & Conflicts',                     duration: '14:00',   order:2, isPreview:false, url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
        { title: 'Rebase & Cherry-pick',                    duration: '18:00',   order:3, isPreview:false, url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
      ]},
      { title: 'GitHub & Teams', order: 3, videos: [
        { title: 'Pull Requests & Code Review',             duration: '14:00',   order:1, isPreview:false, url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
        { title: 'GitHub Actions CI/CD',                    duration: '22:00',   order:2, isPreview:false, url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
        { title: 'Git Flow & Team Workflows',               duration: '16:00',   order:3, isPreview:false, url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
        { title: 'Open Source Contribution Guide',          duration: '12:00',   order:4, isPreview:false, url: yt('SWYqp7iY_Tc'), videoUrl: yt('SWYqp7iY_Tc') },
      ]},
    ]
  },

  // ── 15. DOCKER ─────────────────────────────────────────
  {
    title: 'Docker & Kubernetes for Developers',
    description: 'Containerize your apps with Docker, manage multi-container setups with Docker Compose, and orchestrate with Kubernetes. Essential DevOps skills.',
    shortDescription: 'Docker + Kubernetes — containerization for developers',
    instructor: 'TechWorld with Nana', thumbnail: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=600',
    price: 89.99, isFree: false, category: 'DevOps', level: 'Intermediate',
    duration: '10h 00m', rating: 4.8, totalStudents: 13000,
    whatYouLearn: ['Docker Images','Containers','Dockerfile','Docker Compose','Kubernetes Basics','Helm Charts'],
    requirements: ['Basic Linux','Any programming language'],
    modules: [
      { title: 'Docker Fundamentals', order: 1, videos: [
        { title: 'Docker Tutorial for Beginners',           duration: '2:19:00', order:1, isPreview:true,  url: yt('3c-iBn73dDE'), videoUrl: yt('3c-iBn73dDE') },
        { title: 'Images & Containers',                     duration: '18:00',   order:2, isPreview:true,  url: yt('3c-iBn73dDE'), videoUrl: yt('3c-iBn73dDE') },
        { title: 'Writing a Dockerfile',                    duration: '16:00',   order:3, isPreview:false, url: yt('3c-iBn73dDE'), videoUrl: yt('3c-iBn73dDE') },
      ]},
      { title: 'Docker Compose', order: 2, videos: [
        { title: 'Docker Compose Tutorial',                 duration: '1:56:00', order:1, isPreview:false, url: yt('HG6yIjLklys'), videoUrl: yt('HG6yIjLklys') },
        { title: 'Volumes & Networking',                    duration: '22:00',   order:2, isPreview:false, url: yt('HG6yIjLklys'), videoUrl: yt('HG6yIjLklys') },
        { title: 'Multi-Container App Setup',               duration: '28:00',   order:3, isPreview:false, url: yt('HG6yIjLklys'), videoUrl: yt('HG6yIjLklys') },
      ]},
      { title: 'Kubernetes', order: 3, videos: [
        { title: 'Kubernetes Tutorial for Beginners',       duration: '3:26:00', order:1, isPreview:false, url: yt('X48VuDVv0do'), videoUrl: yt('X48VuDVv0do') },
        { title: 'Pods, Deployments & Services',           duration: '30:00',   order:2, isPreview:false, url: yt('X48VuDVv0do'), videoUrl: yt('X48VuDVv0do') },
        { title: 'ConfigMaps & Secrets',                    duration: '22:00',   order:3, isPreview:false, url: yt('X48VuDVv0do'), videoUrl: yt('X48VuDVv0do') },
        { title: 'Deploy App to K8s Cluster',               duration: '35:00',   order:4, isPreview:false, url: yt('X48VuDVv0do'), videoUrl: yt('X48VuDVv0do') },
      ]},
    ]
  },

  // ── 16. AWS ─────────────────────────────────────────────
  {
    title: 'AWS Cloud Practitioner Bootcamp',
    description: 'Prepare for AWS Cloud Practitioner certification. EC2, S3, RDS, Lambda, IAM, VPC, and cloud architecture fundamentals with hands-on labs.',
    shortDescription: 'AWS Cloud Practitioner — certify with confidence',
    instructor: 'freeCodeCamp', thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600',
    price: 99.99, isFree: false, category: 'Cloud', level: 'Beginner',
    duration: '14h 00m', rating: 4.7, totalStudents: 27000,
    whatYouLearn: ['AWS Core Services','EC2 & S3','IAM & Security','RDS & DynamoDB','Lambda','Pricing & Billing'],
    requirements: ['No prior cloud experience'],
    modules: [
      { title: 'Cloud Foundations', order: 1, videos: [
        { title: 'AWS Certified Cloud Practitioner Full Course', duration: '13:58:00', order:1, isPreview:true,  url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
        { title: 'Cloud Concepts & AWS Global Infra',       duration: '20:00',   order:2, isPreview:true,  url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
        { title: 'IAM — Users, Groups & Policies',         duration: '18:00',   order:3, isPreview:false, url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
      ]},
      { title: 'Core Services', order: 2, videos: [
        { title: 'EC2 & Elastic Load Balancing',            duration: '28:00',   order:1, isPreview:false, url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
        { title: 'S3 & CloudFront',                         duration: '22:00',   order:2, isPreview:false, url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
        { title: 'RDS & DynamoDB',                          duration: '24:00',   order:3, isPreview:false, url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
        { title: 'Lambda & Serverless',                     duration: '20:00',   order:4, isPreview:false, url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
      ]},
      { title: 'Architecture & Billing', order: 3, videos: [
        { title: 'VPC & Security Groups',                   duration: '26:00',   order:1, isPreview:false, url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
        { title: 'AWS Pricing & Cost Explorer',             duration: '16:00',   order:2, isPreview:false, url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
        { title: 'Well-Architected Framework',              duration: '18:00',   order:3, isPreview:false, url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
        { title: 'Practice Exam Review',                    duration: '30:00',   order:4, isPreview:false, url: yt('SOTamWNgDKc'), videoUrl: yt('SOTamWNgDKc') },
      ]},
    ]
  },

  // ── 17. SQL ─────────────────────────────────────────────
  {
    title: 'SQL & Database Design Complete Course',
    description: 'Master SQL from basics to advanced. SELECT, JOINs, subqueries, window functions, stored procedures, and database design principles.',
    shortDescription: 'SQL — from SELECT to advanced queries & DB design',
    instructor: 'Bro Code', thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600',
    price: 44.99, isFree: false, category: 'Database', level: 'Beginner',
    duration: '6h 30m', rating: 4.8, totalStudents: 19000,
    whatYouLearn: ['SELECT & WHERE','JOINs','Aggregations','Subqueries','Window Functions','Database Design'],
    requirements: ['No prior database experience'],
    modules: [
      { title: 'SQL Basics', order: 1, videos: [
        { title: 'SQL Full Course for Beginners',           duration: '4:20:00', order:1, isPreview:true,  url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
        { title: 'CREATE, INSERT & SELECT',                 duration: '16:00',   order:2, isPreview:true,  url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
        { title: 'WHERE, AND, OR & NOT',                    duration: '12:00',   order:3, isPreview:false, url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
      ]},
      { title: 'Intermediate SQL', order: 2, videos: [
        { title: 'JOINs: INNER, LEFT, RIGHT, FULL',        duration: '22:00',   order:1, isPreview:false, url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
        { title: 'GROUP BY & Aggregate Functions',          duration: '14:00',   order:2, isPreview:false, url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
        { title: 'Subqueries & CTEs',                       duration: '18:00',   order:3, isPreview:false, url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
      ]},
      { title: 'Advanced SQL', order: 3, videos: [
        { title: 'Window Functions',                        duration: '22:00',   order:1, isPreview:false, url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
        { title: 'Stored Procedures & Triggers',            duration: '20:00',   order:2, isPreview:false, url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
        { title: 'Indexes & Query Optimisation',            duration: '18:00',   order:3, isPreview:false, url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
        { title: 'Database Design & Normalisation',         duration: '24:00',   order:4, isPreview:false, url: yt('5OdVJbNCSso'), videoUrl: yt('5OdVJbNCSso') },
      ]},
    ]
  },

  // ── 18. DJANGO ─────────────────────────────────────────
  {
    title: 'Django Web Framework Full Course',
    description: 'Build production-ready web apps with Django. Models, views, templates, REST API with Django REST Framework, authentication, and deployment.',
    shortDescription: 'Django — models, views, REST API & deployment',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600',
    price: 69.99, isFree: false, category: 'Backend', level: 'Intermediate',
    duration: '8h 00m', rating: 4.7, totalStudents: 14000,
    whatYouLearn: ['MVT Architecture','Models & ORM','Class-Based Views','Django REST Framework','Auth','Deployment'],
    requirements: ['Python basics','Basic HTML'],
    modules: [
      { title: 'Django Fundamentals', order: 1, videos: [
        { title: 'Django Crash Course',                     duration: '1:11:44', order:1, isPreview:true,  url: yt('e1IyzVyrLSU'), videoUrl: yt('e1IyzVyrLSU') },
        { title: 'Models & Database Migrations',            duration: '18:00',   order:2, isPreview:true,  url: yt('e1IyzVyrLSU'), videoUrl: yt('e1IyzVyrLSU') },
        { title: 'URL Routing & Views',                     duration: '14:00',   order:3, isPreview:false, url: yt('e1IyzVyrLSU'), videoUrl: yt('e1IyzVyrLSU') },
      ]},
      { title: 'Templates & Forms', order: 2, videos: [
        { title: 'Django Templates & Static Files',         duration: '18:00',   order:1, isPreview:false, url: yt('e1IyzVyrLSU'), videoUrl: yt('e1IyzVyrLSU') },
        { title: 'Forms & ModelForms',                      duration: '16:00',   order:2, isPreview:false, url: yt('e1IyzVyrLSU'), videoUrl: yt('e1IyzVyrLSU') },
        { title: 'User Authentication',                     duration: '22:00',   order:3, isPreview:false, url: yt('e1IyzVyrLSU'), videoUrl: yt('e1IyzVyrLSU') },
      ]},
      { title: 'DRF & Deploy', order: 3, videos: [
        { title: 'Django REST Framework Tutorial',          duration: '2:22:00', order:1, isPreview:false, url: yt('c708Nf0cHrs'), videoUrl: yt('c708Nf0cHrs') },
        { title: 'Serializers & Viewsets',                  duration: '24:00',   order:2, isPreview:false, url: yt('c708Nf0cHrs'), videoUrl: yt('c708Nf0cHrs') },
        { title: 'JWT Auth with SimpleJWT',                 duration: '20:00',   order:3, isPreview:false, url: yt('c708Nf0cHrs'), videoUrl: yt('c708Nf0cHrs') },
        { title: 'Deploy Django to Railway',                duration: '22:00',   order:4, isPreview:false, url: yt('e1IyzVyrLSU'), videoUrl: yt('e1IyzVyrLSU') },
      ]},
    ]
  },

  // ── 19. FLUTTER ─────────────────────────────────────────
  {
    title: 'Flutter & Dart Mobile Dev Complete Course',
    description: 'Build beautiful iOS and Android apps with Flutter. Widgets, state management with Provider/Riverpod, Firebase, and publish to app stores.',
    shortDescription: 'Flutter — build iOS & Android apps from scratch',
    instructor: 'The Net Ninja', thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600',
    price: 74.99, isFree: false, category: 'Mobile Development', level: 'Beginner',
    duration: '11h 00m', rating: 4.8, totalStudents: 16000,
    whatYouLearn: ['Dart Basics','Flutter Widgets','Navigation','State Management','Firebase','App Store Deploy'],
    requirements: ['No mobile experience','Mac or Windows'],
    modules: [
      { title: 'Dart & Flutter Basics', order: 1, videos: [
        { title: 'Flutter Tutorial for Beginners',          duration: '3:49:43', order:1, isPreview:true,  url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
        { title: 'Dart Variables & Functions',              duration: '18:00',   order:2, isPreview:true,  url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
        { title: 'Stateless vs Stateful Widgets',           duration: '16:00',   order:3, isPreview:false, url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
      ]},
      { title: 'UI & Navigation', order: 2, videos: [
        { title: 'Layouts: Row, Column, Stack',             duration: '20:00',   order:1, isPreview:false, url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
        { title: 'Navigation & Routing',                    duration: '18:00',   order:2, isPreview:false, url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
        { title: 'Forms & Input Widgets',                   duration: '14:00',   order:3, isPreview:false, url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
      ]},
      { title: 'State & Firebase', order: 3, videos: [
        { title: 'Provider State Management',               duration: '28:00',   order:1, isPreview:false, url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
        { title: 'Firebase Auth & Firestore',               duration: '40:00',   order:2, isPreview:false, url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
        { title: 'Build a Chat App (Project)',              duration: '2:00:00', order:3, isPreview:false, url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
        { title: 'Publish to Play Store & App Store',       duration: '25:00',   order:4, isPreview:false, url: yt('1ukSR1GRtMU'), videoUrl: yt('1ukSR1GRtMU') },
      ]},
    ]
  },

  // ── 20. MACHINE LEARNING ───────────────────────────────
  {
    title: 'Machine Learning with Python',
    description: 'Learn machine learning algorithms from scratch. Supervised, unsupervised, and deep learning with TensorFlow. Build models that solve real problems.',
    shortDescription: 'ML — algorithms, TensorFlow & real projects',
    instructor: 'freeCodeCamp', thumbnail: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600',
    price: 94.99, isFree: false, category: 'Data Science', level: 'Intermediate',
    duration: '12h 00m', rating: 4.8, totalStudents: 32000,
    whatYouLearn: ['Supervised Learning','Decision Trees','Neural Networks','TensorFlow','CNNs','Model Deployment'],
    requirements: ['Python & NumPy basics'],
    modules: [
      { title: 'ML Foundations', order: 1, videos: [
        { title: 'Machine Learning for Everybody',          duration: '3:53:00', order:1, isPreview:true,  url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
        { title: 'Linear & Logistic Regression',            duration: '30:00',   order:2, isPreview:true,  url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
        { title: 'Decision Trees & Random Forests',         duration: '28:00',   order:3, isPreview:false, url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
      ]},
      { title: 'Neural Networks', order: 2, videos: [
        { title: 'Neural Networks from Scratch',            duration: '35:00',   order:1, isPreview:false, url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
        { title: 'TensorFlow & Keras Intro',                duration: '40:00',   order:2, isPreview:false, url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
        { title: 'CNNs for Image Classification',          duration: '38:00',   order:3, isPreview:false, url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
      ]},
      { title: 'Projects & Deploy', order: 3, videos: [
        { title: 'NLP Text Classification',                 duration: '32:00',   order:1, isPreview:false, url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
        { title: 'Recommender System',                      duration: '28:00',   order:2, isPreview:false, url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
        { title: 'Deploy ML Model with Flask',              duration: '30:00',   order:3, isPreview:false, url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
        { title: 'Capstone Project Review',                 duration: '22:00',   order:4, isPreview:false, url: yt('i_LwzRVP7bg'), videoUrl: yt('i_LwzRVP7bg') },
      ]},
    ]
  },

  // ── 21. JAVA ────────────────────────────────────────────
  {
    title: 'Java Programming Masterclass',
    description: 'Learn Java from the ground up. OOP, data structures, Java 17 features, Spring Boot basics, and build a complete CRUD application.',
    shortDescription: 'Java — OOP, data structures & Spring Boot intro',
    instructor: 'Bro Code', thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600',
    price: 54.99, isFree: false, category: 'Programming', level: 'Beginner',
    duration: '10h 00m', rating: 4.7, totalStudents: 18000,
    whatYouLearn: ['Java Syntax','OOP','Collections','Generics','Streams & Lambdas','Spring Boot Intro'],
    requirements: ['Any OS','JDK (free)'],
    modules: [
      { title: 'Java Basics', order: 1, videos: [
        { title: 'Java Full Course for Beginners',          duration: '8:22:00', order:1, isPreview:true,  url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
        { title: 'Variables, Types & Operators',            duration: '16:00',   order:2, isPreview:true,  url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
        { title: 'Control Flow & Loops',                    duration: '18:00',   order:3, isPreview:false, url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
      ]},
      { title: 'OOP in Java', order: 2, videos: [
        { title: 'Classes, Objects & Constructors',         duration: '20:00',   order:1, isPreview:false, url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
        { title: 'Inheritance & Polymorphism',              duration: '18:00',   order:2, isPreview:false, url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
        { title: 'Interfaces & Abstract Classes',           duration: '16:00',   order:3, isPreview:false, url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
      ]},
      { title: 'Advanced Java', order: 3, videos: [
        { title: 'Collections: List, Map, Set',             duration: '22:00',   order:1, isPreview:false, url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
        { title: 'Streams & Lambda Expressions',            duration: '20:00',   order:2, isPreview:false, url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
        { title: 'Exception Handling',                      duration: '14:00',   order:3, isPreview:false, url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
        { title: 'Spring Boot REST API Project',            duration: '50:00',   order:4, isPreview:false, url: yt('xk4_1vDrzzo'), videoUrl: yt('xk4_1vDrzzo') },
      ]},
    ]
  },

  // ── 22. CSS ANIMATIONS ─────────────────────────────────
  {
    title: 'CSS Animations & Transitions Masterclass',
    description: 'Create stunning web animations with pure CSS. Keyframes, transitions, transforms, scroll animations, and CSS custom properties for dynamic UIs.',
    shortDescription: 'CSS animations — keyframes, transitions & scroll effects',
    instructor: 'Kevin Powell', thumbnail: 'https://images.unsplash.com/photo-1550439062-609e1531270e?w=600',
    price: 39.99, isFree: false, category: 'Web Development', level: 'Intermediate',
    duration: '5h 00m', rating: 4.9, totalStudents: 12000,
    whatYouLearn: ['CSS Transitions','Keyframe Animations','Transforms','Custom Properties','Scroll Effects','Performance'],
    requirements: ['HTML & CSS basics'],
    modules: [
      { title: 'Transitions & Transforms', order: 1, videos: [
        { title: 'CSS Transitions Deep Dive',               duration: '32:00',   order:1, isPreview:true,  url: yt('YszOIzQp31g'), videoUrl: yt('YszOIzQp31g') },
        { title: '2D & 3D Transforms',                      duration: '28:00',   order:2, isPreview:true,  url: yt('YszOIzQp31g'), videoUrl: yt('YszOIzQp31g') },
        { title: 'Hover Effects & Micro-interactions',      duration: '24:00',   order:3, isPreview:false, url: yt('YszOIzQp31g'), videoUrl: yt('YszOIzQp31g') },
      ]},
      { title: 'Keyframe Animations', order: 2, videos: [
        { title: '@keyframes Deep Dive',                    duration: '30:00',   order:1, isPreview:false, url: yt('f1WMjDx4snI'), videoUrl: yt('f1WMjDx4snI') },
        { title: 'Animation Properties & Timing',           duration: '22:00',   order:2, isPreview:false, url: yt('f1WMjDx4snI'), videoUrl: yt('f1WMjDx4snI') },
        { title: 'Loading Spinners & Skeleton Screens',     duration: '26:00',   order:3, isPreview:false, url: yt('f1WMjDx4snI'), videoUrl: yt('f1WMjDx4snI') },
      ]},
      { title: 'Advanced Effects', order: 3, videos: [
        { title: 'Scroll-Driven Animations',                duration: '28:00',   order:1, isPreview:false, url: yt('UmzFk68Bwdk'), videoUrl: yt('UmzFk68Bwdk') },
        { title: 'CSS Variables for Dynamic Themes',        duration: '20:00',   order:2, isPreview:false, url: yt('UmzFk68Bwdk'), videoUrl: yt('UmzFk68Bwdk') },
        { title: 'Build an Animated Landing Page',          duration: '50:00',   order:3, isPreview:false, url: yt('UmzFk68Bwdk'), videoUrl: yt('UmzFk68Bwdk') },
        { title: 'Performance & will-change',               duration: '16:00',   order:4, isPreview:false, url: yt('UmzFk68Bwdk'), videoUrl: yt('UmzFk68Bwdk') },
      ]},
    ]
  },

  // ── 23. GRAPHQL ─────────────────────────────────────────
  {
    title: 'GraphQL with Node.js & React',
    description: 'Build and consume GraphQL APIs. Queries, mutations, subscriptions, Apollo Server, Apollo Client, and integrate with a React frontend.',
    shortDescription: 'GraphQL — Apollo Server + Apollo Client in React',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600',
    price: 64.99, isFree: false, category: 'Backend', level: 'Intermediate',
    duration: '7h 00m', rating: 4.7, totalStudents: 8000,
    whatYouLearn: ['GraphQL Basics','Queries & Mutations','Resolvers','Apollo Server','Apollo Client','Subscriptions'],
    requirements: ['Node.js & React knowledge'],
    modules: [
      { title: 'GraphQL Fundamentals', order: 1, videos: [
        { title: 'GraphQL Full Course',                     duration: '4:03:00', order:1, isPreview:true,  url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
        { title: 'Schemas, Types & Queries',                duration: '20:00',   order:2, isPreview:true,  url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
        { title: 'Mutations & Input Types',                 duration: '18:00',   order:3, isPreview:false, url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
      ]},
      { title: 'Apollo Server', order: 2, videos: [
        { title: 'Apollo Server 4 Setup',                   duration: '22:00',   order:1, isPreview:false, url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
        { title: 'Resolvers & DataSources',                 duration: '24:00',   order:2, isPreview:false, url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
        { title: 'Auth with Context',                       duration: '20:00',   order:3, isPreview:false, url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
      ]},
      { title: 'Apollo Client', order: 3, videos: [
        { title: 'Apollo Client in React',                  duration: '28:00',   order:1, isPreview:false, url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
        { title: 'useQuery & useMutation Hooks',            duration: '22:00',   order:2, isPreview:false, url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
        { title: 'Subscriptions & Real-time Data',          duration: '26:00',   order:3, isPreview:false, url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
        { title: 'Build a Full-Stack GraphQL App',          duration: '1:00:00', order:4, isPreview:false, url: yt('ed8SzALpx1k'), videoUrl: yt('ed8SzALpx1k') },
      ]},
    ]
  },

  // ── 24. CYBERSECURITY ──────────────────────────────────
  {
    title: 'Ethical Hacking & Cybersecurity Bootcamp',
    description: 'Learn ethical hacking from scratch. Network scanning, vulnerability assessment, web app security, penetration testing, and CEH/OSCP prep.',
    shortDescription: 'Ethical hacking — pen testing, web security & networks',
    instructor: 'freeCodeCamp', thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600',
    price: 109.99, isFree: false, category: 'Cybersecurity', level: 'Intermediate',
    duration: '15h 00m', rating: 4.7, totalStudents: 11000,
    whatYouLearn: ['Linux Basics','Network Scanning','Nmap & Wireshark','Web Vulnerabilities','SQL Injection','CTF Skills'],
    requirements: ['Basic computer knowledge','Kali Linux (free)'],
    modules: [
      { title: 'Foundations', order: 1, videos: [
        { title: 'Ethical Hacking Full Course',             duration: '15:00:00',order:1, isPreview:true,  url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
        { title: 'Linux for Hackers',                       duration: '35:00',   order:2, isPreview:true,  url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
        { title: 'Networking Fundamentals',                 duration: '40:00',   order:3, isPreview:false, url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
      ]},
      { title: 'Reconnaissance & Scanning', order: 2, videos: [
        { title: 'Nmap Port Scanning',                      duration: '28:00',   order:1, isPreview:false, url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
        { title: 'Wireshark Packet Analysis',               duration: '30:00',   order:2, isPreview:false, url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
        { title: 'OSINT & Footprinting',                    duration: '25:00',   order:3, isPreview:false, url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
      ]},
      { title: 'Web & Exploitation', order: 3, videos: [
        { title: 'OWASP Top 10 Explained',                  duration: '35:00',   order:1, isPreview:false, url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
        { title: 'SQL Injection & XSS',                     duration: '30:00',   order:2, isPreview:false, url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
        { title: 'Metasploit Framework',                    duration: '32:00',   order:3, isPreview:false, url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
        { title: 'CTF Challenge Walkthrough',               duration: '28:00',   order:4, isPreview:false, url: yt('3Kq1MIfTWCE'), videoUrl: yt('3Kq1MIfTWCE') },
      ]},
    ]
  },

  // ── 25. RUST ────────────────────────────────────────────
  {
    title: 'Rust Programming Language',
    description: 'Learn Rust — the systems programming language loved by developers. Ownership, borrowing, lifetimes, concurrency, and building CLI tools.',
    shortDescription: 'Rust — ownership, memory safety & systems programming',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600',
    price: 59.99, isFree: false, category: 'Programming', level: 'Intermediate',
    duration: '8h 00m', rating: 4.8, totalStudents: 7000,
    whatYouLearn: ['Ownership & Borrowing','Structs & Enums','Error Handling','Traits','Concurrency','CLI Projects'],
    requirements: ['Programming experience in any language'],
    modules: [
      { title: 'Rust Basics', order: 1, videos: [
        { title: 'Rust Programming Full Course',            duration: '2:44:50', order:1, isPreview:true,  url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
        { title: 'Variables, Types & Functions',            duration: '18:00',   order:2, isPreview:true,  url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
        { title: 'Ownership & Borrowing',                   duration: '22:00',   order:3, isPreview:false, url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
      ]},
      { title: 'Data Structures', order: 2, videos: [
        { title: 'Structs & Methods',                       duration: '18:00',   order:1, isPreview:false, url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
        { title: 'Enums & Pattern Matching',                duration: '16:00',   order:2, isPreview:false, url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
        { title: 'Error Handling with Result & Option',     duration: '20:00',   order:3, isPreview:false, url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
      ]},
      { title: 'Advanced Rust', order: 3, videos: [
        { title: 'Traits & Generics',                       duration: '22:00',   order:1, isPreview:false, url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
        { title: 'Closures & Iterators',                    duration: '18:00',   order:2, isPreview:false, url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
        { title: 'Concurrency & Threads',                   duration: '24:00',   order:3, isPreview:false, url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
        { title: 'Build a CLI Tool (Project)',              duration: '35:00',   order:4, isPreview:false, url: yt('ygL_xcavzQ4'), videoUrl: yt('ygL_xcavzQ4') },
      ]},
    ]
  },

  // ── 26. RESPONSIVE WEB DESIGN ──────────────────────────
  {
    title: 'Responsive Web Design Bootcamp',
    description: 'Build fully responsive websites from scratch. HTML5, CSS3, Flexbox, CSS Grid, media queries, and a complete portfolio-worthy project.',
    shortDescription: 'Responsive design — Flexbox, Grid & real projects',
    instructor: 'Kevin Powell', thumbnail: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600',
    price: 0, isFree: true, category: 'Web Development', level: 'Beginner',
    duration: '6h 00m', rating: 4.9, totalStudents: 38000,
    whatYouLearn: ['HTML5 Semantics','CSS Fundamentals','Flexbox','CSS Grid','Media Queries','Accessibility'],
    requirements: ['No prior web experience'],
    modules: [
      { title: 'HTML & CSS Basics', order: 1, videos: [
        { title: 'HTML for Beginners',                      duration: '1:00:00', order:1, isPreview:true,  url: yt('qz0aGYrrlhU'), videoUrl: yt('qz0aGYrrlhU') },
        { title: 'CSS for Beginners',                       duration: '1:25:00', order:2, isPreview:true,  url: yt('yfoY53QXEnI'), videoUrl: yt('yfoY53QXEnI') },
        { title: 'The Box Model Explained',                 duration: '20:00',   order:3, isPreview:false, url: yt('rIO5326FgPE'), videoUrl: yt('rIO5326FgPE') },
      ]},
      { title: 'Flexbox & Grid', order: 2, videos: [
        { title: 'CSS Flexbox Tutorial',                    duration: '35:00',   order:1, isPreview:false, url: yt('JJSoEo8JSnc'), videoUrl: yt('JJSoEo8JSnc') },
        { title: 'CSS Grid Tutorial',                       duration: '45:00',   order:2, isPreview:false, url: yt('0xMQfnTU6oo'), videoUrl: yt('0xMQfnTU6oo') },
        { title: 'Responsive Layout Patterns',              duration: '28:00',   order:3, isPreview:false, url: yt('srvUrASNj0s'), videoUrl: yt('srvUrASNj0s') },
      ]},
      { title: 'Complete Project', order: 3, videos: [
        { title: 'Media Queries & Breakpoints',             duration: '24:00',   order:1, isPreview:false, url: yt('K24lUqcT0Ms'), videoUrl: yt('K24lUqcT0Ms') },
        { title: 'CSS Custom Properties',                   duration: '20:00',   order:2, isPreview:false, url: yt('PHO6TBq_auI'), videoUrl: yt('PHO6TBq_auI') },
        { title: 'Build a Portfolio Website',               duration: '1:30:00', order:3, isPreview:false, url: yt('_xkSvufmjEs'), videoUrl: yt('_xkSvufmjEs') },
        { title: 'Accessibility Best Practices',            duration: '18:00',   order:4, isPreview:false, url: yt('1A6SrPwmGpg'), videoUrl: yt('1A6SrPwmGpg') },
      ]},
    ]
  },

  // ── 27. REACT NATIVE ───────────────────────────────────
  {
    title: 'React Native — Build Mobile Apps',
    description: 'Build cross-platform iOS and Android apps with React Native. Navigation, styling, state with Redux, REST APIs, Firebase, and app store release.',
    shortDescription: 'React Native — iOS + Android from one codebase',
    instructor: 'Traversy Media', thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600',
    price: 79.99, isFree: false, category: 'Mobile Development', level: 'Intermediate',
    duration: '9h 00m', rating: 4.7, totalStudents: 9000,
    whatYouLearn: ['RN Components','StyleSheet','React Navigation','Redux Toolkit','Firebase','Publishing'],
    requirements: ['React.js knowledge','Node.js installed'],
    modules: [
      { title: 'RN Fundamentals', order: 1, videos: [
        { title: 'React Native Crash Course',               duration: '1:00:49', order:1, isPreview:true,  url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
        { title: 'Views, Text & StyleSheet',                duration: '16:00',   order:2, isPreview:true,  url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
        { title: 'FlatList & SectionList',                  duration: '14:00',   order:3, isPreview:false, url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
      ]},
      { title: 'Navigation & State', order: 2, videos: [
        { title: 'React Navigation v6',                     duration: '28:00',   order:1, isPreview:false, url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
        { title: 'Redux Toolkit in RN',                     duration: '30:00',   order:2, isPreview:false, url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
        { title: 'Async Storage & Context',                 duration: '20:00',   order:3, isPreview:false, url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
      ]},
      { title: 'Firebase & Publish', order: 3, videos: [
        { title: 'Firebase Auth & Firestore',               duration: '40:00',   order:1, isPreview:false, url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
        { title: 'Push Notifications',                      duration: '22:00',   order:2, isPreview:false, url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
        { title: 'Build a Delivery App (Project)',          duration: '1:30:00', order:3, isPreview:false, url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
        { title: 'Publish to Play Store & App Store',       duration: '25:00',   order:4, isPreview:false, url: yt('0-S5a0eXPoc'), videoUrl: yt('0-S5a0eXPoc') },
      ]},
    ]
  },

  // ── 28. LINUX ───────────────────────────────────────────
  {
    title: 'Linux Command Line Bootcamp',
    description: 'Master the Linux command line. File system navigation, permissions, shell scripting, processes, networking, and system administration basics.',
    shortDescription: 'Linux CLI — commands, scripting & sysadmin basics',
    instructor: 'freeCodeCamp', thumbnail: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=600',
    price: 34.99, isFree: false, category: 'DevOps', level: 'Beginner',
    duration: '6h 00m', rating: 4.7, totalStudents: 24000,
    whatYouLearn: ['File System','Permissions','Package Managers','Shell Scripting','Processes','SSH & Networking'],
    requirements: ['Any OS (WSL works on Windows)'],
    modules: [
      { title: 'Linux Basics', order: 1, videos: [
        { title: 'Linux Command Line Full Course',          duration: '5:21:00', order:1, isPreview:true,  url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
        { title: 'Navigation: ls, cd, pwd, mkdir',         duration: '16:00',   order:2, isPreview:true,  url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
        { title: 'Files: cp, mv, rm, find',                duration: '14:00',   order:3, isPreview:false, url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
      ]},
      { title: 'Permissions & Processes', order: 2, videos: [
        { title: 'File Permissions & chmod',                duration: '18:00',   order:1, isPreview:false, url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
        { title: 'Users & Groups',                          duration: '16:00',   order:2, isPreview:false, url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
        { title: 'Processes & Job Control',                 duration: '20:00',   order:3, isPreview:false, url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
      ]},
      { title: 'Scripting & Networking', order: 3, videos: [
        { title: 'Bash Scripting for Beginners',            duration: '30:00',   order:1, isPreview:false, url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
        { title: 'Networking: curl, wget, SSH',             duration: '22:00',   order:2, isPreview:false, url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
        { title: 'Package Managers: apt & snap',            duration: '14:00',   order:3, isPreview:false, url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
        { title: 'Cron Jobs & Automation',                  duration: '16:00',   order:4, isPreview:false, url: yt('ZtqBQ68cfJc'), videoUrl: yt('ZtqBQ68cfJc') },
      ]},
    ]
  },

  // ── 29. SUPABASE / FIREBASE ────────────────────────────
  {
    title: 'Firebase & Supabase for Web Developers',
    description: 'Build real-time apps with Firebase and Supabase. Auth, Firestore, Storage, Realtime Database, Row-Level Security, and deploy serverless backends.',
    shortDescription: 'Firebase + Supabase — BaaS for full-stack apps',
    instructor: 'Fireship', thumbnail: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=600',
    price: 49.99, isFree: false, category: 'Backend', level: 'Intermediate',
    duration: '7h 00m', rating: 4.8, totalStudents: 13000,
    whatYouLearn: ['Firebase Auth','Firestore','Firebase Storage','Real-time Updates','Supabase Postgres','Row-Level Security'],
    requirements: ['JavaScript basics','React helpful'],
    modules: [
      { title: 'Firebase Essentials', order: 1, videos: [
        { title: 'Firebase in 100 Seconds',                 duration: '1:48',    order:1, isPreview:true,  url: yt('vAoB4VbhRzM'), videoUrl: yt('vAoB4VbhRzM') },
        { title: 'Firebase Auth: Email & Google',           duration: '28:00',   order:2, isPreview:true,  url: yt('vAoB4VbhRzM'), videoUrl: yt('vAoB4VbhRzM') },
        { title: 'Firestore CRUD Operations',               duration: '30:00',   order:3, isPreview:false, url: yt('vAoB4VbhRzM'), videoUrl: yt('vAoB4VbhRzM') },
      ]},
      { title: 'Storage & Realtime', order: 2, videos: [
        { title: 'Firebase Storage Upload',                 duration: '22:00',   order:1, isPreview:false, url: yt('vAoB4VbhRzM'), videoUrl: yt('vAoB4VbhRzM') },
        { title: 'Realtime Listeners & onSnapshot',         duration: '18:00',   order:2, isPreview:false, url: yt('vAoB4VbhRzM'), videoUrl: yt('vAoB4VbhRzM') },
        { title: 'Security Rules',                          duration: '20:00',   order:3, isPreview:false, url: yt('vAoB4VbhRzM'), videoUrl: yt('vAoB4VbhRzM') },
      ]},
      { title: 'Supabase', order: 3, videos: [
        { title: 'Supabase Crash Course',                   duration: '1:23:00', order:1, isPreview:false, url: yt('dU7GwCOgvNY'), videoUrl: yt('dU7GwCOgvNY') },
        { title: 'Supabase Auth & Policies',                duration: '28:00',   order:2, isPreview:false, url: yt('dU7GwCOgvNY'), videoUrl: yt('dU7GwCOgvNY') },
        { title: 'Supabase Storage & Edge Functions',       duration: '24:00',   order:3, isPreview:false, url: yt('dU7GwCOgvNY'), videoUrl: yt('dU7GwCOgvNY') },
        { title: 'Build a Social App (Project)',            duration: '1:30:00', order:4, isPreview:false, url: yt('dU7GwCOgvNY'), videoUrl: yt('dU7GwCOgvNY') },
      ]},
    ]
  },

  // ── 30. SYSTEM DESIGN ──────────────────────────────────
  {
    title: 'System Design Interview Masterclass',
    description: 'Learn to design scalable systems. Load balancers, caching, databases, microservices, message queues, and real design walkthroughs for top tech companies.',
    shortDescription: 'System design — scalability, caching & microservices',
    instructor: 'freeCodeCamp', thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600',
    price: 119.99, isFree: false, category: 'Computer Science', level: 'Advanced',
    duration: '16h 00m', rating: 4.9, totalStudents: 22000,
    whatYouLearn: ['Scalability Basics','Load Balancing','Caching','Databases at Scale','Microservices','Real Interviews'],
    requirements: ['Backend development experience'],
    modules: [
      { title: 'Foundations', order: 1, videos: [
        { title: 'System Design Full Course',               duration: '4:21:00', order:1, isPreview:true,  url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
        { title: 'Horizontal vs Vertical Scaling',         duration: '18:00',   order:2, isPreview:true,  url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
        { title: 'Load Balancers & Reverse Proxies',        duration: '22:00',   order:3, isPreview:false, url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
      ]},
      { title: 'Databases & Caching', order: 2, videos: [
        { title: 'SQL vs NoSQL at Scale',                   duration: '24:00',   order:1, isPreview:false, url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
        { title: 'Redis Caching Strategies',                duration: '28:00',   order:2, isPreview:false, url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
        { title: 'CDNs & Edge Networks',                    duration: '18:00',   order:3, isPreview:false, url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
        { title: 'Database Sharding & Replication',         duration: '26:00',   order:4, isPreview:false, url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
      ]},
      { title: 'Microservices & Real Designs', order: 3, videos: [
        { title: 'Microservices Architecture',              duration: '30:00',   order:1, isPreview:false, url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
        { title: 'Message Queues: Kafka & RabbitMQ',        duration: '28:00',   order:2, isPreview:false, url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
        { title: 'Design Twitter/X',                        duration: '35:00',   order:3, isPreview:false, url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
        { title: 'Design YouTube / Netflix',                duration: '35:00',   order:4, isPreview:false, url: yt('F2FmTdLtb_4'), videoUrl: yt('F2FmTdLtb_4') },
      ]},
    ]
  },

];

/* ═══════════════════════════════
   RUN
═══════════════════════════════ */
async function seed() {
  await mongoose.connect(URI);
  console.log('✅ Connected to MongoDB');

  await Promise.all([User.deleteMany(), Course.deleteMany(), Module.deleteMany(), Video.deleteMany()]);
  console.log('🗑️  Cleared old data');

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
    console.log(`  ✅ [${String(COURSES.indexOf(cd)+1).padStart(2,'0')}] "${course.title}" — ${v} videos`);
  }

  console.log(`\n🎉 Done! ${COURSES.length} courses · ${totalVids} videos`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Admin:   admin@learnsphere.com / admin123');
  console.log('Student: student@learnsphere.com / student123');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  mongoose.connection.close();
}

seed().catch(err => { console.error('❌ Seed failed:', err.message); process.exit(1); });
