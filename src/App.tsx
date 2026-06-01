import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  GraduationCap, 
  Award, 
  ShieldCheck, 
  BookmarkCheck,
  ChevronRight,
  Info,
  Terminal,
  Cpu,
  Code
} from "lucide-react";
import ConsoleHeader from "./components/ConsoleHeader";
import ProjectsShowcase from "./components/ProjectsShowcase";
import SkillsGrid from "./components/SkillsGrid";
import { experiences, education, achievements, certifications } from "./data";
import { sfx } from "./components/WebAudioSFX";

export default function App() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isMuted, setIsMuted] = useState(true); // Default to muted for policy, can toggle in header
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [activeDiagnosticText, setActiveDiagnosticText] = useState("");

  const handleTriggerScan = () => {
    setIsDiagnosticRunning(true);
    setActiveDiagnosticText("Scanning memory registers...");
    
    setTimeout(() => {
      setActiveDiagnosticText("Evaluating systems alignment...");
    }, 450);

    setTimeout(() => {
      setActiveDiagnosticText("Optimizing core pipeline...");
    }, 900);

    setTimeout(() => {
      setActiveDiagnosticText("System verified: 0 errors.");
    }, 1450);

    setTimeout(() => {
      setIsDiagnosticRunning(false);
    }, 1800);
  };

  const handlePrimaryClick = () => {
    sfx.playClick();
  };

  return (
    <div className="min-h-screen bg-classic-cream text-slate-800 font-sans selection:bg-classic-gold/15 selection:text-classic-royal overflow-x-hidden blueprint-dot-grid pb-12">
      
      {/* Diagnostic Scan HUD Overlay */}
      {isDiagnosticRunning && (
        <div className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-classic-royal/15 backdrop-blur-[3px] transition-all duration-300">
          <div className="rounded-2xl border-2 border-classic-amber/40 bg-white p-6 shadow-2xl font-sans text-xs text-slate-900 flex flex-col items-center gap-3 animate-bounce">
            <Cpu className="h-6 w-6 animate-spin text-classic-amber" />
            <span className="font-serif font-bold tracking-wider uppercase text-classic-royal">{activeDiagnosticText}</span>
          </div>
        </div>
      )}

      {/* Shared Header Navigation HUD */}
      <ConsoleHeader 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        onScanTrigger={handleTriggerScan}
      />

      {/* Main Grid Wrapper */}
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="focus:outline-none"
          >
            {/* Profile Card & Bio Header Block (Visible on profile tab) */}
            {activeTab === "profile" && (
              <div className="space-y-8 animate-fade-in">
                
                {/* Split layout: bio overview as physical paper card & systems specs console */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  
                  {/* Profile Card Summary */}
                  <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between rounded-2xl border border-[#e2cfad]/70 bg-white p-6 shadow-sm classic-card-shadow classic-card-hover">
                    <div>
                      <div className="flex items-center gap-4">
                        {/* Visual Avatar Blueprint */}
                        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-classic-royal font-display text-lg font-bold text-classic-amber shrink-0 shadow-md border border-classic-amber/40">
                          RS
                          <div className="absolute inset-1 rounded-xl border border-white/10" />
                          <div className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                        </div>
                        <div>
                          <h2 className="font-serif text-2xl font-bold tracking-tight text-classic-royal">Raja Saini</h2>
                          <p className="font-sans text-xs font-bold text-classic-gold uppercase tracking-wider mt-1">Software Engineer</p>
                          <p className="text-xs text-slate-400 mt-1 font-medium">SRM IST Ghaziabad • B.Tech CSE</p>
                        </div>
                      </div>

                      <p className="mt-5 text-xs text-slate-550 leading-relaxed font-sans">
                        Full Stack Developer skilled in building scalable and responsive web applications using React.js, Next.js, Node.js, Nest.js, Express.js, MongoDB, and REST APIs. Experienced in developing modern user interfaces, backend services, database management, and high-performance Web solutions.
                      </p>

                      {/* Sound Guidance Invite banner */}
                      {isMuted && (
                        <div className="mt-4 rounded-xl border border-classic-amber/20 bg-classic-cream/70 px-3 py-2 text-[11px] text-classic-gold flex items-center gap-2 font-sans font-bold">
                          <Info className="h-3.5 w-3.5 shrink-0 text-classic-amber" />
                          <span>Auditory feedback loaded. Enable click sounds using the volume toggle!</span>
                        </div>
                      )}

                      {/* High Level Metrics Cards */}
                      <div className="mt-5 grid grid-cols-2 gap-4">
                        <div className="rounded-xl bg-classic-cream/55 p-3.5 border border-classic-amber/20 text-center shadow-3xs hover:border-classic-amber/40 transition-colors">
                          <span className="font-serif text-2xl font-bold text-classic-royal">8.34</span>
                          <p className="font-sans text-[9px] uppercase tracking-widest text-slate-500 font-bold mt-1">B.Tech CGPA</p>
                        </div>
                        <div className="rounded-xl bg-classic-cream/55 p-3.5 border border-classic-amber/20 text-center shadow-3xs hover:border-classic-amber/40 transition-colors">
                          <span className="font-serif text-2xl font-bold text-classic-gold">15+</span>
                          <p className="font-sans text-[9px] uppercase tracking-widest text-slate-500 font-bold mt-1">REST APIs Deployed</p>
                        </div>
                      </div>
                    </div>

                    {/* Contacts list */}
                    <div className="mt-6 border-t border-[#e2cfad]/30 pt-5 space-y-3 font-sans text-xs font-semibold">
                      <div className="flex items-center gap-2.5 text-slate-500">
                        <MapPin className="h-4 w-4 text-classic-amber shrink-0" />
                        <span>Ghaziabad, Uttar Pradesh, India</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-slate-500">
                        <Mail className="h-4 w-4 text-classic-amber shrink-0" />
                        <a href="mailto:rajasaini092004@gmail.com" onClick={handlePrimaryClick} className="text-slate-600 hover:text-classic-gold transition-colors">
                          rajasaini092004@gmail.com
                        </a>
                      </div>
                      <div className="flex items-center gap-2.5 text-slate-505">
                        <Phone className="h-4 w-4 text-classic-amber shrink-0" />
                        <a href="tel:+917417294040" onClick={handlePrimaryClick} className="text-slate-660 hover:text-classic-gold transition-colors">
                          +91 7417294040
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Technical Node Specs container (Right columns) */}
                  <div className="lg:col-span-12 xl:col-span-7 flex flex-col justify-between rounded-xl border border-[#e2cfad]/70 bg-white p-6 shadow-sm classic-card-shadow classic-card-hover h-[420px] relative">
                    <div className="flex items-center justify-between border-b border-[#e2cfad]/30 pb-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4 text-classic-amber" />
                        <span className="font-mono text-[11px] font-bold text-classic-royal uppercase tracking-wider">
                          system_overview.sh
                        </span>
                      </div>
                      <span className="h-2 w-2 rounded-full bg-classic-amber animate-pulse" />
                    </div>

                    {/* Minimal terminal logging output list */}
                    <div className="flex-1 overflow-y-auto space-y-3 font-mono text-xs pr-2 text-slate-600">
                      <div>
                        <span className="text-slate-400">$</span> fetch --credentials --all
                      </div>
                      <div className="text-slate-650 border-l-2 border-classic-amber pl-3.5 leading-relaxed space-y-1 bg-classic-cream/50 py-1.5 rounded-r-lg">
                        <div><span className="text-slate-800 font-extrabold">LANGUAGES:</span> JavaScript, Python, Java, C++</div>
                        <div><span className="text-slate-800 font-extrabold">DATABASES:</span> MongoDB, PostgreSQL, SQL, SQLite</div>
                        <div><span className="text-slate-800 font-extrabold">DEVOPS:</span> AWS, Docker, Git, CI/CD pipelines</div>
                        <div><span className="text-slate-800 font-extrabold">ARCHITECTURE:</span> MVC, REST, API Integrations, WebSockets</div>
                      </div>
                      <div>
                        <span className="text-slate-400">$</span> run system-check --verbose
                      </div>
                      <div className="text-slate-650 border-l-2 border-[#e2cfad] pl-3.5 leading-relaxed space-y-1 bg-classic-cream/45 py-1.5 rounded-r-lg">
                        <div>[OK] Mathematics Olympiad: Two-time Gold Medalist</div>
                        <div>[OK] SRM IST Hackathon for Full Stack: Runner-Up</div>
                        <div>[OK] Competitive Programming: Top 10% on Leetcode</div>
                      </div>
                      <div>
                        <span className="text-slate-400">$</span> check-active-status --user
                      </div>
                      <div className="text-emerald-700 font-bold flex items-center gap-1.5 font-sans">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        Raja Saini is fully verified and actively seeking new opportunities.
                      </div>
                    </div>

                    {/* Quick actions row */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-[#e2cfad]/30 mt-4">
                      <a
                        href="https://github.com/rajasaini01"
                        target="_blank"
                        rel="noreferrer"
                        onClick={handlePrimaryClick}
                        className="flex items-center gap-1.5 rounded-lg border border-[#e2cfad]/65 bg-white px-3.5 py-1.5 font-sans text-xs font-bold text-slate-700 hover:text-classic-royal hover:border-classic-royal transition-all cursor-pointer shadow-3xs"
                      >
                        <Github className="h-3.5 w-3.5 text-slate-500" />
                        GitHub
                      </a>
                      <a
                        href="https://www.linkedin.com/in/raja-saini09/"
                        target="_blank"
                        rel="noreferrer"
                        onClick={handlePrimaryClick}
                        className="flex items-center gap-1.5 rounded-lg border border-[#e2cfad]/65 bg-white px-3.5 py-1.5 font-sans text-xs font-bold text-classic-royal hover:text-classic-royal hover:border-classic-royal transition-all cursor-pointer shadow-3xs"
                      >
                        <Linkedin className="h-3.5 w-3.5 text-classic-amber" />
                        LinkedIn
                      </a>
                      <a
                        href="https://leetcode.com/u/AlphaRajaSAINI/"
                        target="_blank"
                        rel="noreferrer"
                        onClick={handlePrimaryClick}
                        className="flex items-center gap-1.5 rounded-lg border border-[#e2cfad]/65 bg-white px-3.5 py-1.5 font-sans text-xs font-bold text-slate-705 hover:text-classic-gold hover:border-classic-gold transition-all cursor-pointer shadow-3xs"
                      >
                        <Code className="h-3.5 w-3.5 text-classic-amber" />
                        LeetCode
                      </a>
                    </div>
                  </div>

                </div>

                {/* Academic Blueprint Block */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <div className="mb-5">
                    <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 pb-2">
                      Academic Highlights
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {education.map((edu, idx) => (
                      <div 
                        key={idx}
                        className="rounded-xl bg-slate-50 p-4 border border-slate-100 flex flex-col justify-between hover:border-blue-600/20 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between font-sans text-xs font-semibold">
                            <span className="text-slate-400">{edu.period}</span>
                            <span className="rounded-full bg-white px-2.5 py-0.5 text-[9px] text-blue-600 border border-slate-200 font-bold">{edu.performance}</span>
                          </div>
                          <h4 className="mt-3 font-sans text-sm font-bold text-slate-900">{edu.institution}</h4>
                          <p className="text-xs text-blue-600 font-semibold mt-1">{edu.degree}</p>
                          <p className="mt-2 text-xs text-slate-500 leading-relaxed">{edu.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications and credentials dual block */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  
                  {/* Achievements widget */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <div className="mb-4 flex items-center gap-2">
                      <Award className="h-4 w-4 text-blue-600" />
                      <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                        Key Achievements
                      </h3>
                    </div>
                    <ul className="space-y-2.5 font-sans text-xs text-slate-600">
                      {achievements.map((ach, idx) => (
                        <li key={idx} className="flex gap-2 items-start leading-relaxed hover:text-slate-900 transition-colors">
                          <ChevronRight className="h-4 w-4 text-blue-600 shrink-0 self-center" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Certifications widget */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <div className="mb-4 flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-blue-600" />
                      <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                        Certifications
                      </h3>
                    </div>
                    <ul className="space-y-2.5 font-sans text-xs text-slate-600">
                      {certifications.map((cert, idx) => (
                        <li key={idx} className="flex gap-2 items-start leading-relaxed hover:text-slate-900 transition-colors">
                          <BookmarkCheck className="h-4 w-4 text-blue-600 shrink-0 self-center" />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>
            )}

            {/* Modular Tabs Mapping inside central container layout */}
            {activeTab === "projects" && <ProjectsShowcase />}
            
            {activeTab === "skills" && <SkillsGrid />}

            {activeTab === "experience" && (
              <div className="mx-auto max-w-4xl px-4 py-8">
                {/* Section Title */}
                <div className="mb-8">
                  <h2 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-3 border-b border-slate-200 pb-2">
                    <span className="text-blue-600">03.</span> Work History Log
                  </h2>
                  <p className="text-sm text-slate-500 font-sans">
                    Detailed timeline of Raja's full-stack software development internships and engineered modules.
                  </p>
                </div>

                {/* Vertical timeline visual line */}
                <div className="relative border-l border-slate-200 pl-6 md:pl-10 space-y-10">
                  {experiences.map((exp) => (
                    <div 
                      key={exp.id} 
                      id={`experience-timeline-block-${exp.id}`}
                      className="relative group cursor-pointer"
                    >
                      {/* Modern Node Dot */}
                      <span className="absolute -left-[31px] md:-left-[47px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white border border-blue-600 shadow-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      </span>

                      {/* Experience Main Card */}
                      <div 
                        onClick={() => sfx.playClick()}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-blue-600/30 hover:shadow-sm transition-all duration-300"
                      >
                        
                        {/* Header elements */}
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4 mb-4">
                          <div>
                            <h3 className="font-sans text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                              {exp.role}
                            </h3>
                            <p className="font-sans text-xs text-blue-600 font-semibold mt-1">
                              {exp.company}
                            </p>
                          </div>
                          <div className="font-sans text-xs text-slate-400">
                            <div className="flex items-center gap-1 justify-end">
                              <Calendar className="h-3 w-3 text-slate-300" />
                              <span className="font-semibold">{exp.duration}</span>
                            </div>
                            <div className="flex items-center gap-1 justify-end mt-1 text-slate-400">
                              <MapPin className="h-3 w-3 text-slate-300" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Bullet Accomplishments */}
                        <ul className="space-y-2.5 font-sans text-xs text-slate-600 list-disc list-inside bg-slate-50 p-4 rounded-xl border border-slate-150 select-text mb-4 leading-relaxed">
                          {exp.bullets.map((bullet, index) => (
                            <li key={index} className="leading-relaxed hover:text-slate-800 transition-colors">
                              {bullet}
                            </li>
                          ))}
                        </ul>

                        {/* Job Specific KPI stats metrics */}
                        <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-4">
                          {exp.metrics.map((metric, index) => (
                            <div key={index} className="rounded-xl bg-slate-50 p-3 text-center border border-slate-150 hover:border-blue-200 transition-colors">
                              <span className="font-sans text-xs font-extrabold text-blue-600">{metric.value}</span>
                              <p className="font-sans text-[9px] text-slate-400 uppercase tracking-wider mt-1">{metric.label}</p>
                            </div>
                          ))}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {exp.skills.map(sk => (
                            <span key={sk} className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 font-sans text-[9px] font-semibold text-slate-500">
                              {sk}
                            </span>
                          ))}
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}


          </motion.div>
        </AnimatePresence>
      </main>

      {/* Minimalism Developer Footer */}
      <footer className="mx-auto max-w-7xl px-4 pt-12 text-center md:px-8 border-t border-slate-200 mt-12 relative">
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
          <p className="font-sans text-[10px] text-slate-400 uppercase tracking-[0.15em] text-center sm:text-left font-bold">
            Raja Saini — Portfolio System Engine
          </p>
          <p className="font-sans text-[10px] text-slate-400 text-center sm:text-right font-medium">
            © {new Date().getFullYear()} Raja Saini. Crafted on Google AI Studio Platform.
          </p>
        </div>
      </footer>

    </div>
  );
}
