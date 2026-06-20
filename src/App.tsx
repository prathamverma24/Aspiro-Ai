import React, { useState, useEffect } from 'react';
import { 
  Plus, CheckSquare, Layers, Brain, Award, Cpu, AlertTriangle, 
  Flame, Clock, Calendar, Zap, Bell, BookOpen, Quote, 
  Play, ShieldAlert, LogOut, User, Menu, X, HelpCircle
} from 'lucide-react';

import { Task, UserProfile, Habit, TestReport, Flashcard } from './types';
import DashboardView from './components/DashboardView';
import PlannerView from './components/PlannerView';
import SyllabusView from './components/SyllabusView';
import TestView from './components/TestView';
import FocusView from './components/FocusView';
import HabitView from './components/HabitView';
import PracticeView from './components/PracticeView';
import AIView from './components/AIView';
import AnalyticsView from './components/AnalyticsView';
import FlashcardsView from './components/FlashcardsView';

const AspiroLogo = ({ className = "w-16 h-16" }: { className?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={`${className} filter drop-shadow-[0_0_12px_rgba(99,102,241,0.4)]`} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Background Glow Ring */}
    <circle cx="50" cy="50" r="46" stroke="url(#logoGlow)" strokeWidth="1.5" strokeDasharray="6 3" className="animate-spin" style={{ animationDuration: '30s' }} />
    <circle cx="50" cy="50" r="41" stroke="url(#logoGradient)" strokeWidth="1" opacity="0.4" />
    
    {/* Futuristic AI Nodes */}
    <g className="animate-pulse" style={{ animationDuration: '4s' }}>
      {/* Central brain core / graduation shield hybrid */}
      <path d="M50 24L74 36V55C74 68.5 64 77 50 81C36 77 26 68.5 26 55V36L50 24Z" fill="url(#coreGradient)" opacity="0.15" />
      <path d="M50 25L72 36V54C72 66.5 63 74 50 78C37 74 28 66.5 28 54V36L50 25Z" stroke="url(#logoGradient)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Graduation Cap overlapping with Neural AI connections */}
      {/* Cap diamond */}
      <path d="M50 31L68 39L50 47L32 39L50 31Z" fill="url(#logoGradient)" opacity="0.3" />
      <path d="M50 31L68 39L50 47L32 39L50 31Z" stroke="#818cf8" strokeWidth="1.5" strokeLinejoin="round" />
      
      {/* Tassel */}
      <path d="M68 39V51C68 53.5 65.5 54 65.5 54" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="65.5" cy="54" r="1.5" fill="#f43f5e" />

      {/* Cybernetic CPU dots and interconnect lines */}
      <line x1="50" y1="47" x2="50" y2="62" stroke="#818cf8" strokeWidth="1.5" />
      <line x1="50" y1="62" x2="38" y2="68" stroke="#60a5fa" strokeWidth="1.5" />
      <line x1="50" y1="62" x2="62" y2="68" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />

      <circle cx="50" cy="47" r="3.5" fill="#a78bfa" className="animate-ping" style={{ animationDuration: '3s' }} />
      <circle cx="50" cy="47" r="2.5" fill="#818cf8" />
      <circle cx="38" cy="68" r="3" fill="#60a5fa" />
      <circle cx="62" cy="68" r="3" fill="#34d399" />
      
      {/* Outer Floating Synapses indicating Intelligence/AI */}
      <circle cx="50" cy="18" r="1.5" fill="#c084fc" />
      <line x1="50" y1="18" x2="50" y2="24" stroke="#c084fc" strokeWidth="1" strokeDasharray="2 2" />
    </g>

    {/* Definitions for gorgeous gradients */}
    <defs>
      <linearGradient id="logoGradient" x1="26" y1="24" x2="74" y2="81" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6366f1" />
        <stop offset="50%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
      <linearGradient id="logoGlow" x1="4" y1="4" x2="96" y2="96" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4f46e5" />
        <stop offset="50%" stopColor="#06b6d4" />
        <stop offset="100%" stopColor="#10b981" />
      </linearGradient>
      <linearGradient id="coreGradient" x1="26" y1="24" x2="74" y2="81" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#818cf8" />
        <stop offset="100%" stopColor="#d946ef" />
      </linearGradient>
    </defs>
  </svg>
);

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('study_session_auth') === 'true';
  });

  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // User details state
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('study_aspirant_profile');
    return saved ? JSON.parse(saved) : {
      name: "",
      email: "",
      targetExam: "UPSC CSE",
      dailyGoalHours: 6,
      streakCount: 4,
      efficiencyScore: 72,
      totalStudyHours: 42,
      badges: ["b1", "b2"]
    };
  });

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('study_tasks');
    return saved ? JSON.parse(saved) : [
      {
        id: "t1",
        title: "Revise DPSP Concepts",
        subject: "Indian Polity & Governance",
        topic: "Directive Principles of State Policy Articles 36-51",
        priority: "high",
        duration: 45,
        status: "pending",
        dueDate: new Date().toISOString().split('T')[0]
      },
      {
        id: "t2",
        title: "Practice Syllogism Mock",
        subject: "General Intelligence & Reasoning",
        topic: "Venn Diagram visual approach",
        priority: "medium",
        duration: 30,
        status: "in_progress",
        dueDate: new Date().toISOString().split('T')[0]
      }
    ];
  });

  // Habits state
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('study_habits');
    const defaultDateStr = new Date().toISOString().split('T')[0];
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 1);
    const pastDateStr = pastDate.toISOString().split('T')[0];

    return saved ? JSON.parse(saved) : [
      { id: "h1", name: "Read Daily Editorial", category: "Study", completedDates: [pastDateStr], streak: 1 },
      { id: "h2", name: "Review Morning Flashcards", category: "Study", completedDates: [pastDateStr], streak: 1 },
      { id: "h3", name: "Execute 25m Focus Forest Block", category: "Study", completedDates: [], streak: 0 },
      { id: "h4", name: "Aspiro AI Evening Revision", category: "Study", completedDates: [pastDateStr], streak: 1 },
      { id: "h5", name: "30-Min Cardio / Meditation Workout", category: "Mindset", completedDates: [], streak: 0 }
    ];
  });

  // Test Reports state
  const [reports, setReports] = useState<TestReport[]>(() => {
    const saved = localStorage.getItem('study_reports');
    return saved ? JSON.parse(saved) : [];
  });

  // Flashcards state
  const [flashcards, setFlashcards] = useState<Flashcard[]>(() => {
    const saved = localStorage.getItem('study_flashcards');
    return saved ? JSON.parse(saved) : [
      {
        id: "fc1",
        front: "What is the structural basis of the Leitner Spaced Repetition engine?",
        back: "Decks are graduated based on correctness. Successful recalls increase the interval spacing logarithmically (Leitner boxes), while failed repeats resets scheduling.",
        subject: "Quantitative Aptitude",
        topic: "Memory storage algorithms",
        intervalDays: 1,
        easeFactor: 2.5,
        repetitions: 0,
        nextReviewDate: new Date().toISOString().split('T')[0]
      }
    ];
  });

  // Forest Study Stage State (0-4)
  const [activeTreeStage, setActiveTreeStage] = useState<number>(0);
  const [focusTimeToday, setFocusTimeToday] = useState<number>(() => {
    const saved = localStorage.getItem('study_focus_time_today');
    return saved ? parseInt(saved) : 0;
  });
  const [focusHoursTotal, setFocusHoursTotal] = useState<number>(() => {
    const saved = localStorage.getItem('study_focus_hours_total');
    return saved ? parseInt(saved) : 180;
  });

  // Simple registration/login form state
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regExam, setRegExam] = useState("UPSC CSE");
  const [regGoal, setRegGoal] = useState(6);

  const [registeredUsers, setRegisteredUsers] = useState<any[]>(() => {
    const saved = localStorage.getItem('study_registered_users');
    if (saved) return JSON.parse(saved);
    return [
      {
        username: "Pratham",
        password: "password123",
        name: "Pratham",
        email: "pratham.cse2023@huroorkee.ac.in",
        targetExam: "UPSC CSE",
        dailyGoalHours: 4
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('study_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  // Persistence triggers
  useEffect(() => {
    localStorage.setItem('study_aspirant_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('study_tasks', JSON.stringify(tasks));
    recomputeEfficiency();
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('study_habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('study_reports', JSON.stringify(reports));
    recomputeEfficiency();
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('study_flashcards', JSON.stringify(flashcards));
  }, [flashcards]);

  useEffect(() => {
    localStorage.setItem('study_focus_time_today', focusTimeToday.toString());
  }, [focusTimeToday]);

  useEffect(() => {
    localStorage.setItem('study_focus_hours_total', focusHoursTotal.toString());
  }, [focusHoursTotal]);

  const toggleAuth = (login: boolean) => {
    setIsAuthenticated(login);
    localStorage.setItem('study_session_auth', login ? 'true' : 'false');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim()) {
      alert("Name and email are required to mount study profiles.");
      return;
    }

    const newUser = {
      username: regName.trim(),
      password: regPassword || "password123",
      name: regName.trim(),
      email: regEmail.trim(),
      targetExam: regExam,
      dailyGoalHours: regGoal
    };

    // Prevent duplicate usernames
    const exists = registeredUsers.some(u => u.username.toLowerCase() === newUser.username.toLowerCase());
    if (exists) {
      alert("This username already exists. Please choose another username or log in.");
      return;
    }

    setRegisteredUsers(prev => [...prev, newUser]);

    const initialProfile: UserProfile = {
      name: regName.trim(),
      email: regEmail.trim(),
      targetExam: regExam,
      dailyGoalHours: regGoal,
      streakCount: 1,
      efficiencyScore: 75,
      totalStudyHours: 0,
      badges: ["b1"]
    };

    setProfile(initialProfile);
    toggleAuth(true);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginUsername.trim()) {
      alert("Please provide your username.");
      return;
    }

    const foundUser = registeredUsers.find(
      u => u.username.toLowerCase() === loginUsername.trim().toLowerCase()
    );

    if (!foundUser) {
      alert("No registered account found with that username. Please register as a new user, or login with 'Pratham' and password 'password123'.");
      return;
    }

    if (foundUser.password && foundUser.password !== loginPassword) {
      alert("Incorrect password. Please try again! Default password for Pratham is 'password123'.");
      return;
    }

    // Set matching profile
    setProfile({
      name: foundUser.name,
      email: foundUser.email,
      targetExam: foundUser.targetExam,
      dailyGoalHours: foundUser.dailyGoalHours,
      streakCount: 4,
      efficiencyScore: 75,
      totalStudyHours: 42,
      badges: ["b1", "b2"]
    });

    toggleAuth(true);
  };

  const handleLogout = () => {
    if (window.confirm("Do you want to log out of your session? Your study data will remain safe in local storage.")) {
      toggleAuth(false);
    }
  };

  // Re-calculate complex efficiency score using the requested dynamic formula!
  const recomputeEfficiency = () => {
    // Equation: (Task Completion * 40%) + (Study Hours * 30%) + (Consistency * 20%) + (Test Accuracy * 10%)
    
    // 1. Task Completion ratio
    const taskRatio = tasks.length > 0 ? (tasks.filter(t => t.status === 'completed').length / tasks.length) : 0.7;
    
    // 2. Study hours compared to goal
    const studyRatio = Math.min(1, (focusHoursTotal / 60) / 40); // baseline index

    // 3. Consistency (streak ratio out of 10 max)
    const consistencyRatio = Math.min(1, profile.streakCount / 10);

    // 4. Test Accuracy metrics
    const testAccuracyRatio = reports.length > 0 ? (reports.reduce((acc, r) => acc + r.accuracy, 0) / reports.length) / 100 : 0.7;

    const netScore = (taskRatio * 40) + (studyRatio * 30) + (consistencyRatio * 20) + (testAccuracyRatio * 10);
    const rounded = Math.round(Math.max(20, Math.min(100, netScore)));
    
    setProfile(prev => ({
      ...prev,
      efficiencyScore: rounded
    }));
  };

  // Tasks actions
  const handleAddTask = (newT: Omit<Task, 'id'>) => {
    const taskWithId: Task = {
      ...newT,
      id: `task-${Date.now()}`
    };
    setTasks(prev => [taskWithId, ...prev]);
  };

  const handleUpdateStatus = (id: string, status: Task['status']) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  // Habits actions
  const handleToggleHabit = (id: string, dateStr: string) => {
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      
      const contains = h.completedDates.includes(dateStr);
      let updatedDates = [...h.completedDates];
      let newStreak = h.streak;

      if (contains) {
        updatedDates = updatedDates.filter(d => d !== dateStr);
        newStreak = Math.max(0, newStreak - 1);
      } else {
        updatedDates.push(dateStr);
        newStreak++;
      }

      return {
        ...h,
        completedDates: updatedDates,
        streak: newStreak
      };
    }));
  };

  const handleAddHabit = (name: string, category: string) => {
    const newH: Habit = {
      id: `hb-${Date.now()}`,
      name,
      category,
      completedDates: [],
      streak: 0
    };
    setHabits(prev => [...prev, newH]);
  };

  const handleDeleteHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  // Test Reports actions
  const handleAddReport = (rep: TestReport) => {
    setReports(prev => [rep, ...prev]);
  };

  const handleDeleteReport = (id: string) => {
    setReports(prev => prev.filter(r => r.id !== id));
  };

  // Flashcards actions
  const handleAddFlashcard = (fc: Omit<Flashcard, 'id'>) => {
    const fcWithId: Flashcard = {
      ...fc,
      id: `fc-${Date.now()}`
    };
    setFlashcards(prev => [fcWithId, ...prev]);
  };

  const handleUpdateFlashcard = (updated: Flashcard) => {
    setFlashcards(prev => prev.map(fc => fc.id === updated.id ? updated : fc));
  };

  const handleDeleteFlashcard = (id: string) => {
    setFlashcards(prev => prev.filter(fc => fc.id !== id));
  };

  // Focus hour tracking
  const handleAddFocusMinutes = (mins: number) => {
    setFocusTimeToday(prev => prev + mins);
    setFocusHoursTotal(prev => prev + mins);
  };

  const handleAddTree = () => {
    // Add point badge to user
    setProfile(prev => ({
      ...prev,
      totalStudyHours: Number((prev.totalStudyHours + 0.4).toFixed(1))
    }));
  };

  // Menu items list
  const menuItems = [
    { id: "dashboard", label: "Overview Hub", icon: <Layers size={16} /> },
    { id: "planner", label: "Study Planner", icon: <CheckSquare size={16} /> },
    { id: "syllabus", label: "Syllabus Tracker", icon: <BookOpen size={16} /> },
    { id: "test", label: "Test Analyzer", icon: <Cpu size={16} /> },
    { id: "focus", label: "Focus Forest", icon: <Clock size={16} /> },
    { id: "habit", label: "Habit Tracker", icon: <Flame size={16} /> },
    { id: "practice", label: "Practice Room", icon: <Zap size={16} /> },
    { id: "ai", label: "AI Doubt Bot", icon: <Brain size={16} /> },
    { id: "flashcards", label: "Review Deck", icon: <Plus size={16} /> },
    { id: "analytics", label: "Analytics & Cabinet", icon: <Award size={16} /> }
  ];

  if (!isAuthenticated) {
    // Registration & Login Dual panel
    return (
      <div className="min-h-screen bg-radial from-slate-900 to-[#030712] flex items-center justify-center p-4">
        <div className="bg-[#0b0f19]/85 backdrop-blur-md rounded-2xl shadow-2xl p-8 max-w-md w-full border border-slate-800/80 space-y-6 text-slate-200 shadow-[0_0_50px_rgba(99,102,241,0.06)] animate-fade-in">
          
          <div className="text-center space-y-4">
            <div className="flex justify-center select-none animate-bounce" style={{ animationDuration: '6s' }}>
              <AspiroLogo className="w-20 h-20" />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight font-display bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-purple-300 to-emerald-200">
                Aspiro AI
              </h1>
              <p className="text-[11px] font-mono text-slate-500 mt-1 uppercase tracking-widest">
                AI-Powered Study Optimizer Companion
              </p>
            </div>
          </div>

          {/* Module Switch Tab Control */}
          <div className="flex bg-slate-950/80 p-1.5 rounded-xl border border-slate-850">
            <button
              onClick={() => setAuthTab("login")}
              className={`flex-1 text-center py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                authTab === "login"
                  ? "bg-indigo-600 text-white shadow-md font-extrabold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setAuthTab("register")}
              className={`flex-1 text-center py-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                authTab === "register"
                  ? "bg-indigo-600 text-white shadow-md font-extrabold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Registration
            </button>
          </div>

          {authTab === "login" ? (
            /* LOGIN MODULE - ONLY USERNAME AND PASSWORD */
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-400 mb-1.5 font-medium">Username</label>
                <input
                  type="text"
                  placeholder="e.g., Pratham"
                  className="w-full border border-slate-800 rounded-lg p-3 text-xs bg-slate-950/80 text-slate-100 outline-hidden font-medium focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all placeholder-slate-600"
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1.5 font-medium">Secure Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full border border-slate-800 rounded-lg p-3 text-xs bg-slate-950/80 text-slate-100 outline-hidden font-medium focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all placeholder-slate-600"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl py-3 text-xs font-black tracking-wide shadow-lg shadow-indigo-600/10 cursor-pointer transition-all mt-2 h-11"
              >
                Access Study Dashboard
              </button>

              <div className="p-3 bg-slate-950/40 border border-slate-900 rounded-lg text-center space-y-1">
                <p className="text-[10px] text-slate-400">
                  Quick login credentials for existing profile:
                </p>
                <p className="text-[10px] text-indigo-305 font-mono">
                  Username: <span className="text-indigo-300 font-bold">Pratham</span> | Password: <span className="text-indigo-300 font-bold">password123</span>
                </p>
              </div>
            </form>
          ) : (
            /* REGISTRATION MODULE */
            <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-slate-400 mb-1.5 font-medium">Aspirant Name (Username)</label>
                <input
                  type="text"
                  placeholder="e.g., Pratham"
                  className="w-full border border-slate-800 rounded-lg p-3 text-xs bg-slate-950/80 text-slate-100 outline-hidden font-medium focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all placeholder-slate-600"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1.5 font-medium">Email Coordinates</label>
                <input
                  type="email"
                  placeholder="pratham.cse2023@huroorkee.ac.in"
                  className="w-full border border-slate-800 rounded-lg p-3 text-xs bg-slate-950/80 text-slate-100 outline-hidden font-medium focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all placeholder-slate-600"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1.5 font-medium">Secure Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full border border-slate-800 rounded-lg p-3 text-xs bg-slate-950/80 text-slate-100 outline-hidden font-medium focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all placeholder-slate-600"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1.5 font-medium">Target Exam</label>
                  <select
                    className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950/80 text-slate-105 outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all cursor-pointer"
                    value={regExam}
                    onChange={(e) => setRegExam(e.target.value)}
                  >
                    <option value="UPSC CSE" className="bg-slate-900 text-slate-100">UPSC CSE</option>
                    <option value="SSC CGL" className="bg-slate-900 text-slate-100">SSC CGL</option>
                    <option value="JEE Main & Advanced" className="bg-slate-900 text-slate-100">JEE Main</option>
                    <option value="NEET" className="bg-slate-900 text-slate-100">NEET Examination</option>
                    <option value="GATE Computer Science" className="bg-slate-900 text-slate-100">GATE CS</option>
                    <option value="CAT" className="bg-slate-900 text-slate-100">CAT Business</option>
                    <option value="Banking Exams" className="bg-slate-900 text-slate-100">Banking SBI/IBPS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1.5 font-medium">Study Goal (Hours/Day)</label>
                  <input
                    type="number"
                    className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950/80 text-slate-100 outline-hidden font-medium focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/40 transition-all"
                    min="2"
                    max="16"
                    value={regGoal}
                    onChange={(e) => setRegGoal(parseInt(e.target.value) || 6)}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl py-3 text-xs font-black tracking-wide shadow-lg shadow-indigo-600/10 cursor-pointer transition-all mt-2 h-11"
              >
                Initialize Study Dashboard
              </button>
            </form>
          )}

          <p className="text-[10px] text-slate-500 text-center leading-normal">
            Your login authentication is secure and persistent within this offline cache sandbox profile. Enjoy studying.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] flex flex-col md:flex-row font-sans text-slate-200">
      
      {/* Sidebar navigation */}
      <aside className="w-full md:w-64 bg-[#080d1a] text-slate-300 md:min-h-screen p-5 shrink-0 flex flex-col justify-between hidden md:flex border-r border-slate-900">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 pb-5 border-b border-solid border-slate-900 select-none">
            <AspiroLogo className="w-9 h-9" />
            <div>
              <h2 className="font-extrabold text-white text-xs uppercase tracking-wider font-display bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Aspiro AI</h2>
              <p className="text-[9px] text-indigo-400 font-mono">Exam Study Optimizer</p>
            </div>
          </div>

          <nav className="space-y-1 text-xs">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg font-semibold transition-all text-left cursor-pointer ${
                  activeTab === item.id 
                    ? 'bg-indigo-600/15 text-indigo-300 border-l-2 border-indigo-500 font-bold shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]' 
                    : 'hover:bg-slate-950/40 hover:text-white text-slate-400 border-l-2 border-transparent'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Profile Info & Logout */}
        <div className="border-t border-slate-900 pt-4 mt-6 flex justify-between items-center bg-slate-950/40 p-2.5 rounded-lg border border-slate-900/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-xs select-none">
              {profile.name[0]?.toUpperCase() || 'A'}
            </div>
            <div>
              <p className="text-[11px] font-black leading-none text-white truncate max-w-[100px]">{profile.name}</p>
              <p className="text-[9px] font-mono text-indigo-400 mt-1 leading-none truncate max-w-[100px]">{profile.targetExam}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="text-slate-500 hover:text-rose-400 cursor-pointer p-1.5 hover:bg-slate-950 rounded transition-all"
            title="Log out session"
          >
            <LogOut size={14} />
          </button>
        </div>
      </aside>

      {/* Mobile view responsive header */}
      <header className="md:hidden bg-[#080d1a] border-b border-slate-900 px-4 py-3 flex justify-between items-center text-slate-200">
        <div className="flex items-center gap-2 select-none">
          <AspiroLogo className="w-7 h-7" />
          <h2 className="font-extrabold text-xs uppercase tracking-widest text-white font-display">Aspiro AI</h2>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-1 hover:bg-slate-900 rounded"
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {/* Mobile Drawer Menu Grid */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#080d1a] text-[#f3f4f6] p-4 border-b border-slate-900 select-none z-50 absolute top-12 left-0 right-0 shadow-xl shadow-black/80">
          <div className="grid grid-cols-2 gap-2 text-xs">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 p-2.5 rounded-lg text-left ${
                  activeTab === item.id ? 'bg-indigo-600/20 text-indigo-300 font-bold border-l-2 border-indigo-500' : 'hover:bg-slate-950/40 text-slate-400'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Primary Workspace View Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {activeTab === "dashboard" && (
          <DashboardView 
            profile={profile} 
            tasks={tasks} 
            habits={habits} 
            activeTreeStage={activeTreeStage} 
            focusTimeToday={focusTimeToday}
            onNavigate={(tab) => setActiveTab(tab)} 
          />
        )}

        {activeTab === "planner" && (
          <PlannerView 
            tasks={tasks} 
            onAddTask={handleAddTask} 
            onUpdateStatus={handleUpdateStatus} 
            onDeleteTask={handleDeleteTask}
            onAddFocusMinutes={handleAddFocusMinutes} 
          />
        )}

        {activeTab === "syllabus" && (
          <SyllabusView 
            currentExam={profile.targetExam} 
            onUpdateExam={(examName) => setProfile(prev => ({ ...prev, targetExam: examName }))} 
          />
        )}

        {activeTab === "test" && (
          <TestView 
            reports={reports} 
            onAddReport={handleAddReport} 
            onDeleteReport={handleDeleteReport} 
            targetExam={profile.targetExam} 
          />
        )}

        {activeTab === "focus" && (
          <FocusView 
            onAddFocusMinutes={handleAddFocusMinutes} 
            onAddTree={handleAddTree} 
            activeTreeStage={activeTreeStage}
            setActiveTreeStage={setActiveTreeStage}
          />
        )}

        {activeTab === "habit" && (
          <HabitView 
            habits={habits} 
            onToggleHabit={handleToggleHabit} 
            onAddHabit={handleAddHabit} 
            onDeleteHabit={handleDeleteHabit} 
          />
        )}

        {activeTab === "practice" && (
          <PracticeView 
            currentExam={profile.targetExam} 
          />
        )}

        {activeTab === "ai" && (
          <AIView 
            targetExam={profile.targetExam} 
          />
        )}

        {activeTab === "flashcards" && (
          <FlashcardsView 
            flashcards={flashcards} 
            onAddFlashcard={handleAddFlashcard} 
            onUpdateFlashcard={handleUpdateFlashcard} 
            onDeleteFlashcard={handleDeleteFlashcard} 
          />
        )}

        {activeTab === "analytics" && (
          <AnalyticsView 
            profile={profile} 
            tasks={tasks} 
            habits={habits} 
            reports={reports} 
            focusHoursTotal={focusHoursTotal} 
          />
        )}
      </main>

    </div>
  );
}
