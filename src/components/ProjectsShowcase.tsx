import React, { useState, useEffect } from "react";
import { 
  Terminal, Cpu, ExternalLink, Github, Play, CheckCircle, Lock, ShieldAlert, Award, RefreshCw, Layers,
  MessageSquare, Send, Eye, Search, Sparkles, Sliders, Briefcase, TrendingUp, Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "../data";
import { ProjectType } from "../types";
import { sfx } from "./WebAudioSFX";

export default function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<ProjectType>(projects[0]);
  const [activeTabDetail, setActiveTabDetail] = useState<"specs" | "simulator" | "console">("simulator");
  const [isDeploying, setIsDeploying] = useState(false);
  const [activeLogs, setActiveLogs] = useState<string[]>([]);
  const [deployStep, setDeployStep] = useState(0);

  // PollVault Live Simulator State
  const [pollVotes, setPollVotes] = useState({
    option1: 342, // React + Next.js
    option2: 218, // Nest.js Enterprise
    option3: 154, // Express Minimalist
    option4: 87,  // Raw Node HTTP
  });
  const [totalVotes, setTotalVotes] = useState(801);
  const [hasVoted, setHasVoted] = useState(false);
  const [votedOption, setVotedOption] = useState<string | null>(null);

  // RoomSafe Live Simulator State
  const [userRole, setUserRole] = useState<"visitor" | "engineer" | "admin">("engineer");
  const [roomSchedule, setRoomSchedule] = useState([
    { id: "room_ada", name: "Ada Lovelace Suite (101)", slot: "09:30 AM", status: "booked", bookedBy: "Engineering Director" },
    { id: "room_ada_2", name: "Ada Lovelace Suite (101)", slot: "02:00 PM", status: "available", bookedBy: "" },
    { id: "room_turing", name: "Alan Turing Hub (102)", slot: "11:00 AM", status: "available", bookedBy: "" },
    { id: "room_turing_2", name: "Alan Turing Hub (102)", slot: "04:30 PM", status: "booked", bookedBy: "External Auditor" },
    { id: "room_hopper", name: "Grace Hopper Workspace (201)", slot: "01:00 PM", status: "available", bookedBy: "" },
    { id: "room_hopper_2", name: "Grace Hopper Workspace (201)", slot: "06:00 PM", status: "available", bookedBy: "" },
  ]);
  const [bookingLogs, setBookingLogs] = useState<string[]>([
    "SQL: Prepared SELECT check_overlap query.",
    "FastAPI: Ready to intercept reservations on /api/bookings."
  ]);
  const [customVoterName, setCustomVoterName] = useState("");

  // --- NEW SIMULATORS STATES ---

  // 1. Gemini AI Chatbot Simulator State
  const [chatbotMessages, setChatbotMessages] = useState<Array<{ id: string; role: "user" | "assistant"; text: string }>>([
    { id: "msg_1", role: "assistant", text: "Hello! I am Raja Saini's Gemini Copilot representative. Ask me anything about his technical projects, architecture setups, or backend models!" }
  ]);
  const [chatbotInput, setChatbotInput] = useState("");
  const [chatbotIsTyping, setChatbotIsTyping] = useState(false);

  // 2. Parallax Effect Simulator coordinate multiplier
  const [parallaxOffset, setParallaxOffset] = useState(0); // scale -100 to 100

  // 3. JobSy Employment Board State
  const [jobsySearch, setJobsySearch] = useState("");
  const [jobsyCategory, setJobsyCategory] = useState("All");
  const [jobsyAppliedList, setJobsyAppliedList] = useState<string[]>([]);
  const jobsyList = [
    { id: "job_1", title: "Software Engineer", company: "Partnership Project", type: "Full-Time", location: "New Delhi", salary: "12 LPA - 16 LPA", category: "Backend" },
    { id: "job_2", title: "Nest.js / Node.js Backend Developer", company: "SunTec Web Services", type: "Hybrid", location: "New Delhi", salary: "Stipend Match", category: "Backend" },
    { id: "job_3", title: "React.js Frontend Specialist", company: "SRM Tech Inc", type: "Contract", location: "Ghaziabad", salary: "8 LPA - 10 LPA", category: "Frontend" },
    { id: "job_4", title: "Python Machine Learning Analyst", company: "GenAI Labs", type: "Remote", location: "Remote, India", salary: "14 LPA - 18 LPA", category: "Data Science" }
  ];

  // 4. Sentiment Analysis Predictive State
  const [sentimentInput, setSentimentInput] = useState("The architecture design is outstanding and database response time is incredibly low!");
  const [sentimentResult, setSentimentResult] = useState<{ label: "POSITIVE" | "NEGATIVE" | "NEUTRAL"; confidence: number; score: number } | null>({
    label: "POSITIVE",
    confidence: 96.8,
    score: 0.968
  });
  const [isSentimentEvaluating, setIsSentimentEvaluating] = useState(false);

  // --- END OF NEW STATES ---

  // Initialize terminal state when project changes
  useEffect(() => {
    setActiveLogs([
      `[SYSTEM] Integrated schema load sequences for #${selectedProject.id}`,
      `[SYSTEM] Standby. Click 'DEPLOY VIRTUAL SERVICE' inside the Deployment Console tab to run container tests.`,
      `[SIMULATION_INFO] Interactive simulator loaded successfully for ${selectedProject.title}. Try out the live demo suite!`
    ]);
    setDeployStep(0);
    setIsDeploying(false);
  }, [selectedProject]);

  const handleSelectProject = (project: ProjectType) => {
    sfx.playClick();
    setSelectedProject(project);
    setActiveTabDetail("simulator");
  };

  const handleRunDeployment = () => {
    if (isDeploying) return;
    sfx.playCompile();
    setIsDeploying(true);
    setDeployStep(1);
    
    // Clear logs and start loading
    setActiveLogs([`[INITIALIZING] Pulling source blueprints for ${selectedProject.title}...`]);

    let logCounter = 0;
    const interval = setInterval(() => {
      if (logCounter < selectedProject.logs.length) {
        const nextLog = selectedProject.logs[logCounter];
        setActiveLogs((prev) => [...prev, `[DEPLOYING] ${nextLog}`]);
        sfx.playTick();
        logCounter++;
      } else {
        clearInterval(interval);
        sfx.playSuccess();
        setActiveLogs((prev) => [
          ...prev,
          `[OK] Health check passed successfully.`,
          `[SUCCESS] DEPLOYMENT STABLE: Service container running securely in isolate cluster.`,
          `[INFO] Target: ${selectedProject.demoUrl || "Virtual Port 3000"}`
        ]);
        setDeployStep(2);
        setIsDeploying(false);
      }
    }, 300);
  };

  // PollVault Submission Event Handler
  const handleCastVote = (opt: "option1" | "option2" | "option3" | "option4", label: string) => {
    if (hasVoted) return;
    sfx.playSuccess();
    setPollVotes(prev => ({
      ...prev,
      [opt]: prev[opt] + 1
    }));
    setTotalVotes(prev => prev + 1);
    setHasVoted(true);
    setVotedOption(label);

    // Send mock socket logs to simulator console
    setActiveLogs((prev) => [
      ...prev,
      `[WEBSOCKET] Emitted event 'VOTE_CAST' [payload: { choice: '${label}', socketId: 'ws_usr_39109' }]`,
      `[WEBSOCKET] Server acknowledged mutation. Broadcasted 'SYNC_UPDATE_VOTES' to 4 concurrent listeners.`
    ]);
  };

  const handleResetPoll = () => {
    sfx.playTick();
    setHasVoted(false);
    setVotedOption(null);
  };

  // RoomSafe Reserving Handler with fast validation checks
  const handleReserveRoom = (slotId: string, roomName: string, slotTime: string) => {
    sfx.playClick();
    
    // Role Authorization level verification (Simulating JWT validation)
    if (userRole === "visitor" && roomName.includes("Alan Turing Hub")) {
      sfx.playCompile();
      setBookingLogs(prev => [
        `[JWT ERROR] Client token validation failed on Resource ' Alan Turing Hub' for role 'visitor'.`,
        `[SECURITY WARNING] Action rejected: guest role lacks authorization keys.`,
        ...prev
      ]);
      return;
    }

    // Attempt to book
    const updated = roomSchedule.map(s => {
      if (s.id === slotId) {
        if (s.status === "booked") {
          sfx.playCompile();
          setBookingLogs(prev => [
            `[COLLISION CHECK] DB index overlap found! Cannot double-book '${roomName}' for ${slotTime}.`,
            ...prev
          ]);
          return s;
        }
        
        // Book successfully!
        sfx.playSuccess();
        const userLabel = customVoterName.trim() || (userRole === "admin" ? "Master Admin" : "Raja's Guest Engineer");
        setBookingLogs(prev => [
          `[OK] Transaction successful! Row INSERTED into bookings table.`,
          `[FASTAPI] Booking confirmed. Dispatched secure SMTP email to: ${userLabel.toLowerCase().replace(/\s/g, "")}@srmist.edu`,
          ...prev
        ]);
        return {
          ...s,
          status: "booked",
          bookedBy: userLabel
        };
      }
      return s;
    });

    setRoomSchedule(updated);
  };

  const resetRoomSafeSchedule = () => {
    sfx.playTick();
    setRoomSchedule([
      { id: "room_ada", name: "Ada Lovelace Suite (101)", slot: "09:30 AM", status: "booked", bookedBy: "Engineering Director" },
      { id: "room_ada_2", name: "Ada Lovelace Suite (101)", slot: "02:00 PM", status: "available", bookedBy: "" },
      { id: "room_turing", name: "Alan Turing Hub (102)", slot: "11:00 AM", status: "available", bookedBy: "" },
      { id: "room_turing_2", name: "Alan Turing Hub (102)", slot: "04:30 PM", status: "booked", bookedBy: "External Auditor" },
      { id: "room_hopper", name: "Grace Hopper Workspace (201)", slot: "01:00 PM", status: "available", bookedBy: "" },
      { id: "room_hopper_2", name: "Grace Hopper Workspace (201)", slot: "06:00 PM", status: "available", bookedBy: "" },
    ]);
    setBookingLogs([
      "SQL: Prepared SELECT check_overlap query.",
      "FastAPI: Re-initialized sqlite index keys."
    ]);
  };

  // --- NEW SIMULATORS EVENT HANDLERS ---

  // Chatbot Submitter
  const handleSendChatbotMessage = (text: string) => {
    if (!text.trim() || chatbotIsTyping) return;
    sfx.playClick();
    const userMsg = { id: `usr_${Date.now()}`, role: "user" as const, text };
    setChatbotMessages((prev) => [...prev, userMsg]);
    setChatbotInput("");
    setChatbotIsTyping(true);

    setTimeout(() => {
      sfx.playSuccess();
      let responseText = "Raja Saini is skilled in React.js, Nest.js, MongoDB, and Python. You can inspect his comprehensive Skills Matrix and GitHub projects above!";
      const query = text.toLowerCase();
      
      if (query.includes("stack") || query.includes("technolog") || query.includes("skill")) {
        responseText = "Raja Saini's core stack covers React.js, Next.js, Node.js, Nest.js, Express.js, MongoDB, PostgreSQL, and Python. He specializes in full-stack engineering and high-performance, responsive microservices.";
      } else if (query.includes("jobsy") || query.includes("job")) {
        responseText = "JobSy is Raja Saini's featured recruitment portal. Constructed with custom Express backends, JWT token security cookies, role authorizations, and comprehensive database schema controls.";
      } else if (query.includes("sentiment") || query.includes("analysis") || query.includes("nltk")) {
        responseText = "The Sentiment Analysis workspace is trained on Python NLTK and SVM datasets. It analyzes linguistic text buffers and yields dynamic emotional polarity ratios.";
      } else if (query.includes("parallax") || query.includes("scrolling") || query.includes("effect")) {
        responseText = "The Parallax scroll matrix is engineered using HTML5, CSS3, and GSAP timelines. It couples subpixel transitions directly with user velocity filters at 60 FPS.";
      } else if (query.includes("pollvault") || query.includes("vote")) {
        responseText = "PollVault acts as a real-time analytics hub. Powered by Socket.io, Nest.js, and Redis, it streams instant aggregate votes smoothly under concurrency.";
      } else if (query.includes("hire") || query.includes("contact") || query.includes("email") || query.includes("phone")) {
        responseText = "Raja Saini is open to active recruitment! You can reach him instantly via email at rajasaini092004@gmail.com, or dial phone line +91 7417294040. Call or mail him!";
      }

      setChatbotMessages((prev) => [
        ...prev,
        { id: `assistant_${Date.now()}`, role: "assistant", text: responseText }
      ]);
      setChatbotIsTyping(false);

      // Thread visual feedback logged directly to workspace console logs
      setActiveLogs((prev) => [
        ...prev,
        `[GEMINI_PROXY] Captured action: "USER_CHAT_QUERY"`,
        `[GEMINI_PROXY] Query parsed in 14ms. Dispatched prompt stream frame successfully.`
      ]);
    }, 850);
  };

  // JobSy Applicator
  const handleApplyJob = (jobId: string, jobTitle: string) => {
    if (jobsyAppliedList.includes(jobId)) return;
    sfx.playSuccess();
    setJobsyAppliedList((prev) => [...prev, jobId]);

    setActiveLogs((prev) => [
      ...prev,
      `[JOBSY_API] Dispatched endpoint trigger: POST /api/applications/apply`,
      `[JOBSY_API] DB UPDATE: Registered application successfully for role: "${jobTitle}"`,
      `[JOBSY_API] Socket alert dispatched to Recruiter dashboard interface.`
    ]);
  };

  // Sentiment Predictor
  const handleEvaluateSentiment = (inputText: string) => {
    if (!inputText.trim() || isSentimentEvaluating) return;
    sfx.playClick();
    setIsSentimentEvaluating(true);

    setTimeout(() => {
      sfx.playSuccess();
      const lower = inputText.toLowerCase();
      let label: "POSITIVE" | "NEGATIVE" | "NEUTRAL" = "NEUTRAL";
      let confidence = 75.2;
      let score = 0.5;

      if (
        lower.includes("good") || lower.includes("great") || lower.includes("love") || lower.includes("perfect") || 
        lower.includes("outstanding") || lower.includes("excellent") || lower.includes("amazing") || lower.includes("smooth") ||
        lower.includes("fast") || lower.includes("beautiful") || lower.includes("best")
      ) {
        label = "POSITIVE";
        confidence = 92.5 + Math.random() * 5;
        score = 0.95;
      } else if (
        lower.includes("bad") || lower.includes("error") || lower.includes("slow") || lower.includes("fail") || 
        lower.includes("bug") || lower.includes("worst") || lower.includes("crash") || lower.includes("lag") ||
        lower.includes("hate") || lower.includes("difficult")
      ) {
        label = "NEGATIVE";
        confidence = 88.4 + Math.random() * 8;
        score = 0.12;
      } else {
        label = "NEUTRAL";
        confidence = 65.0 + Math.random() * 10;
        score = 0.48;
      }

      setSentimentResult({
        label,
        confidence: parseFloat(confidence.toFixed(1)),
        score
      });
      setIsSentimentEvaluating(false);

      setActiveLogs((prev) => [
        ...prev,
        `[SENTIMENT_FASTAPI] POST /api/analyze - Executing ML validation checks...`,
        `[SENTIMENT_FASTAPI] Results: Tone identified as ${label} (Confidence ratio: ${confidence.toFixed(1)}%)`
      ]);
    }, 600);
  };

  // --- END OF EVENT HANDLERS ---

  return (
    <div id="projects-section" className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      
      {/* Section Title */}
      <div className="mb-8">
        <h2 className="font-serif text-sm font-bold text-slate-850 uppercase tracking-widest mb-3 border-b border-[#e2cfad]/30 pb-2 flex items-center justify-between">
          <span><span className="text-classic-gold italic">01.</span> Production-Grade Blueprints</span>
          <span className="h-0.5 w-16 bg-classic-amber/35" />
        </h2>
        <p className="text-sm text-slate-500 font-sans font-medium">
          Inspect Raja's featured technical portals. Select a workspace tab below to interact with real mock operations, trigger JWT validation policies, or boot test containers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Projects Explorer Cards (Left Columns) - Animated */}
        <div className="space-y-4 lg:col-span-4">
          <div className="space-y-4">
            {projects.map((proj, idx) => {
              const isActive = selectedProject.id === proj.id;
              return (
                <motion.article
                  key={proj.id}
                  onClick={() => handleSelectProject(proj)}
                  id={`project-card-${proj.id}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.015 }}
                  className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-5 transition-all duration-300 shadow-3xs classic-card-shadow classic-card-hover ${
                    isActive
                      ? "border-classic-gold bg-white"
                      : "border-[#e2cfad]/45 bg-white hover:border-[#e2cfad] hover:shadow-2xs"
                  }`}
                >
                  <div className="absolute left-0 top-0 h-full w-1 bg-classic-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Category Pill */}
                  <span className="inline-block rounded-full bg-slate-50 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-500 border border-slate-200/60 font-semibold">
                    {proj.category}
                  </span>

                  <h3 className="mt-3 font-serif text-base font-bold text-classic-royal group-hover:text-classic-gold transition-colors">
                    {proj.title}
                  </h3>

                  <p className="mt-1.5 text-xs text-slate-505 leading-relaxed font-sans line-clamp-2">
                    {proj.description}
                  </p>

                  {/* Skills Mini Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-slate-50 px-2.5 py-0.5 font-mono text-[9px] text-slate-650 border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.technologies.length > 4 && (
                      <span className="font-mono text-[10px] text-classic-gold self-center pl-1 font-semibold">
                        +{proj.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Selected Project Interactive Console Panel (Right Columns) - Animated */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-[#e2cfad]/70 bg-white p-6 shadow-sm flex flex-col gap-6 classic-card-shadow"
            >
              
              {/* Project Header Summary with quick links */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-classic-royal">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-slate-450 font-mono mt-1">
                    Integrated System Schema: {selectedProject.id}_node_main
                  </p>
                </div>
                <div className="flex gap-2">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sfx.playTick()}
                      className="flex items-center gap-1.5 rounded-lg border border-[#e2cfad]/65 bg-white px-3 py-1.5 font-sans text-xs font-bold text-slate-700 hover:text-classic-royal hover:border-classic-royal transition-all cursor-pointer shadow-3xs"
                    >
                      <Github className="h-3.5 w-3.5 text-slate-500" />
                      Repository
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sfx.playTick()}
                      className="flex items-center gap-1.5 rounded-lg bg-classic-royal px-3 py-1.5 font-sans text-xs font-bold text-white hover:bg-classic-indigo transition-all shadow-xs cursor-pointer border border-classic-amber/25"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-classic-amber" />
                      Live Link
                    </a>
                  )}
                </div>
              </div>

              {/* Multi-Tab navigation buttons for specs vs simulator */}
              <div className="flex border border-[#e2cfad]/40 font-sans text-xs font-bold text-slate-500 gap-1 p-0.5 bg-slate-50/50 rounded-lg max-w-fit">
                <button
                  onClick={() => { sfx.playTick(); setActiveTabDetail("simulator"); }}
                  className={`px-3.5 py-1.5 rounded-md transition-all cursor-pointer ${
                    activeTabDetail === "simulator"
                      ? "bg-white text-classic-gold shadow-3xs font-extrabold border-b border-classic-amber/30"
                      : "hover:text-slate-950 hover:bg-slate-150/45"
                  }`}
                >
                  Interactive Simulator
                </button>
                <button
                  onClick={() => { sfx.playTick(); setActiveTabDetail("specs"); }}
                  className={`px-3.5 py-1.5 rounded-md transition-all cursor-pointer ${
                    activeTabDetail === "specs"
                      ? "bg-white text-classic-gold shadow-3xs font-extrabold border-b border-classic-amber/30"
                      : "hover:text-slate-950 hover:bg-slate-150/45"
                  }`}
                >
                  Specs & Tech Report
                </button>
                <button
                  onClick={() => { sfx.playTick(); setActiveTabDetail("console"); }}
                  className={`px-3.5 py-1.5 rounded-md transition-all cursor-pointer flex items-center gap-1.5 ${
                    activeTabDetail === "console"
                      ? "bg-white text-classic-gold shadow-3xs font-extrabold border-b border-classic-amber/30"
                      : "hover:text-slate-950 hover:bg-slate-150/45"
                  }`}
                >
                  Deployment Console
                  {deployStep === 2 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  )}
                </button>
              </div>

              {/* Core Active tab workspace displays */}
              <div className="min-h-[280px]">
                
                {/* Simulator layout: POLLVAULT */}
                {activeTabDetail === "simulator" && selectedProject.id === "pollvault" && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="rounded-xl border border-classic-amber/20 bg-[#fef8eb] p-4 font-sans text-xs flex gap-3 text-classic-gold leading-normal">
                      <Layers className="h-4 w-4 shrink-0 mt-0.5 text-classic-amber animate-pulse" />
                      <div>
                        <span className="font-bold">Live Socket.io Emulation:</span> Click any option to record an instant community input. Frame animations dynamically recalibrate percent ratios representing 1000+ simultaneous web hooks.
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#e2cfad]/30 bg-white p-5 space-y-4">
                      <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <span className="font-sans text-xs font-bold text-slate-800">
                          Active Poll: Preferred Microservice Architecture?
                        </span>
                        {hasVoted && (
                          <button
                            onClick={handleResetPoll}
                            className="text-[10px] text-classic-gold hover:underline flex items-center gap-1 font-bold font-sans cursor-pointer"
                          >
                            <RefreshCw className="h-2.5 w-2.5" />
                            Revote
                          </button>
                        )}
                      </div>

                      {/* Diagnostic poll options */}
                      <div className="space-y-3 font-sans text-xs">
                        {[
                          { key: "option1", label: "React.js + Next.js (Fast Server Actions)", votes: pollVotes.option1, color: "bg-classic-royal" },
                          { key: "option2", label: "Nest.js + Express (Robust Microservices)", votes: pollVotes.option2, color: "bg-classic-gold" },
                          { key: "option3", label: "MongoDB Replica + Redis Cache (Response Optimization)", votes: pollVotes.option3, color: "bg-classic-indigo" },
                          { key: "option4", label: "Raw Native HTTP / WebSockets", votes: pollVotes.option4, color: "bg-slate-705" },
                        ].map((opt) => {
                          const percent = ((opt.votes / totalVotes) * 100).toFixed(1);
                          return (
                            <div key={opt.key} className="relative z-0 group">
                              <button
                                disabled={hasVoted}
                                onClick={() => handleCastVote(opt.key as any, opt.label)}
                                className={`w-full text-left rounded-xl border p-3 flex justify-between items-center relative overflow-hidden transition-all duration-300 z-10 font-sans cursor-pointer ${
                                  hasVoted
                                    ? votedOption === opt.label
                                      ? "border-classic-gold font-bold text-slate-900 bg-[#fef8eb]/40"
                                      : "border-slate-100 text-slate-500 bg-slate-50/50"
                                    : "border-slate-200 bg-white hover:border-[#e2cfad] hover:shadow-2xs text-slate-700"
                                }`}
                              >
                                <span>{opt.label}</span>
                                <span className={`font-mono text-xs ${hasVoted ? "text-slate-900 font-semibold" : "text-slate-400 group-hover:text-classic-gold font-medium"}`}>
                                  {hasVoted ? `${percent}% (${opt.votes} votes)` : "Vote +"}
                                </span>
                              </button>
                              
                              {/* Background Animated Progress bar block representing total count */}
                              {hasVoted && (
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${percent}%` }}
                                  transition={{ duration: 0.65, ease: "easeOut" }}
                                  className={`absolute top-0 left-0 h-full ${opt.color} opacity-[0.06] rounded-xl z-0 pointer-events-none`}
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex justify-between text-[10px] text-slate-400 font-semibold uppercase tracking-wider font-sans border-t border-slate-50 pt-3">
                        <span>Cluster: poll_node_us_east</span>
                        <span>Aggregate Session Votes: {totalVotes}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulator layout: ROOMSAFE */}
                {activeTabDetail === "simulator" && selectedProject.id === "roomsafe" && (
                  <div className="space-y-4 animate-fade-in">
                    
                    {/* Security role configuration switches */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border border-[#e2cfad]/30 p-4 bg-slate-50 rounded-xl gap-3">
                      <div>
                        <span className="font-sans text-xs font-bold text-slate-800 uppercase block tracking-wide">
                          JWT Mock Authority Roles
                        </span>
                        <p className="text-[11px] text-slate-500 font-sans">
                          Toggle privileges to test FastAPI backend guards intercepting overlapping reservation checks.
                        </p>
                      </div>

                      <div className="flex bg-slate-200/60 p-0.5 rounded-lg border border-slate-200">
                        {[
                          { r: "visitor", label: "Visitor" },
                          { r: "engineer", label: "Engineer" },
                          { r: "admin", label: "Admin Override" }
                        ].map(item => (
                          <button
                            key={item.r}
                            onClick={() => { sfx.playTick(); setUserRole(item.r as any); }}
                            className={`px-2.5 py-1 font-sans text-[10px] font-bold rounded-md transition-colors cursor-pointer ${
                              userRole === item.r 
                                ? "bg-white text-classic-gold shadow-3xs font-extrabold border-b border-classic-amber/20" 
                                : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Booking parameters custom name input */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={customVoterName}
                        onChange={(e) => setCustomVoterName(e.target.value)}
                        placeholder="Assign Client Reserved Name (e.g., Raja Saini Interviewer)"
                        className="w-full bg-slate-50 border border-slate-250 rounded-lg px-3.5 py-1.5 text-xs text-slate-800 font-sans focus:outline-none focus:border-classic-gold"
                      />
                      <button
                        onClick={resetRoomSafeSchedule}
                        className="px-3 border border-[#e2cfad]/45 hover:border-[#e2cfad] hover:bg-slate-50 text-[11px] text-slate-650 font-sans font-bold rounded-lg cursor-pointer shrink-0"
                      >
                        Reset Booking Matrix
                      </button>
                    </div>

                    {/* Interactive scheduling card grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 font-sans text-xs">
                      {roomSchedule.map((s) => {
                        const isBooked = s.status === "booked";
                        return (
                          <div 
                            key={s.id} 
                            className={`rounded-xl border p-3 flex flex-col justify-between transition-all duration-300 ${
                              isBooked 
                                ? "border-slate-200 bg-slate-100/50 text-slate-500" 
                                : "border-slate-200 bg-white hover:border-classic-gold/30 hover:bg-classic-cream/25 shadow-2xs"
                            }`}
                          >
                            <div>
                              <div className="flex justify-between items-center mb-1.5">
                                <span className="font-mono text-[9px] text-slate-400 font-bold uppercase">{s.slot}</span>
                                <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                                  isBooked ? "bg-slate-250 text-slate-500" : "bg-[#f4fbf7] text-emerald-700 border border-emerald-100"
                                }`}>
                                  {isBooked ? "Booked" : "Open"}
                                </span>
                              </div>
                              <h4 className="font-sans text-xs font-extrabold text-slate-900">{s.name}</h4>
                            </div>
                            
                            <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                              {isBooked ? (
                                <span className="text-[10px] italic text-slate-400 font-sans truncate pr-2">By: {s.bookedBy}</span>
                              ) : (
                                <span className="text-[10px] text-slate-400 font-semibold uppercase">No active overlapping</span>
                              )}
                              
                              <button
                                onClick={() => handleReserveRoom(s.id, s.name, s.slot)}
                                disabled={isBooked}
                                className={`font-sans text-[10px] font-bold rounded px-2.5 py-1 transition-all cursor-pointer ${
                                  isBooked
                                    ? "bg-slate-105 text-slate-400 cursor-not-allowed"
                                    : "bg-classic-royal text-white hover:bg-classic-indigo border border-classic-amber/20 shadow-3xs"
                                }`}
                              >
                                {isBooked ? "Reserved" : "Reserve"}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Simulation database updates logs inline */}
                    <div className="rounded-xl bg-slate-950 p-3 h-24 overflow-y-auto font-mono text-[9px] text-slate-400 border border-slate-900 scrollbar-thin">
                      <div className="text-classic-gold font-bold mb-1">// REAL-TIME FASTAPI SQL LOGS TICKER:</div>
                      {bookingLogs.map((log, i) => (
                        <div key={i} className="truncate">
                          <span className="text-slate-600 mr-2 font-light">[{new Date().toLocaleTimeString()}]</span>
                          {log}
                        </div>
                      ))}
                    </div>

                  </div>
                )}

                {/* Simulator layout: CHATBOT */}
                {activeTabDetail === "simulator" && selectedProject.id === "chatbot" && (
                  <div className="space-y-4 animate-fade-in font-sans">
                    <div className="rounded-xl border border-classic-amber/20 bg-[#fef8eb] p-4 text-xs flex gap-3 text-classic-gold leading-normal">
                      <MessageSquare className="h-4 w-4 shrink-0 mt-0.5 text-classic-amber animate-pulse" />
                      <div>
                        <span className="font-bold">Gemini SDK Playground API:</span> Probe Raja's expertise dynamically. Click quick prompts or type full questions below to parse real token conversions inside the proxy gateway.
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#e2cfad]/30 bg-white p-4 space-y-4 shadow-3xs">
                      {/* Presets Grid */}
                      <div className="flex flex-wrap gap-2">
                        {[
                          "What is Raja's core stack?",
                          "Tell me about JobSy.",
                          "Is Raja looking for full-time work?"
                        ].map((q, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSendChatbotMessage(q)}
                            disabled={chatbotIsTyping}
                            className="bg-slate-50 border border-[#e2cfad]/30 hover:border-classic-gold hover:bg-classic-cream/20 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-slate-700 transition-all cursor-pointer shadow-3xs"
                          >
                            {q}
                          </button>
                        ))}
                      </div>

                      {/* Conversation Bubbles viewport */}
                      <div className="h-48 border border-slate-100 rounded-xl bg-slate-50/50 p-3 overflow-y-auto space-y-3 scrollbar-thin">
                        {chatbotMessages.map((m) => {
                          const isAI = m.role === "assistant";
                          return (
                            <div key={m.id} className={`flex ${isAI ? "" : "justify-end"}`}>
                              <div className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                                isAI 
                                  ? "bg-white border border-slate-200 text-slate-700 shadow-3xs" 
                                  : "bg-classic-royal text-white border border-transparent shadow-xs"
                              }`}>
                                <p>{m.text}</p>
                              </div>
                            </div>
                          );
                        })}
                        {chatbotIsTyping && (
                          <div className="flex">
                            <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-400 text-xs flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-classic-gold animate-bounce" />
                              <span className="h-1.5 w-1.5 rounded-full bg-classic-gold animate-bounce delay-100" />
                              <span className="h-1.5 w-1.5 rounded-full bg-classic-gold animate-bounce delay-200" />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Chat Input row */}
                      <form 
                        onSubmit={(e) => { e.preventDefault(); handleSendChatbotMessage(chatbotInput); }}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          value={chatbotInput}
                          onChange={(e) => setChatbotInput(e.target.value)}
                          placeholder="How did Raja configure the Gemini server-side routing?"
                          className="w-full bg-slate-50 border border-slate-250 rounded-lg px-3 py-2 text-xs text-slate-800 font-sans focus:outline-none focus:border-classic-gold"
                        />
                        <button
                          type="submit"
                          disabled={chatbotIsTyping || !chatbotInput.trim()}
                          className="px-4 py-2 bg-classic-royal hover:bg-classic-indigo text-white font-bold text-xs rounded-lg cursor-pointer transition-all border border-classic-amber/20 shrink-0"
                        >
                          Send
                        </button>
                      </form>
                    </div>
                  </div>
                )}

                {/* Simulator layout: PARALLAX */}
                {activeTabDetail === "simulator" && selectedProject.id === "parallax" && (
                  <div className="space-y-4 animate-fade-in font-sans">
                    <div className="rounded-xl border border-classic-amber/20 bg-[#fef8eb] p-4 text-xs flex gap-3 text-classic-gold leading-normal">
                      <Sliders className="h-4 w-4 shrink-0 mt-0.5 text-classic-amber animate-pulse" />
                      <div>
                        <span className="font-bold">GSAP Scroll-Timeline Simulator:</span> Move the slider below to trigger live matrix offsets. Watch different card depths translate at disjoint speeds, ensuring smooth 60 FPS visual kinetics.
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#e2cfad]/30 bg-white p-5 space-y-6 shadow-3xs">
                      {/* Coordinator HUD */}
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">
                        <span>Background Offset: {(parallaxOffset * 0.15).toFixed(1)}px</span>
                        <span>Foreground Offset: {(parallaxOffset * 0.85).toFixed(1)}px</span>
                      </div>

                      {/* Interactive sandbox canvas */}
                      <div className="relative h-44 bg-slate-950 rounded-2xl overflow-hidden border border-slate-900 flex items-center justify-center">
                        {/* Stars background - Layer 1 */}
                        <div 
                          style={{ transform: `translateX(${parallaxOffset * 0.15}px)` }}
                          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:16px_16px] transition-transform duration-75"
                        />

                        {/* Middle dynamic card - Layer 2 */}
                        <div 
                          style={{ transform: `scale(1.02) translateX(${parallaxOffset * 0.45}px) rotate(${parallaxOffset * 0.05}deg)` }}
                          className="absolute w-44 h-24 bg-gradient-to-tr from-[#1a1102] to-[#2e210a] rounded-xl border border-classic-amber/20 p-4 transition-transform duration-100 shadow-lg flex flex-col justify-between"
                        >
                          <span className="font-mono text-[8px] text-classic-gold tracking-widest font-extrabold uppercase">3D DEPTH ENGINE</span>
                          <span className="font-serif text-sm font-bold text-white tracking-wide">RAJA SAINI</span>
                        </div>

                        {/* Foreground label badge - Layer 3 */}
                        <div 
                          style={{ transform: `translateX(${parallaxOffset * 0.85}px)` }}
                          className="absolute bottom-5 right-20 bg-classic-royal border border-classic-gold/30 text-white text-[9px] font-sans font-bold px-3 py-1 rounded-full shadow-md transition-transform duration-150"
                        >
                          GPU ACCELERATED
                        </div>
                      </div>

                      {/* Controls Area */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-600 font-bold">
                          <span>Scroll Left (-100px)</span>
                          <span>Reset</span>
                          <span>Scroll Right (+100px)</span>
                        </div>
                        <input
                          type="range"
                          min="-100"
                          max="100"
                          value={parallaxOffset}
                          onChange={(e) => setParallaxOffset(parseInt(e.target.value))}
                          className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-classic-gold"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulator layout: JOBSY */}
                {activeTabDetail === "simulator" && selectedProject.id === "jobsy" && (
                  <div className="space-y-4 animate-fade-in font-sans">
                    <div className="rounded-xl border border-classic-amber/20 bg-[#fef8eb] p-4 text-xs flex gap-3 text-classic-gold leading-normal">
                      <Briefcase className="h-4 w-4 shrink-0 mt-0.5 text-classic-amber animate-pulse" />
                      <div>
                        <span className="font-bold">Mongoose Schema Recruiter Playground:</span> Search jobs, configure standard workspace filters, or trigger instant applicant CV submissions directly to database logs below.
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#e2cfad]/30 bg-white p-4 space-y-4 shadow-3xs">
                      {/* Search Bar / Filter Node */}
                      <div className="flex gap-2 items-center">
                        <div className="relative w-full">
                          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                          <input
                            type="text"
                            value={jobsySearch}
                            onChange={(e) => setJobsySearch(e.target.value)}
                            placeholder="Search active roles (e.g. Node, Python)..."
                            className="w-full bg-slate-50 border border-slate-250 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-800 font-sans focus:outline-none focus:border-classic-gold"
                          />
                        </div>
                        <select
                          value={jobsyCategory}
                          onChange={(e) => setJobsyCategory(e.target.value)}
                          className="bg-slate-50 border border-slate-250 rounded-lg px-2.5 py-1.5 text-xs text-slate-705 focus:outline-none focus:border-classic-gold cursor-pointer"
                        >
                          <option value="All">All Categories</option>
                          <option value="Full Stack">Full Stack</option>
                          <option value="Backend">Backend</option>
                          <option value="Frontend">Frontend</option>
                          <option value="Data Science">Data Science</option>
                        </select>
                      </div>

                      {/* Displaying Jobs list queue */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {jobsyList
                          .filter(j => 
                            (jobsyCategory === "All" || j.category === jobsyCategory) &&
                            (j.title.toLowerCase().includes(jobsySearch.toLowerCase()) || j.company.toLowerCase().includes(jobsySearch.toLowerCase()))
                          )
                          .map((job) => {
                            const isApplied = jobsyAppliedList.includes(job.id);
                            return (
                              <div key={job.id} className="border border-slate-105 rounded-xl p-3 bg-slate-50/50 flex flex-col justify-between space-y-3">
                                <div>
                                  <div className="flex justify-between items-start">
                                    <span className="bg-white border border-[#e2cfad]/30 px-2 py-0.5 rounded text-[8px] font-mono text-classic-gold font-bold uppercase">{job.category}</span>
                                    <span className="text-[10px] text-slate-400 font-bold">{job.salary}</span>
                                  </div>
                                  <h4 className="text-xs font-extrabold text-slate-900 mt-1">{job.title}</h4>
                                  <p className="text-[10px] text-slate-500 font-medium">{job.company} • {job.location}</p>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleApplyJob(job.id, job.title)}
                                  disabled={isApplied}
                                  className={`w-full py-1.5 font-bold text-[10px] rounded-lg cursor-pointer transition-all ${
                                    isApplied 
                                      ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                                      : "bg-classic-royal text-white hover:bg-classic-indigo border border-classic-amber/25 shadow-3xs"
                                  }`}
                                >
                                  {isApplied ? "Application Filed" : "Submit Live Application"}
                                </button>
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulator layout: SENTIMENT */}
                {activeTabDetail === "simulator" && selectedProject.id === "sentiment" && (
                  <div className="space-y-4 animate-fade-in font-sans">
                    <div className="rounded-xl border border-classic-amber/20 bg-[#fef8eb] p-4 text-xs flex gap-3 text-classic-gold leading-normal">
                      <TrendingUp className="h-4 w-4 shrink-0 mt-0.5 text-classic-amber animate-pulse" />
                      <div>
                        <span className="font-bold">Linguistic Python Predictor CLI:</span> Type customized text or select sample vectors to calculate sentiment classification scores and SVM confidence ratios instantly.
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#e2cfad]/30 bg-white p-4 space-y-4 shadow-3xs">
                      {/* Presets Row */}
                      <div className="flex gap-2">
                        {[
                          { text: "Outstanding performance! Slashed web response latency by 20%!", label: "Positive" },
                          { text: "Heavy double-booking error crash, terrible SQLite memory leak.", label: "Negative" }
                        ].map((item, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => { setSentimentInput(item.text); handleEvaluateSentiment(item.text); }}
                            className="bg-slate-50 border border-slate-200 px-2 rounded-lg text-[10px] text-slate-655 font-bold py-1 hover:border-classic-gold transition-colors cursor-pointer"
                          >
                            Load {item.label} Check
                          </button>
                        ))}
                      </div>

                      {/* Text Input Block */}
                      <textarea
                        value={sentimentInput}
                        onChange={(e) => setSentimentInput(e.target.value)}
                        placeholder="Write something about Raja's projects..."
                        rows={3}
                        className="w-full bg-slate-50 border border-slate-250 rounded-xl px-3 py-2 text-xs text-slate-800 font-sans focus:outline-none focus:border-classic-gold resize-none"
                      />

                      <button
                        type="button"
                        onClick={() => handleEvaluateSentiment(sentimentInput)}
                        disabled={isSentimentEvaluating || !sentimentInput.trim()}
                        className="px-4 py-2 bg-classic-royal text-white text-xs font-bold rounded-lg border border-classic-amber/25 hover:bg-classic-indigo cursor-pointer transition-all flex items-center justify-center gap-1.5"
                      >
                        {isSentimentEvaluating ? "Computing vectors..." : "Execute Sentiment Prediction"}
                      </button>

                      {/* Predict Results Dials */}
                      {sentimentResult && (
                        <div className="p-3 border border-slate-100 rounded-xl bg-slate-50/50 space-y-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-550 font-bold">Predicted Sentiment Class:</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              sentimentResult.label === "POSITIVE" 
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                                : sentimentResult.label === "NEGATIVE" 
                                ? "bg-red-50 text-red-700 border border-red-100" 
                                : "bg-slate-100 text-slate-600 border border-slate-200"
                            }`}>
                              {sentimentResult.label}
                            </span>
                          </div>

                          {/* Confidence bar meter */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[10px] text-slate-450 font-bold font-mono">
                              <span>Model Confidence</span>
                              <span>{sentimentResult.confidence}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${sentimentResult.confidence}%` }}
                                transition={{ duration: 0.5 }}
                                className={`h-full ${
                                  sentimentResult.label === "POSITIVE" 
                                    ? "bg-emerald-500" 
                                    : sentimentResult.label === "NEGATIVE" 
                                    ? "bg-red-500" 
                                    : "bg-slate-400"
                                }`}
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Report view: Specs Specifications */}
                {activeTabDetail === "specs" && (
                  <div className="space-y-4 font-sans text-xs leading-relaxed animate-fade-in text-slate-600 select-all">
                    <p className="text-slate-700 font-medium">
                      {selectedProject.longDescription}
                    </p>
                    <ul className="space-y-2.5 list-disc list-inside bg-[#fef8eb] p-4 rounded-xl border border-classic-amber/20">
                      {selectedProject.bullets.map((bullet, idx) => (
                        <li key={idx} className="hover:text-slate-900 transition-colors">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    
                    {/* Specs badges mapping */}
                    <div className="pt-2 border-t border-slate-100">
                      <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                        Validated Systems Integration Stack:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.technologies.map(tech => (
                          <span key={tech} className="rounded-full bg-slate-100 border border-slate-200/60 px-3 py-0.5 text-[9px] font-bold text-slate-600">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Console view: Deployment console Play triggers */}
                {activeTabDetail === "console" && (
                  <div className="space-y-4 animate-fade-in">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Cpu className="h-4 w-4 text-emerald-600" />
                        <span className="font-sans text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Virtual Deployment Node
                        </span>
                      </div>
                      <button
                        id="btn-trigger-deploy"
                        onClick={handleRunDeployment}
                        disabled={isDeploying}
                        className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-sans text-xs font-bold transition-all duration-300 cursor-pointer ${
                          deployStep === 2
                            ? "bg-[#e2cfad]/30 text-classic-royal border border-classic-gold/30"
                            : isDeploying
                            ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                            : "bg-classic-royal text-white hover:bg-classic-indigo shadow-xs border border-classic-amber/25"
                        }`}
                      >
                        <Play className={`h-3.5 w-3.5 ${isDeploying ? "animate-spin text-classic-amber" : ""}`} />
                        {deployStep === 2 ? "Re-Deploy Suite" : isDeploying ? "Spawning..." : "Deploy Service"}
                      </button>
                    </div>

                    {/* Glowing Console screen */}
                    <div className="rounded-2xl bg-slate-950 p-4 border border-slate-900 relative h-[180px] flex flex-col justify-between overflow-hidden shadow-inner font-mono">
                      {/* Scrolling Logs */}
                      <div className="font-mono text-[10px] text-classic-amber space-y-1 h-[125px] overflow-y-auto scrollbar-thin">
                        {activeLogs.map((log, idx) => (
                          <div key={idx} className="truncate tracking-wide leading-normal">
                            <span className="text-slate-600 select-none mr-2 font-light">[{new Date().toLocaleTimeString()}]</span>
                            {log}
                          </div>
                        ))}
                      </div>

                      {/* Status HUD of container */}
                      <div className="flex justify-between items-center border-t border-slate-900 pt-2 mt-2">
                        <div className="flex items-center gap-1.5">
                          <span className={`h-1.5 w-1.5 rounded-full ${deployStep === 2 ? "bg-emerald-500 animate-pulse" : isDeploying ? "bg-yellow-500 animate-ping" : "bg-red-500"}`} />
                          <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-semibold">
                            Container Status: {deployStep === 2 ? "ONLINE" : isDeploying ? "BUILDING" : "STANDBY"}
                          </span>
                        </div>
                        <div className="font-mono text-[9px] text-emerald-400 font-bold uppercase tracking-wider">
                          {deployStep === 2 ? "Stable (Port: 3000)" : isDeploying ? "Linking pipeline" : "Idle"}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

              </div>

              {/* Dynamic System Stats Grid */}
              <div className="grid grid-cols-2 gap-4 border-t border-[#e2cfad]/30 pt-5 sm:grid-cols-4">
                {selectedProject.stats.map((stat, idx) => (
                  <div key={idx} className="rounded-xl bg-classic-cream/55 p-3 text-center border border-[#e2cfad]/30 hover:border-classic-amber/40 transition-colors shadow-3xs">
                    <div className="font-serif text-sm font-bold text-classic-royal">{stat.value}</div>
                    <div className="font-sans text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
