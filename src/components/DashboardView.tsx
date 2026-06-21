import React, { useState, useEffect } from 'react';
import { 
  Flame, Zap, Clock, CheckSquare, Award, AlertCircle, 
  Quote, RefreshCw, Heart, Bell, Calendar, Play, ChevronRight,
  X, Maximize2, Globe, Sparkles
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

  // Dynamic Exam target and Campus database
  const DREAM_MAP: Record<string, {
    dreamerImage: string;
    campusName: string;
    campusImage: string;
    campusLocation: string;
    description: string;
    dreamQuote: string;
    dayStory: string;
  }> = {
    "UPSC CSE": {
      dreamerImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
      campusName: "LBSNAA Mussoorie (Lal Bahadur Shastri National Academy of Administration)",
      campusImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
      campusLocation: "Mussoorie, Uttarakhand, India",
      description: "The crown jewel of every Indian civil services aspirant of UPSC. Walking through the majestic brick pillars of historic LBSNAA nestled amongst high misty Himalayan hills to steer the nation's progress with pride and executive clarity.",
      dreamQuote: "To serve, to guide, and to protect the citizens of India. Social impact is your ultimate compass.",
      dayStory: "You wake up under the chilly mountain rain of Mussoorie, pull on your formal riding uniform, and march towards the glorious LBSNAA assembly hall, prepped to administer nationwide welfare reform policy. The national crest glows on your blazer."
    },
    "JEE Main & Advanced": {
      dreamerImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      campusName: "IIT Delhi (Indian Institute of Technology)",
      campusImage: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5c?auto=format&fit=crop&w=1200&q=80",
      campusLocation: "Hauz Khas, New Delhi, India",
      description: "India's zenith of tech research and engineering breakthroughs. The landmark architectural library walls on Hauz Khas lawns host the brightest logical minds creating the global digital products of tomorrow.",
      dreamQuote: "Leverage logical architecture to revolutionize real-world systems.",
      dayStory: "You walk across the Hauz Khas green lawns in the golden morning sun, passing state-of-the-art supercomputers and quantum simulators, holding a fresh mug of chai with your research teammates before starting on a deep AI compiler build."
    },
    "NEET": {
      dreamerImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      campusName: "AIIMS Delhi (All India Institute of Medical Sciences)",
      campusImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
      campusLocation: "Ansari Nagar, New Delhi, India",
      description: "The absolute pinnacle of medical science, clinical research, and saving lives in the nation. Wearing the pristine white doctor's coat as an elite clinical expert to protect human health.",
      dreamQuote: "To cure sometimes, to relieve often, to comfort always.",
      dayStory: "You lace up your boots, adjust your clinical stethoscope, and enter AIIMS Delhi's legendary central corridor, side-by-side with leading cardiologists, ready to witness breakthrough cardiology rounds and heal the nation."
    },
    "GATE Computer Science": {
      dreamerImage: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80",
      campusName: "IISc Bangalore (Indian Institute of Science)",
      campusImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
      campusLocation: "Malleshwaram, Bengaluru, India",
      description: "The emerald canopy of ancient colonial research grounds. Translating mathematically intense abstractions, algorithm theory, and supercomputations into real-world paradigms.",
      dreamQuote: "Dissect core mathematical algorithms to pioneer future technological epochs.",
      dayStory: "The morning dew drops from old garden trees of Malleshwaram. Your server compiler successfully completes testing on a high-availability 100-node computer cluster, as research professors enter the computer division lab."
    },
    "CAT": {
      dreamerImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
      campusName: "IIM Ahmedabad (Indian Institute of Management)",
      campusImage: "https://images.unsplash.com/photo-1562774053-f5a524a409cd?auto=format&fit=crop&w=1200&q=80",
      campusLocation: "Vastrapur, Ahmedabad, Gujarat",
      description: "The iconic exposed red-brick architecture designed by Louis Kahn. Stepping out onto the 'Harvard of the East' to commands complex global markets, venture startups, and conglomerates.",
      dreamQuote: "Lead with strategic vision, build with optimization, and inspire people.",
      dayStory: "You stand adjacent to the beautiful red brick walls of Louis Kahn plaza. The premium business strategy case files are in your hand, fully prepped for the rigorous 8:00 AM interactive boardroom debate."
    },
    "SSC CGL": {
      dreamerImage: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=800&q=80",
      campusName: "Central Secretariat / North Block Cabinet Headquarters",
      campusImage: "https://images.unsplash.com/photo-1533227268428-f9ed0900fc3b?auto=format&fit=crop&w=1200&q=80",
      campusLocation: "Rajpath, New Delhi, India",
      description: "Executing policies in the prestigious sandblasted-stone cabinet towers of India's capital administrative core, supervising national custom boundaries and ministries.",
      dreamQuote: "Be the unyielding backbone upholding the sovereign executive affairs of State.",
      dayStory: "Entering the massive high-domed hallways of Ministry towers under Rajpath skies, you carry high-level strategic custom tracking schedules to keep the country's border economics working flawlessly."
    },
    "Banking Exams": {
      dreamerImage: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
      campusName: "Reserve Bank of India (RBI) Headquarters",
      campusImage: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
      campusLocation: "Fort, Mumbai, India",
      description: "Entering the pinnacle of the banking and sovereign reserve systems of India. Stepping onto the historic floors of Mint Road to preserve financial stability, analyze macro-indicators, and lead monetary policy operations.",
      dreamQuote: "Guard financial integrity and drive inclusive economic stability.",
      dayStory: "You walk through the tight, secure entry gates of the RBI vault in Mumbai Fort, holding detailed interest-rate trend analysis spreadsheets, greeted with professional reverence by central cabinet officials."
    }
  };

  const currentExam = profile.targetExam || "UPSC CSE";
  const matchedDream = DREAM_MAP[currentExam] || DREAM_MAP["UPSC CSE"];
  
  // Safe helper to proxy URLs and bypass client-side iframe restrictions
  const getProxyUrl = (url: string) => {
    if (!url) return "";
    if (url.startsWith("/") && !url.startsWith("//")) return url;
    return `/api/proxy-image?url=${encodeURIComponent(url)}`;
  };

  // Safe fallback if the dynamic image fails to load entirely
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450' fill='%230b1329'><rect width='100%25' height='100%25' fill='%230b1329'/><circle cx='400' cy='200' r='100' fill='%23312e81' opacity='0.3'/><text x='50%25' y='50%25' fill='%23818cf8' font-family='sans-serif' font-size='24' font-weight='bold' text-anchor='middle'>CAMPUS VISION</text><text x='50%25' y='60%25' fill='%23475569' font-family='sans-serif' font-size='14' font-weight='bold' text-anchor='middle'>GRIND TODAY — SUCCEED TOMORROW</text></svg>";
  };
  
  // LIVE WEBSHOTS / GALLERY STATE
  const [showStory, setShowStory] = useState(false);
  const [campusGallery, setCampusGallery] = useState<Array<{label: string, url: string, source: string}>>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [galleryError, setGalleryError] = useState("");
  const [zoomImage, setZoomImage] = useState<null | {label: string, url: string, source: string}>(null);

  // Human Mindset Check-in states
  const [userMood, setUserMood] = useState<string | null>(null);
  const [moodMessage, setMoodMessage] = useState<string>("");

  // Soundscape audio controller using synthesized ambient rain generator (Web Audio API)
  const [isPlayingRain, setIsPlayingRain] = useState<boolean>(false);
  const [audioCtx, setAudioCtx] = useState<any>(null);
  const [noiseSource, setNoiseSource] = useState<any>(null);

  const startAtmosphericRain = () => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;
      const ctx = new AudioCtxClass();
      
      // Synthesize pink/brown relaxing rain coordinates
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Brownian noise filter approximation for cosy deep rainy ambiance
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 4.2; // Volume gain
      }

      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(380, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, ctx.currentTime);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      source.start();
      setAudioCtx(ctx);
      setNoiseSource(source);
    } catch (e) {
      console.warn("Audio Context sandbox restriction:", e);
    }
  };

  const stopAtmosphericRain = () => {
    if (noiseSource) {
      try { noiseSource.stop(); } catch(e){}
    }
    if (audioCtx) {
      try { audioCtx.close(); } catch(e){}
    }
    setNoiseSource(null);
    setAudioCtx(null);
  };

  const toggleRainAmbiance = () => {
    if (isPlayingRain) {
      stopAtmosphericRain();
      setIsPlayingRain(false);
    } else {
      startAtmosphericRain();
      setIsPlayingRain(true);
    }
  };

  // Cleaning up sound synthesizers upon component unmounting
  useEffect(() => {
    return () => {
      if (noiseSource) {
        try { noiseSource.stop(); } catch(e){}
      }
      if (audioCtx) {
        try { audioCtx.close(); } catch(e){}
      }
    };
  }, []);

  // Pranayama Breath cycle states (Square/Box relaxation study routine)
  const [breathPhase, setBreathPhase] = useState<'Breathe In' | 'Hold Air' | 'Breathe Out' | 'Rest Empty'>('Breathe In');
  const [breathSeconds, setBreathSeconds] = useState<number>(4);
  const [isBreathingGuided, setIsBreathingGuided] = useState<boolean>(false);

  useEffect(() => {
    if (!isBreathingGuided) {
      setBreathSeconds(4);
      setBreathPhase('Breathe In');
      return;
    }
    const interval = setInterval(() => {
      setBreathSeconds(prev => {
        if (prev <= 1) {
          setBreathPhase(current => {
            if (current === 'Breathe In') return 'Hold Air';
            if (current === 'Hold Air') return 'Breathe Out';
            if (current === 'Breathe Out') return 'Rest Empty';
            return 'Breathe In';
          });
          return 4;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isBreathingGuided]);

  const handleMoodSelect = (moodId: string, customMessage: string) => {
    setUserMood(moodId);
    setMoodMessage(customMessage);
  };

  // Dynamic fetch handler for the destination campus
  const handleVisualizeCampus = async () => {
    const nextState = !showStory;
    setShowStory(nextState);
    if (nextState) {
      setLoadingGallery(true);
      setGalleryError("");
      try {
        const response = await fetch('/api/campus-images', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ targetExam: currentExam })
        });
        if (!response.ok) throw new Error("Server query delayed");
        const data = await response.json();
        if (data.success && data.gallery) {
          setCampusGallery(data.gallery);
        } else {
          throw new Error("No imagery found on live database");
        }
      } catch (err: any) {
        console.warn("Live Wikipedia campus images failed, using fallback library:", err);
        setGalleryError("Using pre-loaded motivational high-density renders for your examination.");
      } finally {
        setLoadingGallery(false);
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in" id="dashboard-container">
      {/* Welcome Banner */}
      <div className="bg-[#0b0f19] border border-slate-800/80 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-505/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10 font-sans">
          <div>
            <span className="bg-indigo-500/15 text-indigo-300 text-[10px] px-3 py-1 rounded-full border border-indigo-400/20 font-bold font-mono tracking-wider uppercase">
              🏆 TARGETING: {profile.targetExam}
            </span>
            <h1 id="welcome-header" className="text-2xl md:text-3xl font-bold mt-2 font-display tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-200">
              Aspiro AI Desktop: Welcome Back, {profile.name}!
            </h1>
            <p className="text-slate-400 mt-1.5 text-sm max-w-xl">
              "Consistency outperforms brilliance." Today's Daily study goal is <strong className="text-amber-300 font-bold">{profile.dailyGoalHours} hours</strong>. Let's secure some gold badges.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('planner')}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 transition-all text-white px-5 py-3 rounded-xl font-bold shadow-lg shadow-indigo-600/10 text-xs cursor-pointer tracking-wider uppercase"
          >
            <Play size={14} fill="white" /> Start Study Session
          </button>
        </div>
      </div>

      {/* HUMANIZED MINDSET SUPPORT & ATMOSPHERIC STUDY RETREAT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in font-sans">
        
        {/* Daily Mindset & Supportive Check-In (7 cols) */}
        <div className="lg:col-span-7 bg-[#0b0f19] border border-slate-800/80 rounded-2xl p-5 md:p-6 space-y-4 human-pulsing-border border-solid relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg">
              <Heart size={16} className="fill-amber-400/20" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-100 font-display tracking-tight uppercase">Aspirant Headspace Sanctuary</h3>
              <p className="text-[11px] text-slate-400">Pratham, how is your studying mind feeling in this exact moment?</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1 font-sans">
            {[
              { id: "focused", emoji: "🔥", label: "Hyper-Focused", msg: `Incredible momentum! Today's efforts are building a stellar foundation for the ${profile.targetExam} examination. Block out distractions and let's conquer your highest-priority goals.` },
              { id: "calm", emoji: "🧘", label: "Calm & Grounded", msg: "Exquisite headspace. Gentle, consistent study sessions generate deep retention. Let's do a quiet, rewarding focus block or write a simple card set." },
              { id: "fatigued", emoji: "🛌", label: "Tired / Exhausted", msg: "Exams are a marathon, not a sprint. It's completely valid to feel low on energy. Let's activate cozy rain sounds and review light flashcards for 15 minutes." },
              { id: "overwhelmed", emoji: "🌱", label: "Overwhelmed", msg: "A mountain is climbed step-by-step. Don't worry about the whole syllabus today. Just clear ONE simple task. We are rooting for you!" }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => handleMoodSelect(m.id, m.msg)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold select-none cursor-pointer transition-all active:scale-95 ${
                  userMood === m.id
                    ? "bg-amber-500/10 border-amber-500/40 text-amber-300 font-bold shadow-md shadow-amber-505/5"
                    : "bg-slate-950/40 border-slate-800 hover:border-slate-700 text-slate-350 hover:text-slate-100"
                }`}
              >
                <span>{m.emoji}</span>
                <span>{m.label}</span>
              </button>
            ))}
          </div>

          {/* Conversational Empathetic Feedback */}
          {userMood ? (
            <div className="bg-gradient-to-r from-amber-500/5 to-indigo-500/5 border border-amber-500/15 p-4 rounded-xl text-xs space-y-2 text-slate-200 animate-fade-in font-sans leading-relaxed">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold font-display uppercase tracking-wider text-[10px]">
                <Sparkles size={11} className="animate-spin" style={{ animationDuration: '6s' }} /> Aspiro Compassionate Partner
              </div>
              <p className="italic text-slate-300 font-medium">
                "{moodMessage}"
              </p>
            </div>
          ) : (
            <div className="bg-slate-950/20 border border-slate-900 border-dashed p-4 rounded-xl text-xs text-slate-400 text-center py-5 font-sans leading-relaxed">
              Choose your mindset above to receive tailored motivation & healthy study strategy buffers.
            </div>
          )}
        </div>

        {/* Cozy Soundscape & Breathing Cycle (5 cols) */}
        <div className="lg:col-span-5 bg-[#0b0f19] border border-slate-800/80 rounded-2xl p-5 md:p-6 space-y-4 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-3 font-sans">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg">
                  <Play size={14} className="fill-indigo-400/25 text-indigo-450" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-100 font-display tracking-tight uppercase">Study Retreat & Focus Rain</h3>
                </div>
              </div>
              
              {/* Rain Switcher */}
              <button
                onClick={toggleRainAmbiance}
                className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg border cursor-pointer select-none transition-all flex items-center gap-1 ${
                  isPlayingRain
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 animate-pulse"
                    : "bg-slate-950/40 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                <span>🌧️</span>
                <span>{isPlayingRain ? "Rain Active (Synthesized)" : "Mute Rain"}</span>
              </button>
            </div>

            {isPlayingRain && (
              <div className="flex items-center gap-1.5 p-2 px-3 bg-indigo-505/5 border border-indigo-500/10 rounded-xl">
                <div className="flex items-end gap-1 h-3 shrink-0">
                  <span className="w-1 bg-indigo-400/80 rounded-full animate-bounce h-2" style={{ animationDelay: '0.1s' }} />
                  <span className="w-1 bg-indigo-400/80 rounded-full animate-bounce h-3.5" style={{ animationDelay: '0.3s' }} />
                  <span className="w-1 bg-indigo-400/80 rounded-full animate-bounce h-1.5" style={{ animationDelay: '0.5s' }} />
                  <span className="w-1 bg-indigo-400/80 rounded-full animate-bounce h-2.5" style={{ animationDelay: '0.2s' }} />
                </div>
                <span className="text-[10px] text-indigo-300 font-mono font-bold uppercase tracking-wider">
                  Atmospheric offline sound waves are soothing your nervous system.
                </span>
              </div>
            )}

            {/* Square Breathing Pranayama */}
            <div className="border-t border-slate-900 pt-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider font-mono">🧘‍♀️ Box Breathing Stress Reliever</p>
                <button
                  onClick={() => setIsBreathingGuided(!isBreathingGuided)}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border cursor-pointer transition-all ${
                    isBreathingGuided
                      ? "bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/10"
                      : "bg-slate-950/20 border-slate-800/80 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isBreathingGuided ? "Deactivate Breath" : "Activate Breath"}
                </button>
              </div>

              {isBreathingGuided ? (
                <div className="flex items-center gap-4 bg-slate-950/40 p-3 rounded-xl border border-slate-900 animate-fade-in font-sans">
                  {/* Pulse Bubble */}
                  <div className="w-14 h-14 rounded-full bg-indigo-600/10 border-2 border-indigo-400 flex flex-col items-center justify-center shrink-0 breathe-indicator">
                    <span className="text-xs font-black text-indigo-350">{breathSeconds}s</span>
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-indigo-300 font-display uppercase tracking-widest">{breathPhase}</p>
                    <p className="text-[10px] text-slate-400 leading-normal mt-0.5">
                      {breathPhase === 'Hold Air' && "Lock your lungs. Steady your study attention coordinates."}
                      {breathPhase === 'Breathe In' && "Slow, deep inhale. Power up conceptual fuel cells."}
                      {breathPhase === 'Breathe Out' && "Slow, gentle release. Let go of exam fatigue and focus."}
                      {breathPhase === 'Rest Empty' && "Wait inside zero-gravity stillness before the next loop."}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-[10.5px] text-slate-400 leading-normal">
                  Engage in 1 minute of Box Breathing (4s Inhale, 4s Hold, 4s Exhale, 4s Pause) to instantly reset Cortisol levels before practice tests.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* NEW SECTION: TARGET EXAM VISUAL CAMPUS & ASPIRANT DREAM */}
      <div className="bg-slate-950 border border-slate-800/85 rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-900 pb-4 gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-100 font-display flex items-center gap-2 tracking-tight">
              <span className="p-1 px-2.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-455 rounded text-xs">Aspirant Vision Hub</span>
              Dream Target & Historical Campus
            </h2>
            <p className="text-xs text-slate-400 mt-1">Visualize your destination campus to evoke psychological focus and continuous recall energy.</p>
          </div>
          <button 
            onClick={handleVisualizeCampus}
            disabled={loadingGallery}
            className="text-xs font-black text-indigo-300 hover:text-white select-none bg-indigo-600/20 hover:bg-indigo-600/45 border border-indigo-500/30 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-sm active:scale-95"
          >
            <Globe size={13} className={loadingGallery ? "animate-spin text-indigo-400" : ""} />
            {loadingGallery ? "Accessing Live Web Satellite..." : showStory ? "Hide Visualizations" : "✨ Visualize My Live Target Campus"}
          </button>
        </div>

        {/* Story visualization text */}
        {showStory && (
          <div className="bg-gradient-to-r from-indigo-950/30 to-violet-950/30 border border-indigo-900/40 p-4 rounded-xl text-xs text-indigo-200 leading-relaxed font-medium animate-fade-in flex items-start gap-3">
            <span className="text-xl shrink-0">🏛️</span>
            <div>
              <p className="font-bold text-indigo-300 font-display mb-1">A Day in Your Future Life — At {matchedDream.campusName}</p>
              <p className="italic font-serif">"{matchedDream.dayStory}"</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
          {/* Left Block: The Dreaming Child (Aspirant Motivation) */}
          <div className="lg:col-span-4 relative group rounded-xl overflow-hidden border border-slate-800 bg-[#0b0f19] flex flex-col justify-end min-h-[220px]">
            <img 
              src={getProxyUrl(matchedDream.dreamerImage)} 
              alt="Aspirant Dreamer studying diligently" 
              className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
              onError={handleImageError}
            />
            {/* Soft gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent pointer-events-none" />
            
            <div className="p-4 relative z-10 space-y-2">
              <span className="bg-indigo-600/30 text-indigo-300 border border-indigo-500/20 text-[9px] uppercase tracking-widest px-2 py-0.5 rounded font-mono font-black">
                THE STUDY DREAMER
              </span>
              <p className="text-xs font-bold text-slate-100 italic leading-relaxed font-serif">
                "{matchedDream.dreamQuote}"
              </p>
              <p className="text-[10px] text-slate-400">
                Every hour spent revising mock sets or DPSP principles brings the dream ever closer to life.
              </p>
            </div>
          </div>

          {/* Right Block: Dynamic Landmark Campus Destination */}
          <div className="lg:col-span-8 relative group rounded-xl overflow-hidden border border-slate-800 bg-[#0b0f19] flex flex-col justify-end min-h-[220px]">
            <img 
              src={getProxyUrl(matchedDream.campusImage)} 
              alt={matchedDream.campusName} 
              className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
              onError={handleImageError}
            />
            {/* Crimson shadow backdrop */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/30 to-transparent pointer-events-none" />

            <div className="p-5 relative z-10 space-y-2">
              <div className="flex items-center gap-1.5">
                <span className="bg-emerald-500/20 text-emerald-400 text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded font-mono font-extrabold border border-emerald-500/20">
                  DREAM IN SIGHT
                </span>
                <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                  🌐 Location: {matchedDream.campusLocation}
                </span>
              </div>
              
              <h3 className="text-base font-extrabold text-white tracking-tight font-display">
                {matchedDream.campusName}
              </h3>
              
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl font-sans font-medium">
                {matchedDream.description}
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Live Campus Gallery Row */}
        {showStory && (loadingGallery || campusGallery.length > 0 || galleryError) && (
          <div className="pt-5 border-t border-slate-910/80 animate-fade-in space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h3 className="text-xs font-extrabold font-mono text-indigo-405 tracking-wider uppercase flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Live Web-Fetched Archive & Scenic Vision Gallery
              </h3>
              <span className="text-[10px] text-slate-500 font-mono">
                Click any image to enlarge and activate focus
              </span>
            </div>

            {loadingGallery ? (
              <div className="py-12 text-center space-y-3 bg-slate-950/40 border border-indigo-950/45 rounded-xl">
                <div className="w-8 h-8 border-2 border-indigo-550/20 border-t-indigo-400 rounded-full animate-spin mx-auto" />
                <p className="text-xs text-indigo-350 font-semibold font-mono">
                  🛰️ Resolving dynamic image-links & Wikimedia archives for {matchedDream.campusName}...
                </p>
                <p className="text-[10px] text-slate-504">Mapping high-resolution destination coordinates to maximize Study Motivation.</p>
              </div>
            ) : galleryError ? (
              <div className="p-3.5 bg-rose-950/10 border border-rose-900/30 rounded-xl text-xs text-rose-350 font-mono text-center">
                ⚠️ {galleryError}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {campusGallery.map((img, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setZoomImage(img)}
                    className="relative group rounded-xl overflow-hidden border border-slate-800/80 bg-slate-950 flex flex-col justify-end h-44 hover:border-indigo-500/60 transition-all shadow-lg cursor-pointer group"
                  >
                    <img 
                      src={getProxyUrl(img.url)} 
                      alt={img.label} 
                      className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-80 transition-all duration-500"
                      referrerPolicy="no-referrer"
                      onError={handleImageError}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />
                    
                    <span className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-all bg-indigo-650/90 text-white rounded p-1 hover:scale-110">
                      <Maximize2 size={10} />
                    </span>

                    <span className="absolute top-2.5 left-2.5 bg-slate-900/90 text-slate-400 text-[8.5px] font-bold font-mono px-2 py-0.5 rounded border border-slate-800">
                      {img.source}
                    </span>

                    <div className="p-3 relative z-10 space-y-0.5">
                      <p className="text-xs font-extrabold text-white font-display tracking-tight drop-shadow-md">
                        {img.label}
                      </p>
                      <p className="text-[9px] text-slate-400 font-mono">
                        🎯 Destination of study persistence
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Dynamic Zoom Modal Component for Campus Visions */}
        {zoomImage && (
          <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in font-sans">
            <div className="bg-[#0b0f19] border border-slate-805 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative space-y-4">
              <button 
                onClick={() => setZoomImage(null)}
                className="absolute top-4 right-4 bg-slate-900/90 hover:bg-rose-955 text-slate-300 hover:text-white rounded-full p-2 border border-slate-800/80 cursor-pointer z-50 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="relative aspect-video w-full bg-slate-950">
                <img 
                  src={getProxyUrl(zoomImage.url)} 
                  alt={zoomImage.label} 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                />
                <div className="absolute top-4 left-4 bg-slate-900/80 text-indigo-300 text-[10px] uppercase font-mono tracking-widest px-3 py-1 rounded border border-slate-800">
                  {zoomImage.source} Live Feed
                </div>
              </div>

              <div className="p-6 pt-2 space-y-3">
                <p className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest">🏆 ACTIVE MOTIVATION RECALL</p>
                <h3 className="text-xl font-bold text-white font-display tracking-tight">{zoomImage.label}</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Behold the precise bricks, scenery, and atmosphere of the sanctuary where your hard work will manifest. Keep grinding through your cards and tests today — every minute of active study transforms this coordinate into your everyday reality.
                </p>
                <div className="pt-2 flex justify-end">
                  <button 
                    onClick={() => setZoomImage(null)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-5 py-2.5 rounded-lg cursor-pointer transition-all uppercase tracking-wider"
                  >
                    ✊ Back to my studies
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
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
