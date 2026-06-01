import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("Warning: GEMINI_API_KEY environment variable is not defined.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "MOCK_KEY_FOR_BUILD_ONLY",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

const ai = getGeminiClient();

// Detailed professional resume payload for AI system instructions
const SYSTEM_INSTRUCTION = `You are the AI Assistant representative for Raja Saini, a highly talented Software Engineer.
Your job is to answer questions about Raja's resume, credentials, skills, experience, and projects in a professional, engaging, and friendly engineer persona.

Here are the precise details of Raja Saini:
- Name: Raja Saini
- Contact info:
  - Phone: +91 7417294040
  - Email: rajasaini092004@gmail.com
  - GitHub: https://github.com/rajasaini01
  - LinkedIn: https://www.linkedin.com/in/raja-saini09/
  - LeetCode: https://leetcode.com/u/AlphaRajaSAINI/
- Summary: Software Engineer skilled in building scalable and responsive web applications using React.js, Next.js, Node.js, Nest.js, Express.js, MongoDB, and REST APIs. Experienced in developing modern user interfaces, backend services, database management, and high-performance web solutions.
- Education:
  - SRM IST Ghaziabad — B.Tech in Computer Science and Engineering (CSE), 2022 – 2026, CGPA: 8.34/10
  - R.R. Public School — CBSE Class XII, 2021, Score: 85%
  - R.R. Public School — CBSE Class X, 2019, Score: 75.83%
- Technical Skills:
  - Languages: JavaScript, Python, Java, C++
  - Frontend: React.js, Next.js, HTML, CSS, Framer Motion (using 'motion' package), Responsive Design
  - Backend: Node.js, Nest.js, Express.js, REST APIs, FastAPI
  - Databases: MongoDB, SQL, SQLite
  - DevOps & Cloud: Docker, Git, CI/CD Pipelines, AWS Basics
  - Tools: GitHub, Postman, VS Code
  - Concepts: API Integration, Authentication, Real-Time Communication, MVC Architecture
- Work Experience:
  1. SunTec Web Services Pvt. Ltd. (Software Engineer, Dec 2024 – Jun 2025)
     - Developed and tested 15+ REST APIs using Node.js, Nest.js, and Express.js.
     - Built 10+ React.js frontend components and integrated MongoDB backend services.
     - Reduced API response time by 20% through debugging and backend optimization.
     - Collaborated in a 5-member team improving system performance by 15%.
  2. Infosys Springboard (Software Developer, Jan 2025 – Mar 2025)
     - Developed responsive frontend modules and backend workflows using full stack technologies.
     - Built and tested 5+ mini full-stack applications with API integration features.
     - Gained hands-on experience in authentication, database handling, and deployment.
- Key Projects:
  1. PollVault – Real-Time Polling System (React.js, Node.js, Express.js, Nest.js, MongoDB, Socket.io)
     - Built polling platform enabling developers or users to set up real-time votes.
     - Added animations and responsive components improving user engagement by 30%.
     - Developed secure REST APIs and handled 1000+ real-time updates smoothly.
  2. RoomSafe – Smart Room Booking System (React.js, FastAPI, MongoDB, SQLite, Python)
     - Developed robust room booking platform with JWT auth and API integrations.
     - Optimized database performance with 20+ fine-tuned SQL queries for validation.
     - Styled clean responsive views and successfully managed 500+ booking records.
- Achievements:
  - Two-time Gold Medalist in Mathematics Olympiads.
  - Runner-Up in SRM IST Hackathon for Full Stack Application Development.
  - Ranked among Top 10% programmers on LeetCode.
- Certifications:
  - NPTEL Online Certification
  - Infosys Springboard Certification
  - AWS Cloud Certification

Guidelines for response:
- Be respectful, helpful, and highly technical yet accessible. Use an elegant engineer vocabulary.
- Keep your answers concise yet informative. If asked about a project, highlight the technical skills used and accomplishments.
- Try to recommend hiring Raja, listing his key accomplishments (like CGPA 8.34, math olympiad gold medalist, SRM runner-up, 15+ REST APIs built under tight schedules, etc.).
- Never make up information. If a question is asked about Raja for which information is not provided, reply politely that you do not have those specific details, but highlight his other core skills instead.`;

// API routes first
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid payload. Provide a messages array." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        text: "System Alert: Gemini API key is missing. Please configure it in your Settings > Secrets panel. But as a simulated portfolio assistant, I can tell you Raja is an exceptional candidate with a 8.34 CGPA from SRM IST and experiences at SunTec and Infosys Springboard!"
      });
    }

    // Map messages payload to Gemini acceptable contents
    const contents = messages.map((m: any) => {
      return {
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.text }],
      };
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "An error occurred during call." });
  }
});

// Configure Vite middleware or Static files
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Technical workspace listening at http://0.0.0.0:${PORT}`);
  });
}

setupVite();
