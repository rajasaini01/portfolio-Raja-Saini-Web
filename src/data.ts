import { ProjectType, ExperienceType, SkillCategory } from "./types";

export const projects: ProjectType[] = [
  {
    id: "pollvault",
    title: "PollVault",
    description: "Real-Time Polling System handling 1000+ instant concurrent vote updates.",
    longDescription: "A high-performance real-time polling suite designed for rapid community feedback. Deployed with reactive responsive layouts and optimized backends utilizing WebSockets to handle extreme write spikes securely under heavy concurrency.",
    bullets: [
      "Built polling engine leveraging React.js, Node.js, Express.js, Nest.js, MongoDB, and Socket.io.",
      "Engineered animated real-time graphs and live dials, elevating user interaction metrics by 30%.",
      "Created secure, rate-limited REST API endpoints and successfully processed 1000+ real-time database updates per second.",
      "Integrated JWT validation, prevent-duplicate casting security layers, and offline reconnection buffers."
    ],
    technologies: ["React.js", "Express.js", "Nest.js", "MongoDB", "Socket.io", "Framer Motion", "TypeScript"],
    category: "Full Stack",
    demoUrl: "https://pollvault.rajasaini.dev",
    stats: [
      { label: "Concurrent Votes", value: "1000+/sec" },
      { label: "Engagement Lift", value: "+30%" },
      { label: "API Rate limits", value: "200 req/m" },
      { label: "Latency", value: "<15ms" }
    ],
    logs: [
      "Initializing PollVault microservice container...",
      "Connecting to MongoDB primary replica...",
      "WebSocket gateway listening on port 8080...",
      "Socket.io Redis adapter synchronized.",
      "Client established secure Handshake ID [usr_0a18f4]",
      "GET /api/polls/active - HTTP 200 SUCCESS (4.8ms)",
      "Received cluster action 'VOTE_SUBMIT' [payload: {pollId: 'p91', choiceId: 2}]",
      "Broadcasted update to 124 concurrent clients in room 'poll_p91' in 2ms"
    ]
  },
  {
    id: "roomsafe",
    title: "RoomSafe",
    description: "Smart booking management platform with JWT validation and optimized SQL queries.",
    longDescription: "A bulletproof enterprise-grade room booking system tailored for flexible organizations. Built with multi-layered secure endpoints, lightning-fast database indices, and strict availability locks to guarantee double-booking prevention.",
    bullets: [
      "Developed comprehensive room reservation backend using Python, FastAPI, MongoDB, SQLite, and Python.",
      "Implemented JWT role-based access controllers and fine-tuned 20+ state-validation SQL queries.",
      "Designed high-fidelity responsive visual dashboard panels with interactive schedules.",
      "Managed 500+ production-grade booking states with automated checkout cron systems."
    ],
    technologies: ["React.js", "FastAPI", "MongoDB", "SQLite", "Python", "JWT Auth", "Framer Motion"],
    category: "Smart Tech",
    githubUrl: "https://github.com/rajasaini01/roomsafe",
    stats: [
      { label: "Bookings Managed", value: "500+" },
      { label: "SQL Query Optimize", value: "20+ routes" },
      { label: "Response Time", value: "12ms avg" },
      { label: "Uptime", value: "99.9%" }
    ],
    logs: [
      "Booting FastAPI server on http://127.0.0.1:8000 ...",
      "Loading SQLAlchemy SQLite connection pool...",
      "Synchronizing models with room_bookings table...",
      "CronJob spawned: check_expired_bookings (Interval: 1m)",
      "POST /api/bookings/reserve - Validate JWT Token: Valid (User: admin@srmist.edu)",
      "Run SELECT query to check for booking collisions: 0 matching records. (0.8ms)",
      "Mutation successful - Booking ID [bk_88921] instantiated.",
      "Booking email confirmation trigger scheduled successfully."
    ]
  },
  {
    id: "chatbot",
    title: "Gemini AI Chatbot",
    description: "Intelligent developer support chatbot integrating Google's modern Gemini API SDK.",
    longDescription: "A sophisticated real-time conversation companion built with the @google/genai SDK. Implemented server-side proxy route verification to defend API secrets, rich system instructions, local thread history, and smooth text stream renderings.",
    bullets: [
      "Integrated secure full-stack backend handlers to hide and govern confidential API keys.",
      "Styled dynamic message bubble elements utilizing responsive layout animations.",
      "Empowered user control through swift clear-history systems and instant trigger preset options.",
      "Optimized payload structures for context-aware developer-focused inquiries."
    ],
    technologies: ["React.js", "Gemini API", "Node.js", "Express.js", "Tailwind CSS", "TypeScript"],
    category: "Smart Tech",
    githubUrl: "https://github.com/rajasaini01/chatbot",
    stats: [
      { label: "API Integration", value: "Gemini" },
      { label: "Memory Depth", value: "Active Thread" },
      { label: "Latency", value: "<1.2s avg" },
      { label: "Routing Security", value: "Full Stack Proxy" }
    ],
    logs: [
      "Starting chat pipeline on remote edge server...",
      "Retrieving client credentials cache and auth tokens...",
      "Gemini SDK instance successfully bootstrapped.",
      "Awaiting user message in workspace room... [Listening]",
      "POST /api/chat/query - Active query dispatched to Gemini model.",
      "Token processing pipeline completed in 980ms. Stream stable.",
      "Delivered tokenized text stream smoothly to browser viewport."
    ]
  },
  {
    id: "parallax",
    title: "Parallax Effect",
    description: "Multi-layered dynamic 3D scroll engine utilizing hardware accelerated motion.",
    longDescription: "A creative web interface showing precise scroll mechanics. Employs fine-tuned timeline scroll-coupled depth modifiers to generate beautiful, interactive 3D landscapes that dynamically scale and fade without viewport performance loss.",
    bullets: [
      "Organized multi-layer timeline configurations with smooth scroll-driven coordinate offsets.",
      "Constructed hardware-accelerated animations using optimized CSS rendering pipelines.",
      "Configured media queries ensuring clean adaptive transitions across mobile and desktop displays.",
      "Achieved a consistent 60 FPS profile by isolating viewport repaints during scroll states."
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "GSAP", "ScrollTrigger", "Vite"],
    category: "Systems",
    githubUrl: "https://github.com/rajasaini01/Parallax-Effect",
    stats: [
      { label: "Render Target", value: "60 FPS" },
      { label: "Scroll Latency", value: "0ms" },
      { label: "Physics Easing", value: "Subpixel Smooth" },
      { label: "Asset Quality", value: "Optimized SVG" }
    ],
    logs: [
      "Initializing responsive 3D parallax timeline layers...",
      "Querying container viewports and scroll tracking nodes...",
      "GSAP ScrollTrigger instances registered successfully.",
      "Coupled layered translation offsets with active scroll velocity. [Stable]",
      "Detected layout change. Recalculating trigger limits... (Completed in 0.5ms)",
      "Render cycle benchmarked: GPU-accelerated frames drawing steadily at 16ms."
    ]
  },
  {
    id: "jobsy",
    title: "JobSy",
    description: "Scalable recruitment gateway matching active applicants with secure database queries.",
    longDescription: "An advanced job board ecosystem bridging candidate resume repositories with verified company recruitment dashboards. Implemented cookie-based JWT sessions, secure schema indexing, and instantaneous multi-condition query features.",
    bullets: [
      "Architected relational MongoDB schemas representing jobs, applications, and credentials.",
      "Fortified server routes through salted hash password pipelines and cookie authentication.",
      "Developed an elegant admin index panel allowing recruiter approvals and application tracking.",
      "Programmed structured search features and category matches with lower than 50ms latency."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Tailwind CSS"],
    category: "Full Stack",
    githubUrl: "https://github.com/rajasaini01/JobSy",
    stats: [
      { label: "Active Jobs", value: "200+" },
      { label: "Search Latency", value: "<50ms" },
      { label: "Secured Nodes", value: "JWT Cookies" },
      { label: "Data Engine", value: "MongoDB" }
    ],
    logs: [
      "Launching recruitment API gateways on local port...",
      "Established secure database lease with MongoDB Atlas replica... [SUCCESS]",
      "Mongoose models initialized. Registered schema validators for applicant nodes.",
      "Awaiting API trigger on /api/jobs... [Listening]",
      "GET /api/jobs/search?location=Remote - Matched 42 active roles in 18ms.",
      "POST /api/jobs/apply - Processed and registered CV documents securely in server DB."
    ]
  },
  {
    id: "sentiment",
    title: "Sentiment Analysis",
    description: "Intelligent linguistic sentiment machine predicting textual polarity metrics.",
    longDescription: "A machine learning-driven language processor evaluating text patterns to identify emotional undertones. Styled visual confidence dials, real-time feedback sliders, and historical text analytics boards using high-utility frameworks.",
    bullets: [
      "Trained model classification routines leveraging natural language tools and datasets.",
      "Wrote structured text validation systems and tokenizers inside multi-threaded Python backends.",
      "Configured immediate scoring meters to evaluate semantic weight variables in real-time.",
      "Engineered automated telemetry storage parsing trend histories on active UI panels."
    ],
    technologies: ["Python", "FastAPI", "NLTK", "SciKit-Learn", "React.js", "Chart.js"],
    category: "Smart Tech",
    githubUrl: "https://github.com/rajasaini01/Sentiment-Analysis",
    stats: [
      { label: "Model Accuracy", value: "91.4%" },
      { label: "Token Compute", value: "25ms" },
      { label: "Train Dataset", value: "50K+ Rows" },
      { label: "Features Built", value: "NLTK + SVM" }
    ],
    logs: [
      "Warming pre-trained dataset sentiment weights file...",
      "Initializing FastAPI server on local microservice gateway...",
      "Linguistic tokenizers and stopwords mapping loaded into CPU registers.",
      "Awaiting text payload on /api/analyze... [Online]",
      "POST /api/analyze - Text: 'The user experience is incredibly smooth and beautifully polished!'",
      "Model evaluated pattern. Tone: POSITIVE (Confidence: 96.8%) in 12ms."
    ]
  }
];

export const experiences: ExperienceType[] = [
  {
    id: "suntec",
    company: "SunTec Web Services Pvt. Ltd.",
    role: "Software Engineer",
    duration: "Dec 2024 – Jun 2025",
    location: "New Delhi, India (Hybrid)",
    bullets: [
      "Successfully developed, debugged, and documented 15+ complex REST APIs using Node.js, Nest.js, and Express.js framework architectures.",
      "Built over 10+ dynamic React.js frontend component sets and bound them natively with secure database repositories.",
      "Slashed average web application and API database response times by 20% through smart indexing, lazy loading, and Redis cache integration.",
      "Partnered in a high-caliber 5-member scrum engineering squad to boost local test suites and improve overall platform benchmarks by 15%."
    ],
    skills: ["Node.js", "Nest.js", "Express.js", "React.js", "MongoDB", "APIs", "Redis"],
    metrics: [
      { label: "REST APIs Built", value: "15+" },
      { label: "React Components", value: "10+" },
      { label: "Response Latency", value: "-20%" },
      { label: "Performance Gain", value: "+15%" }
    ]
  },
  {
    id: "infosys",
    company: "Infosys Springboard",
    role: "Software Developer",
    duration: "Jan 2025 – Mar 2025",
    location: "Remote, India",
    bullets: [
      "Engineered flexible, high-fidelity user workflows using modern web libraries and integrated secure distributed backend systems.",
      "Assembled and deployed 5+ scalable full-stack mini applications loaded with API routing features and state caching.",
      "Gained deep hands-on expertise with encrypted cookie sessions, JWT user authentication mechanisms, SQLite schema normalization, and production pipelines."
    ],
    skills: ["React.js", "Full Stack", "APIs", "Database Handling", "JWT Auth", "SQLite", "Deployment"],
    metrics: [
      { label: "App Deployed", value: "5+" },
      { label: "Workflows Created", value: "20+" },
      { label: "DB Optimization", value: "Yes" },
      { label: "Security Schema", value: "JWT + AES" }
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "code",
    skills: [
      {
        name: "JavaScript",
        level: 95,
        codeExample: "const developer = {\n  firstName: 'Raja',\n  lastName: 'Saini',\n  role: 'Full Stack Engineer',\n  getSpecs: () => `${developer.role} leveraging ESNext`\n};"
      },
      {
        name: "Python",
        level: 90,
        codeExample: "def compute_latency(requests, time_elapsed):\n    # Optimization calculate\n    return f'{float(time_elapsed / len(requests)):.2f}ms' if requests else '0ms'"
      },
      {
        name: "Java",
        level: 80,
        codeExample: "public class Engineer {\n    private final String name = \"Raja Saini\";\n    public void writeScalableCode() {\n        System.out.println(\"Booting Spring Cluster\");\n    }\n}"
      },
      {
        name: "C++",
        level: 85,
        codeExample: "#include <iostream>\nusing namespace std;\nint main() {\n    cout << \"O(N log N) algorithm deployed.\" << endl;\n    return 0;\n}"
      }
    ]
  },
  {
    title: "Frontend Development",
    icon: "layers",
    skills: [
      {
        name: "React.js",
        level: 95,
        codeExample: "import React, { useState, useEffect } from 'react';\n\nexport function LiveCounter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(c => c + 1)}>Votes: {count}</button>;\n}"
      },
      {
        name: "Next.js",
        level: 90,
        codeExample: "// Next.js Server Action with database query\nexport async function getActivePoll(id: string) {\n  'use server';\n  return await db.query('SELECT * FROM polls WHERE id = ?', [id]);\n}"
      },
      {
        name: "Framer Motion",
        level: 88,
        codeExample: "import { motion } from 'motion/react';\n\nexport const FadeIn = () => (\n  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} />\n);"
      },
      {
        name: "Responsive Design",
        level: 92,
        codeExample: "/* Tailwind responsive and mobile-friendly layouts */\n<div className=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4\">\n  <aside className=\"hidden lg:block\">Console</aside>\n</div>"
      }
    ]
  },
  {
    title: "Backend & Core Systems",
    icon: "server",
    skills: [
      {
        name: "Node.js",
        level: 92,
        codeExample: "import http from 'http';\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ status: 'live', time: Date.now() }));\n});"
      },
      {
        name: "Nest.js",
        level: 85,
        codeExample: "@Controller('polls')\nexport class PollsController {\n  @Get(':id')\n  findOne(@Param('id') id: string) {\n    return this.pollsService.getDetails(id);\n  }\n}"
      },
      {
        name: "Express.js",
        level: 95,
        codeExample: "import express from 'express';\nconst app = express();\n\napp.use((req, res, next) => {\n  console.log(`[HTTP] ${req.method} ${req.path}`);\n  next();\n});"
      },
      {
        name: "REST APIs",
        level: 96,
        codeExample: "// Documented endpoints standard\n// POST /api/v1/auth/register -> returns JWT Token \n// GET /api/v1/projects -> retrieves system blueprints"
      },
      {
        name: "FastAPI",
        level: 88,
        codeExample: "from fastapi import FastAPI, Depends\napp = FastAPI()\n\n@app.get('/health')\ndef get_health_status():\n    return {'status': 'healthy', 'db': 'connected'}"
      }
    ]
  },
  {
    title: "Databases & DevOps",
    icon: "database",
    skills: [
      {
        name: "MongoDB",
        level: 90,
        codeExample: "db.polls.updateOne(\n  { _id: ObjectId('65fc1a89bbf') },\n  { $inc: { 'options.2.count': 1 }, $push: { voters: 'usr_2391' } }\n);"
      },
      {
        name: "SQL & SQLite",
        level: 88,
        codeExample: "SELECT b.*, r.room_name \nFROM bookings b \nJOIN rooms r ON b.room_id = r.id \nWHERE b.check_in >= CURRENT_TIMESTAMP \nORDER BY b.check_in ASC LIMIT 5;"
      },
      {
        name: "Docker",
        level: 82,
        codeExample: "FROM node:20-alpine\nWORKDIR /usr/app\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY . .\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]"
      },
      {
        name: "AWS Basics",
        level: 75,
        codeExample: "# Deploy config AWS CDK\nconst s3Bucket = new s3.Bucket(this, 'AssetsBucket', {\n  versioned: true,\n  removalPolicy: RemovalPolicy.DESTROY\n});"
      },
      {
        name: "CI/CD Pipelines",
        level: 80,
        codeExample: "# GitHub Action Job workflow\njobs:\n  build-and-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm install && npm test"
      }
    ]
  }
];

export const achievements = [
  "Two-time Gold Medalist in Mathematics Olympiads",
  "Runner-Up in prestigious SRM IST Hackathon for Full Stack Application Development",
  "Ranked among Top 10% programmers on competitive coding suite LeetCode"
];

export const certifications = [
  "NPTEL Online Certification (National Programme on Technology Enhanced Learning)",
  "Infosys Springboard Verified Certification for Full Stack Workflows",
  "AWS Cloud Practitioner Certification Basics"
];

export const education = [
  {
    institution: "SRM IST Ghaziabad",
    degree: "B.Tech in Computer Science and Engineering (CSE)",
    period: "2022 – 2026",
    performance: "CGPA: 8.34 / 10",
    details: "Focusing on data structures, distributed backends, database models, and intelligent platform engineering."
  },
  {
    institution: "R.R. Public School",
    degree: "CBSE Class XII",
    period: "2021",
    performance: "Score: 85%",
    details: "Advanced Mathematics, Physics, Chemistry, and Computer Science."
  },
  {
    institution: "R.R. Public School",
    degree: "CBSE Class X",
    period: "2019",
    performance: "Score: 75.83%",
    details: "Foundational mathematics and basic scientific concepts."
  }
];
