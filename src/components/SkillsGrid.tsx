import React, { useState } from "react";
import { Code, Layers, Server, Database, Play, FileCode, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { skillCategories } from "../data";
import { SkillItem } from "../types";
import { sfx } from "./WebAudioSFX";

export default function SkillsGrid() {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(skillCategories[0].skills[0]);
  const [copied, setCopied] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileOutput, setCompileOutput] = useState<string>("// Select a skill or click 'Execute Script' to compile testing scenarios.");

  const iconMap: Record<string, any> = {
    code: Code,
    layers: Layers,
    server: Server,
    database: Database,
  };

  const handleSelectSkill = (skill: SkillItem) => {
    sfx.playClick();
    setSelectedSkill(skill);
    setCopied(false);
    setIsCompiling(false);
    setCompileOutput(`// Switched syntax workspace to: ${skill.name}\n// Ready for static analysis and validation...`);
  };

  const copyCode = () => {
    sfx.playTick();
    navigator.clipboard.writeText(selectedSkill.codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const executeCodeSim = () => {
    sfx.playCompile();
    setIsCompiling(true);
    setCompileOutput(`[SYSTEM] Starting compilation for ${selectedSkill.name} verification engine...\n`);
    
    setTimeout(() => {
      setCompileOutput(prev => prev + `[COMPILING] Analyzing references and memory safety profiles...\n`);
    }, 450);

    setTimeout(() => {
      setCompileOutput(prev => prev + `[TESTING] Running 4 core regression specs...\n`);
    }, 900);

    setTimeout(() => {
      setIsCompiling(false);
      sfx.playSuccess();
      setCompileOutput(prev => 
        prev + 
        `[SUCCESS] 4/4 passing metrics verified on ${selectedSkill.name}.\n` + 
        `[BENCHMARK] Exited with code 0 (evaluation latency: ${(Math.random() * 4 + 2).toFixed(1)}ms).\n` +
        `[STATUS] Raja's proficiency with ${selectedSkill.name} is verified at ${selectedSkill.level}%.`
      );
    }, 1400);
  };

  return (
    <div id="skills-section" className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      {/* Structural Title */}
      <div className="mb-8">
        <h2 className="font-serif text-sm font-bold text-slate-850 uppercase tracking-widest mb-3 border-b border-[#e2cfad]/30 pb-2 flex items-center justify-between">
          <span><span className="text-classic-gold italic">02.</span> Technical Skills Matrix</span>
          <span className="h-0.5 w-16 bg-classic-amber/35" />
        </h2>
        <p className="text-sm text-slate-500 font-sans font-medium">
          Select any technology module below to display production-grade code configurations and execute testing queries.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        
        {/* Core Categories & Node Knuckles (Left Columns) */}
        <div className="space-y-6 lg:col-span-7">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skillCategories.map((cat, idx) => {
              const IconComponent = iconMap[cat.icon] || Code;
              return (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="rounded-2xl border border-[#e2cfad]/45 bg-white p-5 shadow-sm classic-card-shadow classic-card-hover"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#fef8eb] text-classic-gold border border-classic-amber/25">
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <h3 className="font-serif text-xs font-bold tracking-wider text-classic-royal uppercase">
                      {cat.title}
                    </h3>
                  </div>

                  {/* Individual Skills Knuckles */}
                  <div className="space-y-2.5">
                    {cat.skills.map((skill) => {
                      const isChosen = selectedSkill.name === skill.name;
                      return (
                        <motion.button
                          key={skill.name}
                          onClick={() => handleSelectSkill(skill)}
                          id={`skill-btn-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, "")}`}
                          whileHover={{ scale: 1.015, x: 2 }}
                          whileTap={{ scale: 0.985 }}
                          className={`group w-full rounded-xl border p-2.5 text-left transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                            isChosen
                              ? "border-classic-gold bg-[#fef8eb]/25 text-slate-900 shadow-3xs"
                              : "border-slate-200 bg-white hover:border-[#e2cfad] text-slate-600 hover:text-slate-900 shadow-3xs"
                          }`}
                        >
                          <div className="flex w-full items-center justify-between font-sans text-xs font-semibold">
                            <span className="group-hover:text-classic-gold transition-colors">
                              {skill.name}
                            </span>
                            <span className="text-xs text-classic-gold">{skill.level}%</span>
                          </div>
                          
                          {/* Modern Level bar with dynamic Framer Motion animation */}
                          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                            <motion.div 
                              className={`h-full rounded-full ${
                                isChosen ? "bg-classic-gold" : "bg-slate-300 group-hover:bg-classic-gold/60"
                              }`}
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                            />
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Live Syntax Compiler & Sandbox Console (Right Columns) - Animated */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-[#e2cfad]/75 bg-white shadow-sm flex flex-col h-[525px] overflow-hidden classic-card-shadow">
            
            {/* Compiler Header Bar */}
            <div className="flex items-center justify-between bg-[#fef8eb] px-4 py-3 border-b border-[#e2cfad]/30">
              <div className="flex items-center gap-2 font-mono text-xs">
                <FileCode className="h-4 w-4 text-classic-amber" />
                <span className="font-sans text-xs font-bold text-classic-royal">
                  {selectedSkill.name} Setup
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300 animate-pulse" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              </div>
            </div>

            {/* Sandbox Editor Stage */}
            <div className="p-4 flex-1 bg-slate-950 font-mono text-xs text-slate-300 overflow-y-auto relative flex flex-col justify-between">
              
              {/* Actual Code Sandbox Block with quick enter transition */}
              <div className="mb-4">
                <div className="flex items-start gap-4">
                  <div className="text-slate-600 select-none text-right font-light pr-2 border-r border-slate-900 h-full space-y-1">
                    <div>1</div>
                    <div>2</div>
                    <div>3</div>
                    <div>4</div>
                    <div>5</div>
                    <div>6</div>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.pre 
                      key={selectedSkill.name}
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.2 }}
                      className="text-slate-200 whitespace-pre overflow-x-auto leading-relaxed select-all"
                    >
                      {selectedSkill.codeExample}
                    </motion.pre>
                  </AnimatePresence>
                </div>
              </div>

              {/* Utility Button Actions inside Editor */}
              <div className="flex justify-end gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-900">
                <button
                  id="btn-copy-code"
                  onClick={copyCode}
                  className="flex items-center gap-1 rounded bg-slate-950 px-2.5 py-1 text-[11px] text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  {copied ? "Copied" : "Copy Code"}
                </button>
                <button
                  id="btn-run-compile"
                  onClick={executeCodeSim}
                  disabled={isCompiling}
                  className={`flex items-center gap-1.5 rounded px-3 py-1 text-[11px] font-semibold transition-all duration-300 cursor-pointer ${
                    isCompiling
                      ? "bg-emerald-950 text-emerald-400 cursor-not-allowed"
                      : "bg-classic-royal text-white hover:bg-classic-indigo border border-classic-amber/20 shadow-sm"
                  }`}
                >
                  <Play className={`h-3 w-3 ${isCompiling ? "animate-spin text-classic-amber" : ""}`} />
                  {isCompiling ? "Running..." : "Execute Script"}
                </button>
              </div>

              {/* Real-Time Mock Test Suite Compile Log Output */}
              <div className="mt-4 border-t border-slate-900 pt-4 flex-1 flex flex-col justify-end min-h-[140px]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-slate-500" />
                    <span className="text-[10px] text-classic-gold uppercase tracking-widest font-mono font-bold">
                      Execution Output Terminal
                    </span>
                  </div>
                  {isCompiling && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e2cfad] animate-pulse" />
                  )}
                </div>
                <div className="rounded-lg bg-slate-950 p-3 h-28 overflow-y-auto text-slate-300 text-[11px] font-mono whitespace-pre-wrap leading-normal border border-slate-900 scrollbar-thin">
                  {compileOutput}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
