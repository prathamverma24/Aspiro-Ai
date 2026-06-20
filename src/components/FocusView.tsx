import React, { useState, useEffect, useRef } from 'react';
import { 
  Flame, Zap, AlertCircle, Play, Square, TreeDeciduous, 
  RotateCcw, ShieldAlert, Award, Clock
} from 'lucide-react';

interface FocusProps {
  onAddFocusMinutes: (mins: number) => void;
  onAddTree: () => void;
  activeTreeStage: number;
  setActiveTreeStage: (stage: number) => void;
}

export default function FocusView({ 
  onAddFocusMinutes, 
  onAddTree, 
  activeTreeStage, 
  setActiveTreeStage 
}: FocusProps) {
  const [sessionMinutes, setSessionMinutes] = useState(25);
  const [secondsRemaining, setSecondsRemaining] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [distractionCount, setDistractionCount] = useState(0);
  const [historyCompleted, setHistoryCompleted] = useState<number>(0);
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Synced countdown
  useEffect(() => {
    if (isRunning) {
      countdownIntervalRef.current = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            handleSessionComplete();
            return 0;
          }
          // Dynamic tree maturation step (0 to 4 stages)
          const totalSeconds = sessionMinutes * 60;
          const ratio = (totalSeconds - prev) / totalSeconds;
          if (ratio > 0.8) setActiveTreeStage(4);
          else if (ratio > 0.6) setActiveTreeStage(3);
          else if (ratio > 0.4) setActiveTreeStage(2);
          else if (ratio > 0.2) setActiveTreeStage(1);
          
          return prev - 1;
        });
      }, 1000);
    } else {
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    }

    return () => {
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    };
  }, [isRunning, sessionMinutes]);

  const startFocus = () => {
    setIsRunning(true);
    setWarningMessage(null);
  };

  const killTreeCancel = () => {
    setIsRunning(false);
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    
    // Breaking focus kills the tree!
    setActiveTreeStage(0);
    setSecondsRemaining(sessionMinutes * 60);
    alert("💀 Oh no! You cancelled your study interval. Breaking focus killed your growing tree. Let's restart or focus to try again!");
  };

  const handleSessionComplete = () => {
    setIsRunning(false);
    if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    
    onAddFocusMinutes(sessionMinutes);
    onAddTree();
    setHistoryCompleted(prev => prev + 1);
    
    alert("✨ Splendid! You finished the deep study interval. A beautiful tree has been successfully added to your permanent Forest Archive!");
    setActiveTreeStage(0);
    setSecondsRemaining(sessionMinutes * 60);
  };

  const selectDuration = (mins: number) => {
    if (isRunning) return;
    setSessionMinutes(mins);
    setSecondsRemaining(mins * 60);
    setActiveTreeStage(0);
  };

  // Simulate Distraction site triggers (Instagram, Reddit, Youtube Shorts)
  const simulateDistractionTrigger = (app: string) => {
    if (!isRunning) {
      alert(`Simulation warning: Forest Mode is offline. When focus starts, entering ${app} triggers alarms.`);
      return;
    }
    setDistractionCount(prev => prev + 1);
    setWarningMessage(`🚨 FOCUS LOCKOUT VIOLATION: We detected an attempt to load ${app}. Stay on task! Breaking focus will execute tree decay.`);
    
    // Auto-timeout warnings
    setTimeout(() => {
      setWarningMessage(null);
    }, 6000);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" id="focus-forest-studio">
      
      {/* Forest Interactive Canvas */}
      <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-6 shadow-lg lg:col-span-2 flex flex-col justify-between items-center text-center relative overflow-hidden min-h-[360px] md:min-h-[420px]">
        {/* Warning messages simulation alert overlay */}
        {warningMessage && (
          <div className="absolute top-4 left-4 right-4 bg-rose-955/40 border border-rose-800 p-3.5 rounded-lg text-rose-300 text-xs flex gap-2.5 items-center animate-pulse z-20">
            <ShieldAlert size={16} className="shrink-0 text-rose-450 animate-bounce" />
            <p className="font-semibold text-left">{warningMessage}</p>
          </div>
        )}

        <div className="w-full">
          <h2 className="text-sm font-bold text-slate-200 uppercase tracking-widest mb-1.5 font-display">Focus Forestry Stage Canvas</h2>
          <p className="text-xs text-slate-450 max-w-sm mx-auto">
            Your tree grows in real-time as focus ticks down. Complete the session to commit it to memory.
          </p>
        </div>

        {/* Tree visual engine */}
        <div className="py-6 flex flex-col items-center">
          <div className="w-44 h-44 rounded-full border border-slate-850 flex items-center justify-center bg-slate-950/60 relative">
            {/* Tree development cycles */}
            {activeTreeStage === 0 && (
              <div className="text-6xl animate-pulse">🌱</div>
            )}
            {activeTreeStage === 1 && (
              <div className="text-6xl animate-pulse">🌿</div>
            )}
            {activeTreeStage === 2 && (
              <div className="text-7xl">🪴</div>
            )}
            {activeTreeStage === 3 && (
              <div className="text-8xl">🌳</div>
            )}
            {activeTreeStage === 4 && (
              <div className="text-9xl drop-shadow-md animate-bounce">✨🌲✨</div>
            )}

            {/* Glowing ring when active */}
            {isRunning && (
              <div className="absolute inset-0 rounded-full border-4 border-emerald-500/30 border-t-emerald-500 animate-spin" />
            )}
          </div>
          
          <p className="text-xs font-bold text-slate-300 mt-4 font-mono">
            {activeTreeStage === 0 && "Seed Sprout initialized"}
            {activeTreeStage === 1 && "Foliage stem forming (25% progress)"}
            {activeTreeStage === 2 && "Young sapling taking root (50% progress)"}
            {activeTreeStage === 3 && "Vibrant oak blooming (75% progress)"}
            {activeTreeStage === 4 && "GLORIOUS HIGH-DENSITY TIMBER! 🎉"}
          </p>
        </div>

        {/* Countdown */}
        <div className="w-full space-y-4">
          <div className="text-6xl font-black text-slate-100 tracking-wider font-mono">
            {formatTime(secondsRemaining)}
          </div>

          <div className="flex justify-center gap-3">
            {!isRunning ? (
              <button
                onClick={startFocus}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all cursor-pointer h-11"
              >
                <Play size={14} /> Start Focus Session
              </button>
            ) : (
              <button
                onClick={killTreeCancel}
                className="bg-rose-600 hover:bg-rose-500 text-white px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all cursor-pointer h-11"
              >
                <Square size={14} /> Decay and Quit Session
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Focus Controls, Stats, and Locks Simulation */}
      <div className="space-y-6">
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg space-y-4">
          <h3 className="font-bold text-slate-200 text-sm font-display tracking-tight">Focus Session Setter</h3>
          
          <div className="grid grid-cols-3 gap-2">
            {[15, 25, 45, 60, 90, 120].map(mins => (
              <button
                key={mins}
                onClick={() => selectDuration(mins)}
                disabled={isRunning}
                className={`py-2 text-xs rounded-lg font-bold border transition-all cursor-pointer ${
                  sessionMinutes === mins
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md font-extrabold'
                    : 'bg-slate-950 border-slate-850 text-slate-350 hover:bg-slate-900 disabled:opacity-50'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>
          <p className="text-[10px] text-slate-500 font-mono">Duration cannot be changed during active focus.</p>
        </div>

        {/* Monitoring Warnings Simulation */}
        <div className="bg-slate-950 text-slate-100 border border-slate-850 rounded-xl p-5 shadow-lg space-y-4">
          <div className="flex items-center gap-2 select-none border-b border-slate-900 pb-2">
            <ShieldAlert className="text-rose-500 animate-pulse" size={16} />
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-300 font-mono">Lockout Distraction Simulation</h3>
          </div>
          
          <p className="text-xs text-slate-400 leading-normal font-sans">
            Aspiro AI monitors and triggers warnings when the student attempts to switch tabs to social sites.
          </p>

          <div className="grid grid-cols-2 gap-2">
            {["Instagram", "YouTube Shorts", "Reddit", "Twitter / X"].map(app => (
              <button
                key={app}
                onClick={() => simulateDistractionTrigger(app)}
                className="bg-slate-900 hover:bg-slate-850 hover:text-white border border-slate-800 p-2.5 rounded-lg text-left text-[11px] font-mono font-medium transition-all text-slate-300 cursor-pointer"
              >
                Simulate: open {app}
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center text-xs pt-2.5 border-t border-slate-900 text-slate-400 font-mono">
            <span>Logged violations:</span>
            <span className="font-black text-rose-500 font-mono">{distractionCount} Trigger(s)</span>
          </div>
        </div>

        {/* Forest Metrics Cabin */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
          <h3 className="font-bold text-slate-205 text-sm mb-3 font-display tracking-tight">Forest Stats Archive</h3>
          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between border-b border-slate-900 pb-2">
              <span className="text-slate-400">Sessions completed:</span>
              <span className="font-bold text-slate-200">{historyCompleted}</span>
            </div>
            <div className="flex justify-between border-b border-slate-900 pb-2">
              <span className="text-slate-400">Social distractions:</span>
              <span className="font-bold text-rose-455">{distractionCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Total Grown Trees:</span>
              <span className="font-bold text-emerald-400">🌲 {historyCompleted}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
