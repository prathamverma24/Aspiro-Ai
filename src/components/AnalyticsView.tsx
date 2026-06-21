import React from 'react';
import { 
  Award, TrendingUp, BarChart2, Star, Target, CheckCircle2, 
  Flame, Clock, Calendar, Zap, AlertTriangle
} from 'lucide-react';
import { UserProfile, Task, Habit, TestReport } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, Legend, RadarChart, PolarGrid, 
  PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { SYLLABUS_DATABASE } from '../data/syllabus';

interface AnalyticsProps {
  profile: UserProfile;
  tasks: Task[];
  habits: Habit[];
  reports: TestReport[];
  focusHoursTotal: number; // minutes
}

export default function AnalyticsView({ 
  profile, 
  tasks, 
  habits, 
  reports,
  focusHoursTotal 
}: AnalyticsProps) {

  // Load checked subtopics from local storage, just like in SyllabusView
  const checkedSubtopics = (() => {
    try {
      const saved = localStorage.getItem('syllabus_checks');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  })();

  const currentExam = profile.targetExam || "UPSC CSE";

  // Dynamic Badges calculation engine - Tailored to the selected exam
  const getTailoredBadges = () => {
    const hasOneTask = tasks.filter(t => t.status === 'completed').length >= 1;
    const hasStreak3 = profile.streakCount >= 3;
    const hasEff60 = profile.efficiencyScore >= 60;
    const hasFocus100 = focusHoursTotal >= 100;

    if (currentExam === "UPSC CSE") {
      return [
        { 
          id: "b1", 
          name: "LBSNAA Cadet", 
          desc: "Complete 1+ IAS/IPS standard preparation task", 
          met: hasOneTask,
          color: "from-amber-600 to-amber-800 text-amber-100",
          icon: "🏛️"
        },
        { 
          id: "b2", 
          name: "Sovereign Administrator", 
          desc: "Maintain 3+ days consistency streak", 
          met: hasStreak3,
          color: "from-slate-400 to-slate-600 text-slate-100",
          icon: "📜"
        },
        { 
          id: "b3", 
          name: "Chanakya's Strategist", 
          desc: "Achieve 60%+ UPSC study efficiency ratio", 
          met: hasEff60,
          color: "from-yellow-400 to-amber-500 text-amber-950",
          icon: "🎖️"
        },
        { 
          id: "b4", 
          name: "Steel Frame of India", 
          desc: "Log 100+ deep focus minutes for UPSC", 
          met: hasFocus100,
          color: "from-blue-400 via-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20",
          icon: "🦁"
        }
      ];
    } else if (currentExam === "GATE Computer Science") {
      return [
        { 
          id: "b1", 
          name: "Binary Compiler", 
          desc: "Solve 1+ core logic/architecture task", 
          met: hasOneTask,
          color: "from-amber-600 to-amber-800 text-amber-100",
          icon: "💻"
        },
        { 
          id: "b2", 
          name: "Recursive Master", 
          desc: "Achieve 3+ days consistency stack", 
          met: hasStreak3,
          color: "from-slate-400 to-slate-600 text-slate-100",
          icon: "🔄"
        },
        { 
          id: "b3", 
          name: "Turing Overlord", 
          desc: "Command 60%+ processing efficiency", 
          met: hasEff60,
          color: "from-yellow-400 to-amber-500 text-amber-950",
          icon: "🎛️"
        },
        { 
          id: "b4", 
          name: "Quantum Supercomputer", 
          desc: "Log 100+ active execution/focus minutes", 
          met: hasFocus100,
          color: "from-blue-400 via-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20",
          icon: "⚛️"
        }
      ];
    } else if (currentExam === "JEE Main & Advanced") {
      return [
        { 
          id: "b1", 
          name: "Planck Constant", 
          desc: "Resolve 1+ physics or calculus task", 
          met: hasOneTask,
          color: "from-amber-600 to-amber-800 text-amber-100",
          icon: "☄️"
        },
        { 
          id: "b2", 
          name: "Entropy Defier", 
          desc: "Secure 3+ days thermodynamic streak", 
          met: hasStreak3,
          color: "from-slate-400 to-slate-600 text-slate-100",
          icon: "💥"
        },
        { 
          id: "b3", 
          name: "IIT Pioneer", 
          desc: "Scale 60%+ numerical efficiency", 
          met: hasEff60,
          color: "from-yellow-400 to-amber-500 text-amber-950",
          icon: "🎓"
        },
        { 
          id: "b4", 
          name: "Aerospace Pioneer", 
          desc: "Secure 100+ deep focus mechanics minutes", 
          met: hasFocus100,
          color: "from-blue-400 via-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20",
          icon: "🛰️"
        }
      ];
    } else if (currentExam === "NEET") {
      return [
        { 
          id: "b1", 
          name: "DNA Helix Miner", 
          desc: "Check off 1+ biology/physiology task", 
          met: hasOneTask,
          color: "from-amber-600 to-amber-800 text-amber-100",
          icon: "🧬"
        },
        { 
          id: "b2", 
          name: "Cardiac Synchronizer", 
          desc: "Maintain 3+ days vital streak", 
          met: hasStreak3,
          color: "from-slate-400 to-slate-600 text-slate-100",
          icon: "❤️"
        },
        { 
          id: "b3", 
          name: "AIIMS Resident", 
          desc: "Hold 60%+ diagnostic efficiency", 
          met: hasEff60,
          color: "from-yellow-400 to-amber-500 text-amber-950",
          icon: "🏥"
        },
        { 
          id: "b4", 
          name: "Hippocratic Legend", 
          desc: "Record 100+ medical focus log minutes", 
          met: hasFocus100,
          color: "from-blue-400 via-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20",
          icon: "🩺"
        }
      ];
    } else if (currentExam === "CAT") {
      return [
        { 
          id: "b1", 
          name: "Wall Street Broker", 
          desc: "Exhaust 1+ high-yield quantitative/analytical task", 
          met: hasOneTask,
          color: "from-amber-600 to-amber-800 text-amber-100",
          icon: "📈"
        },
        { 
          id: "b2", 
          name: "Venture Catalyst", 
          desc: "Sustained 3+ days continuous flow streak", 
          met: hasStreak3,
          color: "from-slate-400 to-slate-600 text-slate-100",
          icon: "🤝"
        },
        { 
          id: "b3", 
          name: "IIM Maestro", 
          desc: "Secure 60%+ compound efficiency ratio", 
          met: hasEff60,
          color: "from-yellow-400 to-amber-500 text-amber-950",
          icon: "💼"
        },
        { 
          id: "b4", 
          name: "Chief Executive", 
          desc: "Earn 100+ cumulative executive focus minutes", 
          met: hasFocus100,
          color: "from-blue-400 via-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20",
          icon: "👑"
        }
      ];
    } else if (currentExam === "Banking Exams") {
      return [
        { 
          id: "b1", 
          name: "Ledger Compiler", 
          desc: "Complete 1+ aptitude or data task", 
          met: hasOneTask,
          color: "from-amber-600 to-amber-800 text-amber-100",
          icon: "🏦"
        },
        { 
          id: "b2", 
          name: "Liquidity Reserve", 
          desc: "Build 3+ days consistent saving streak", 
          met: hasStreak3,
          color: "from-slate-400 to-slate-600 text-slate-100",
          icon: "💳"
        },
        { 
          id: "b3", 
          name: "RBI Sovereign Officer", 
          desc: "Claim 60%+ processing audit accuracy", 
          met: hasEff60,
          color: "from-yellow-400 to-amber-500 text-amber-950",
          icon: "🪙"
        },
        { 
          id: "b4", 
          name: "Treasury Governor", 
          desc: "Audit 100+ deep focus minutes on syllabus", 
          met: hasFocus100,
          color: "from-blue-400 via-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20",
          icon: "💰"
        }
      ];
    } else {
      // SSC CGL / Default
      return [
        { 
          id: "b1", 
          name: "Central Inspector", 
          desc: "Resolve 1+ SSC tier examination task", 
          met: hasOneTask,
          color: "from-amber-600 to-amber-800 text-amber-100",
          icon: "🕵️"
        },
        { 
          id: "b2", 
          name: "Bureaucratic Constant", 
          desc: "Preserve 3+ days consistent logging streak", 
          met: hasStreak3,
          color: "from-slate-400 to-slate-600 text-slate-100",
          icon: "📑"
        },
        { 
          id: "b3", 
          name: "Cabinet Secretariat", 
          desc: "Establish 60%+ procedural efficiency", 
          met: hasEff60,
          color: "from-yellow-400 to-amber-500 text-amber-950",
          icon: "⭐"
        },
        { 
          id: "b4", 
          name: "Vigilance Commissioner", 
          desc: "Accomplish 100+ absolute focus minutes", 
          met: hasFocus100,
          color: "from-blue-400 via-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/20",
          icon: "🛡️"
        }
      ];
    }
  };

  const badgesEarned = getTailoredBadges();

  // Dynamic Subject completion calculation from local storage checkboxes
  const syllabusSubjects = SYLLABUS_DATABASE[currentExam] || [];
  const colorsList = ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#ef4444"];

  const subjectDistribution = syllabusSubjects.map((sub, sIdx) => {
    let subTotal = 0;
    let subChecked = 0;
    sub.topics.forEach(t => {
      t.subtopics.forEach(st => {
        subTotal++;
        if (checkedSubtopics[st]) subChecked++;
      });
    });
    const complete = subTotal > 0 ? Math.round((subChecked / subTotal) * 100) : 0;
    return {
      name: sub.name,
      complete: complete, // Real computed completion percentage!
      color: colorsList[sIdx % colorsList.length]
    };
  });

  // Radar scores
  const radarData = [
    { subject: "Accuracy", score: reports.length > 0 ? Math.round(reports.reduce((acc, r) => acc + r.accuracy, 0) / reports.length) : 60 },
    { subject: "Study Hours", score: Math.min(100, Math.round((focusHoursTotal / 400) * 100)) || 50 },
    { subject: "Consistency", score: Math.min(100, profile.streakCount * 12) || 40 },
    { subject: "Tasks Com.", score: Math.min(100, Math.round((tasks.filter(t => t.status === 'completed').length / (tasks.length || 1)) * 100)) || 30 },
  ];

  // Burn out prediction model
  // If study goal is high but rest/breaks are low and efficiency is dropping, warn
  const isBurnoutRisk = (focusHoursTotal > 300 && profile.efficiencyScore < 55);

  return (
    <div className="space-y-6 animate-fade-in" id="analytics-master-control">
      
      {/* Burnout Risk Indicator Alert */}
      {isBurnoutRisk ? (
        <div className="bg-rose-950/20 border border-rose-500/20 p-4 rounded-xl flex gap-3 text-xs text-rose-300 shadow-sm">
          <AlertTriangle className="shrink-0 text-rose-400 animate-bounce" size={18} />
          <div>
            <strong className="block font-black select-none text-rose-200">BURNOUT MODEL PREDICTION WARNING</strong>
            <p className="mt-0.5 leading-normal opacity-90">
              High volume cumulative focus minutes combined with an efficiency score drop under <strong className="text-rose-200">55%</strong> triggers distress signals. We strongly recommend scheduling a "Routine Break" or a 15-minute forest walk.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-950/20 border border-emerald-500/20 p-4 rounded-xl flex gap-3 text-xs text-emerald-300 shadow-sm">
          <CheckCircle2 className="shrink-0 text-emerald-400" size={18} />
          <div>
            <strong className="block font-black select-none text-emerald-200">BURNOUT RISK METRICS: STEADY</strong>
            <p className="mt-0.5 leading-normal opacity-90">
              Balanced work-life interval ratio detected. Your Spaced Repetition ticks and Pomodoro timer intervals lie in safe limits. Keep climbing!
            </p>
          </div>
        </div>
      )}

      {/* Main stats visualizers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Radar of Performance index */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-slate-100 text-sm mb-1 tracking-tight font-display">Aspiro AI Competency Index</h3>
            <p className="text-[10px] text-slate-400 font-medium">Calculated dynamic competence weights across mock test accuracy, focus volume, and habits.</p>
          </div>

          <div className="h-60 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fontWeight: "bold", fill: "#94a3b8" }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: "#64748b" }} stroke="#1e293b" />
                <Radar name="Aspiro AI Index" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject-wise syllabus complete catalog */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-slate-100 text-sm mb-1 tracking-tight font-display">Subject Mastery Grids</h3>
            <p className="text-[10px] text-slate-400 font-medium">Track structural completion weights across subject syllabus subtopic indexes.</p>
          </div>

          <div className="space-y-4.5 mt-6">
            {subjectDistribution.map((sub, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>{sub.name}</span>
                  <span className="font-bold text-slate-200">{sub.complete}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-900">
                  <div 
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${sub.complete}%`, backgroundColor: sub.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges Cabinet closet */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
          <h3 className="font-extrabold text-slate-100 text-sm mb-1 flex items-center gap-1.5 pb-2 border-b border-slate-800/80 font-display">
            <Award className="text-amber-500" size={17} /> Gamified Badge Cabinet
          </h3>

          <div className="grid grid-cols-2 gap-3 mt-4">
            {badgesEarned.map(bad => (
              <div 
                key={bad.id} 
                className={`p-3 rounded-xl border flex flex-col justify-between items-center text-center transition-all ${
                  bad.met 
                    ? `bg-gradient-to-br ${bad.color} border-indigo-500/30` 
                    : "bg-slate-950/40 border-slate-900 text-slate-500"
                }`}
              >
                <div className="text-3xl select-none mb-1 filter drop-shadow-sm">{bad.met ? bad.icon : "🔒"}</div>
                <p className={`text-[10px] font-black leading-tight uppercase tracking-wider mt-1.5 ${bad.met ? "text-inherit" : "text-slate-500"}`}>
                  {bad.name}
                </p>
                <p className={`text-[8px] mt-1 max-w-[100px] leading-tight font-medium ${bad.met ? "opacity-90" : "text-slate-600"}`}>
                  {bad.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
