import React, { useState, useEffect } from 'react';
import { 
  Flame, Zap, Clock, CheckSquare, Award, AlertCircle, 
  Quote, RefreshCw, Heart, Bell, Calendar, Play, ChevronRight 
} from 'lucide-react';
import { Task, UserProfile, Habit } from '../types';

interface DashboardProps {
  profile: UserProfile;
  tasks: Task[];
  habits: Habit[];
  activeTreeStage: number; // 0-4
  focusTimeToday: number; // minutes
  onNavigate: (tab: string) => void;
}

export default function DashboardView({ 
  profile, 
  tasks, 
  habits, 
  activeTreeStage, 
  focusTimeToday,
  onNavigate 
}: DashboardProps) {
  const [quote, setQuote] = useState<string>("GenAI is generating a bulletproof mindset for you...");
  const [quoteCategory, setQuoteCategory] = useState<string>("Discipline");
  const [savedQuotes, setSavedQuotes] = useState<string[]>(() => {
    const saved = localStorage.getItem('study_quotes');
    return saved ? JSON.parse(saved) : [];
  });
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Stats calculation
  const todayStr = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(t => t.dueDate === todayStr);
  const completedToday = todayTasks.filter(t => t.status === 'completed').length;
  const pendingToday = todayTasks.length - completedToday;

  // Habit score
  const todayHabitCompletion = habits.filter(h => h.completedDates.includes(todayStr)).length;
  const habitRatio = habits.length > 0 ? (todayHabitCompletion / habits.length) * 100 : 0;

  // Motivation & Productivity metrics
  const motivationScore = Math.min(100, Math.round(60 + (profile.streakCount * 5) + (completedToday * 8)));
  const productivityScore = Math.round(profile.efficiencyScore);

  const fetchQuote = async (cat: string) => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/gemini/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: cat })
      });
      const data = await res.json();
      setQuote(data.quote || "Success is not final, failure is not fatal: it is the courage to continue that counts.");
    } catch (e) {
      setQuote("Discipline is choosing between what you want now and what you want most.");
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchQuote(quoteCategory);
  }, [quoteCategory]);

  const saveQuoteToFavorites = () => {
    if (savedQuotes.includes(quote)) return;
    const updated = [...savedQuotes, quote];
    setSavedQuotes(updated);
    localStorage.setItem('study_quotes', JSON.stringify(updated));
  };

  const removeSavedQuote = (q: string) => {
    const updated = savedQuotes.filter(item => item !== q);
    setSavedQuotes(updated);
    localStorage.setItem('study_quotes', JSON.stringify(updated));
  };

  // Simulated notifications
  const alerts = [
    { id: 1, type: 'warning', text: `Review Spaced Repetition Flashcards scheduled for today!` },
    { id: 2, type: 'info', text: `Keep your streak going! Complete 2 more tasks to attain today's efficiency gold badge.` },
    { id: 3, type: 'success', text: `Your Focus Tree Stage is at Level ${activeTreeStage + 1}. Grow a magnificent oak today!` }
  ];

  return (
    <div className="space-y-6 animate-fade-in" id="dashboard-container">
      {/* Welcome Banner */}
      <div className="bg-[#0b0f19] border border-slate-800/80 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
          <div>
            <span className="bg-indigo-500/10 text-indigo-300 text-xs px-3 py-1 rounded-full border border-indigo-400/20 font-medium font-mono">
              Targeting: {profile.targetExam}
            </span>
            <h1 id="welcome-header" className="text-2xl md:text-3xl font-bold mt-2 font-display tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
              Aspiro AI Desktop: Welcome Back, {profile.name}!
            </h1>
            <p className="text-slate-400 mt-1 text-sm max-w-xl font-sans">
              "Consistency outperforms brilliance." Today's Daily study goal is <strong className="text-amber-300 font-semibold">{profile.dailyGoalHours} hours</strong>. Let's secure some gold badges.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('planner')}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-all text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-600/10 text-sm cursor-pointer"
          >
            <Play size={16} /> Start Study Session
          </button>
        </div>
      </div>

      {/* Progress Cards Grid */}
      <h2 className="text-lg font-bold text-slate-200 flex items-center gap-2 font-display tracking-tight">
        <Zap className="text-amber-400 fill-amber-400/20" size={20} /> Today's Core Performance
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Streak */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 flex items-center justify-between shadow-xs hover:border-slate-700/60 transition-all">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider font-sans">Current Streak</p>
            <p className="text-3xl font-bold text-white mt-1.5 font-display">{profile.streakCount} Days</p>
            <p className="text-xs text-amber-400 font-semibold mt-1 flex items-center gap-1 font-sans">
              <Flame size={12} className="fill-amber-400 border-none" /> Habitica Active!
            </p>
          </div>
          <div className="p-3 bg-amber-500/10 border border-amber-500/10 rounded-lg text-amber-400">
            <Flame size={24} className="fill-amber-400" />
          </div>
        </div>

        {/* Tasks Planner */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 flex items-center justify-between shadow-xs hover:border-slate-700/60 transition-all">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider font-sans">Today's Tasks</p>
            <p className="text-3xl font-bold text-white mt-1.5 font-display">{completedToday}/{todayTasks.length}</p>
            <div className="w-24 bg-slate-950 border border-slate-800/50 h-1.5 rounded-full mt-2.5 overflow-hidden">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-300" 
                style={{ width: `${todayTasks.length ? (completedToday/todayTasks.length)*100 : 0}%` }}
              />
            </div>
          </div>
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/10 rounded-lg text-indigo-400">
            <CheckSquare size={24} />
          </div>
        </div>

        {/* Focus Hours */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 flex items-center justify-between shadow-xs hover:border-slate-700/60 transition-all">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider font-sans">Focus Time Today</p>
            <p className="text-3xl font-bold text-white mt-1.5 font-display">
              {Math.floor(focusTimeToday / 60)}h {focusTimeToday % 60}m
            </p>
            <p className="text-xs text-slate-400 mt-1 font-sans">Goal completion: {Math.min(100, Math.round((focusTimeToday / (profile.dailyGoalHours * 60)) * 100))}%</p>
          </div>
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/10 rounded-lg text-emerald-400">
            <Clock size={24} />
          </div>
        </div>

        {/* Efficiency Score */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 flex items-center justify-between shadow-xs hover:border-slate-700/60 transition-all">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider font-sans">Efficiency Score</p>
            <p className="text-3xl font-bold text-white mt-1.5 font-display">{productivityScore}%</p>
            <span className="bg-purple-500/15 text-purple-300 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-purple-500/20 inline-block mt-2">
              {productivityScore > 80 ? 'Mastery Tier' : productivityScore > 50 ? 'Steady' : 'Burnout Risk'}
            </span>
          </div>
          <div className="p-3 bg-purple-500/10 border border-purple-500/10 rounded-lg text-purple-400">
            <Award size={24} />
          </div>
        </div>
      </div>

      {/* Main Core Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quote & Favorites Panel */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-xs lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center bg-slate-950/60 p-2 rounded-lg border border-slate-900">
            <div className="flex gap-1 overflow-x-auto">
              {["Discipline", "Consistency", "Success", "Failure", "Focus"].map(cat => (
                <button
                  key={cat}
                  onClick={() => setQuoteCategory(cat)}
                  className={`px-3 py-1.5 text-xs rounded-md font-medium transition-all cursor-pointer whitespace-nowrap ${
                    quoteCategory === cat 
                      ? 'bg-indigo-600/25 text-indigo-300 border border-indigo-500/30' 
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button 
              onClick={() => fetchQuote(quoteCategory)}
              disabled={isRefreshing}
              className="text-slate-400 hover:text-indigo-400 p-1.5 rounded-md hover:bg-slate-900 disabled:opacity-50 transition-all cursor-pointer grow-0 shrink-0"
              title="Generate new AI Quote"
            >
              <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />
            </button>
          </div>

          <div className="relative bg-gradient-to-br from-[#0c142c] to-[#040813] rounded-xl p-6 border border-indigo-500/10 min-h-[140px] flex flex-col justify-between overflow-hidden">
            <div className="absolute -top-3 -left-3 text-indigo-500/10 select-none">
              <Quote size={80} className="rotate-180" />
            </div>
            <p className="text-slate-200 font-serif italic text-base relative z-10 leading-relaxed md:px-6">
              {quote}
            </p>
            <div className="flex justify-between items-center mt-4 relative z-10">
              <p className="text-xs text-slate-400 font-mono">
                Category: <strong className="text-indigo-400 font-medium">{quoteCategory}</strong>
              </p>
              <button 
                onClick={saveQuoteToFavorites}
                className="flex items-center gap-1.5 text-xs text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 px-3 py-1.5 rounded-lg border border-rose-500/20 transition-all cursor-pointer font-medium"
              >
                <Heart size={12} className="fill-rose-400 border-none" /> Bookmark Quote
              </button>
            </div>
          </div>

          {savedQuotes.length > 0 && (
            <div className="mt-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">Bookmarked Mindset Quotes ({savedQuotes.length})</h3>
              <div className="max-h-[160px] overflow-y-auto space-y-2 pr-1">
                {savedQuotes.slice(-4).map((q, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2.5 bg-slate-950/40 rounded-lg text-xs border border-slate-900/60">
                    <p className="text-slate-300 truncate mr-3 italic font-serif">"{q}"</p>
                    <button 
                      onClick={() => removeSavedQuote(q)}
                      className="text-slate-500 hover:text-rose-400 font-semibold px-1.5 cursor-pointer text-[11px] transition-all"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Virtual Forest Status & Action Board */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-slate-200 text-sm font-display tracking-tight">Focus Forest Status</h3>
              <span className="bg-emerald-500/15 text-emerald-300 text-[10px] px-2.5 py-0.5 rounded-full font-bold border border-emerald-500/20 font-mono">
                Forest Mode Live
              </span>
            </div>
            
            {/* Tree representation */}
            <div className="py-6 flex flex-col items-center justify-center">
              <div className="text-5xl animate-pulse filter drop-shadow-[0_0_12px_rgba(16,185,129,0.25)]">
                {activeTreeStage === 0 ? "🌱" : activeTreeStage === 1 ? "🌿" : activeTreeStage === 2 ? "🪴" : activeTreeStage === 3 ? "🌳" : "✨🌲✨"}
              </div>
              <p className="text-xs text-slate-200 font-bold mt-4 font-sans">
                {activeTreeStage === 0 ? "Sprout (Early focus)" : activeTreeStage === 1 ? "Budding Sapling" : activeTreeStage === 2 ? "Foliage Stem" : activeTreeStage === 3 ? "Grown Tree" : "Glorious Ancient Tree!"}
              </p>
              <div className="w-full bg-slate-950 border border-slate-900 h-2 rounded-full mt-4 max-w-sm overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(activeTreeStage / 4) * 100}%` }}
                />
              </div>
            </div>
            
            <p className="text-xs text-slate-400 text-center px-4 leading-normal font-sans">
              Deep focus session actively increases photosynthesis. Maintain focus to secure Diamond Forest badges.
            </p>
          </div>

          <button
            onClick={() => onNavigate('focus')}
            className="w-full mt-4 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 py-2.5 rounded-lg text-xs font-semibold border border-emerald-500/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Enter Forest Mode <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Notifications and Alerts Feed */}
      <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-xs">
        <h3 className="font-bold text-slate-200 text-sm flex items-center gap-1.5 mb-3 font-display tracking-tight">
          <Bell size={16} className="text-slate-400" /> Notifications Feed
        </h3>
        <div className="space-y-3">
          {alerts.map(al => (
            <div 
              key={al.id} 
              className={`p-3 rounded-lg border flex gap-2.5 text-xs ${
                al.type === 'warning' ? 'bg-amber-500/10 border-amber-500/20 text-amber-300' :
                al.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' :
                'bg-indigo-500/10 border-indigo-500/20 text-indigo-300'
              }`}
            >
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
              <p className="leading-normal">{al.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
