import React, { useState, useEffect } from 'react';
import { 
  Plus, Play, Layers, Calendar, CheckSquare, BrainCircuit,
  Trash2, AlertCircle, Sparkles, Search, Award, Info
} from 'lucide-react';
import { Flashcard } from '../types';
import { SYLLABUS_DATABASE } from '../data/syllabus';

interface FlashcardProps {
  flashcards: Flashcard[];
  onAddFlashcard: (fc: Omit<Flashcard, 'id'>) => void;
  onUpdateFlashcard: (fc: Flashcard) => void;
  onDeleteFlashcard: (id: string) => void;
  targetExam: string;
}

export default function FlashcardsView({ 
  flashcards, 
  onAddFlashcard, 
  onUpdateFlashcard, 
  onDeleteFlashcard,
  targetExam
}: FlashcardProps) {
  const availableSubjects = SYLLABUS_DATABASE[targetExam] || SYLLABUS_DATABASE["UPSC CSE"] || [];

  // New flashcard form state
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [customTopicText, setCustomTopicText] = useState('');

  // Search & Filter state for Library Index
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState('All');

  // AI loading status text
  const [aiLoading, setAiLoading] = useState(false);
  const [aiStatusMessage, setAiStatusMessage] = useState('');

  // Synchronously seed subject and topic when targetExam changes
  useEffect(() => {
    if (availableSubjects.length > 0) {
      const defaultSub = availableSubjects[0].name;
      setSubject(defaultSub);

      const items = availableSubjects[0].topics || [];
      if (items.length > 0) {
        setTopic(items[0].name);
      } else {
        setTopic('custom_topic');
      }
    }
  }, [targetExam, availableSubjects]);

  // Hook-friendly selection change
  const handleSubjectChange = (newSub: string) => {
    setSubject(newSub);
    const chosenSubObj = availableSubjects.find(sub => sub.name === newSub);
    const items = chosenSubObj?.topics || [];
    if (items.length > 0) {
      setTopic(items[0].name);
    } else {
      setTopic('custom_topic');
    }
  };

  // State calculations for dynamic syllabus-integrated select
  const currentSubjectObj = availableSubjects.find(sub => sub.name === subject);
  const activeTopicsOfSubject = currentSubjectObj?.topics || [];

  // Review session state
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Filter study cards needing review today
  const todayStr = new Date().toISOString().split('T')[0];
  const cardsToReview = flashcards.filter(fc => {
    return !fc.nextReviewDate || fc.nextReviewDate <= todayStr;
  });

  // Dynamic statistics indicators
  const totalCount = flashcards.length;
  const reviewTodayCount = cardsToReview.length;
  const studiedCount = flashcards.filter(fc => fc.repetitions > 0).length;
  const highEaseCount = flashcards.filter(fc => fc.easeFactor >= 2.6).length;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const finalTopic = topic === 'custom_topic' ? customTopicText.trim() : topic.trim();
    if (!front.trim() || !back.trim() || !finalTopic) {
      setAiStatusMessage('⚠️ Please provide card front, back, and pick a topic!');
      return;
    }

    onAddFlashcard({
      front: front.trim(),
      back: back.trim(),
      subject,
      topic: finalTopic,
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: todayStr
    });

    setFront('');
    setBack('');
    setCustomTopicText('');
    setAiStatusMessage('✨ Flashcard successfully created!');
    setTimeout(() => setAiStatusMessage(''), 3000);
  };

  // Interactive AI auto-fill capability
  const handleAiAutoFill = async () => {
    const finalTopic = topic === 'custom_topic' ? customTopicText.trim() : topic.trim();
    if (!finalTopic) {
      setAiStatusMessage('⚠️ Please choose a topic or enter a Custom topic name first!');
      return;
    }

    setAiLoading(true);
    setAiStatusMessage('✍️ Human Teacher is drafting a high-yield flashcard...');
    try {
      const response = await fetch('/api/gemini/generate-flashcard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          subject,
          topic: finalTopic,
          targetExam
        })
      });

      if (!response.ok) throw new Error('API server down');
      const data = await response.json();
      if (data.front && data.back) {
        setFront(data.front);
        setBack(data.back);
        setAiStatusMessage('✨ Master Flashcard drafted! Review and hit "Add Card".');
      } else {
        throw new Error('Malformed schema returned');
      }
    } catch (err) {
      console.warn("AI generation offline. Using local template builder...", err);
      setFront(`Explain the core exam weightage, trap, and definition of ${finalTopic} for ${targetExam}.`);
      setBack(`### 🧠 Study Guide: ${finalTopic}\n\n1. **Core Concept**: Detail standard constants, equations or rules of ${finalTopic}.\n2. **The Pitfall**: Neglecting extreme parameters (like boundary constraints) that examiners love testing.`);
      setAiStatusMessage('⚡ Local flashcard template loaded!');
    } finally {
      setAiLoading(false);
      setTimeout(() => setAiStatusMessage(''), 4500);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // SM-2 Spaced Repetition recall update engine
  const handleRateRecall = (quality: number) => {
    const activeCard = cardsToReview[reviewIndex];
    let { intervalDays, easeFactor, repetitions } = activeCard;

    if (quality >= 3) {
      if (repetitions === 0) {
        intervalDays = 1;
      } else if (repetitions === 1) {
        intervalDays = 6;
      } else {
        intervalDays = Math.round(intervalDays * easeFactor);
      }
      repetitions++;
    } else {
      repetitions = 0;
      intervalDays = 1;
    }

    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;

    const nextDateObj = new Date();
    nextDateObj.setDate(nextDateObj.getDate() + intervalDays);
    const nextReviewDateStr = nextDateObj.toISOString().split('T')[0];

    onUpdateFlashcard({
      ...activeCard,
      intervalDays,
      easeFactor,
      repetitions,
      nextReviewDate: nextReviewDateStr
    });

    setIsFlipped(false);
    setReviewIndex(prev => prev + 1);
  };

  const activeCard = cardsToReview[reviewIndex];

  // Dynamic filter for Card Index List
  const filteredCards = flashcards.filter(fc => {
    const query = searchQuery.toLowerCase().trim();
    const matchSearch = !query || 
      fc.front.toLowerCase().includes(query) ||
      fc.back.toLowerCase().includes(query) ||
      fc.topic.toLowerCase().includes(query);

    const matchSubject = filterSubject === 'All' || fc.subject === filterSubject;
    return matchSearch && matchSubject;
  });

  return (
    <div className="space-y-6 animate-fade-in" id="spaced-repetition-studio">
      
      {/* Upper Statistics Summary Widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-505/10 text-indigo-400">
            <Layers size={20} />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-mono">TOTAL DECK CARDS</p>
            <h4 className="text-sm font-extrabold text-slate-200">{totalCount} Cards</h4>
          </div>
        </div>

        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-rose-500/10 text-rose-400">
            <Calendar size={20} />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-mono">SCHEDULED TODAY</p>
            <h4 className="text-sm font-extrabold text-rose-400">{reviewTodayCount} Cards</h4>
          </div>
        </div>

        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
            <CheckSquare size={20} />
          </div>
          <div>
            <p className="text-[10px] text-slate-550 font-mono">CARDS STUDIED</p>
            <h4 className="text-sm font-extrabold text-emerald-400">{studiedCount} Practiced</h4>
          </div>
        </div>

        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
            <BrainCircuit size={20} />
          </div>
          <div>
            <p className="text-[10px] text-slate-550 font-mono">HIGH RECALL SCORING</p>
            <h4 className="text-sm font-extrabold text-amber-400">{highEaseCount} Cards</h4>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Hand: Create Study Flashcard Form with integrated subject/topic lists */}
        <div className="space-y-6">
          <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-bold text-slate-200 text-sm font-display tracking-tight">Create Study Flashcard</h2>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full font-semibold">
                Syllabus Integrated
              </span>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              {/* Subject Dropdown Select */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 flex items-center gap-1">
                  Subject Domain
                </label>
                <select
                  value={subject}
                  onChange={(e) => handleSubjectChange(e.target.value)}
                  className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500 cursor-pointer"
                >
                  {availableSubjects.map((sub) => (
                    <option key={sub.name} value={sub.name} className="bg-slate-900">
                      {sub.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dynamic Topic Dropdown Select instead of entering in box message */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-xs font-semibold text-slate-400">Chapters / Topics</label>
                  <span className="text-[9px] text-slate-500 font-mono">({activeTopicsOfSubject.length} listed)</span>
                </div>
                
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-105 outline-hidden focus:border-indigo-500 cursor-pointer"
                >
                  {activeTopicsOfSubject.map((topItem) => (
                    <option key={topItem.name} value={topItem.name}>
                      {topItem.name}
                    </option>
                  ))}
                  <option value="custom_topic" className="text-indigo-450 font-bold">
                    ✏️ Enter Custom Topic Name...
                  </option>
                </select>
              </div>

              {/* Display custom input text field ONLY if custom_topic is picked */}
              {topic === 'custom_topic' && (
                <div className="animate-fade-in">
                  <label className="block text-xs font-semibold text-indigo-400 mb-1">Enter Custom Topic Name</label>
                  <input
                    type="text"
                    value={customTopicText}
                    onChange={(e) => setCustomTopicText(e.target.value)}
                    placeholder="e.g., Quantum Entanglement Mechanics"
                    className="border border-indigo-950/60 rounded-lg p-2.5 w-full text-xs bg-slate-950 text-slate-100 placeholder-slate-700 outline-hidden focus:border-indigo-500"
                    required={topic === 'custom_topic'}
                  />
                </div>
              )}

              {/* High-yielding AI Autofiller widget block */}
              <div className="pt-1">
                <button
                  type="button"
                  disabled={aiLoading}
                  onClick={handleAiAutoFill}
                  className="w-full bg-slate-900/80 hover:bg-slate-905 border border-indigo-900/40 text-indigo-300 text-xs rounded-xl py-2 px-3 flex items-center justify-center gap-1.5 transition-all outline-hidden cursor-pointer"
                >
                  <Sparkles size={13} className={aiLoading ? "animate-pulse text-amber-450" : "text-indigo-450"} />
                  {aiLoading ? "AI composing card..." : "✨ AI Auto-generate Card Content"}
                </button>
              </div>

              {aiStatusMessage && (
                <p className="text-[10px] text-indigo-300 font-medium italic text-center">
                  {aiStatusMessage}
                </p>
              )}

              {/* Card Front face */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Card Front face</label>
                <textarea
                  value={front}
                  onChange={(e) => setFront(e.target.value)}
                  placeholder="e.g., State the primary definition or crucial theorem."
                  className="border border-slate-800 rounded-lg p-2.5 w-full text-xs h-16 bg-slate-950 text-slate-200 placeholder-slate-705 outline-hidden focus:border-indigo-500 font-sans"
                  required
                />
              </div>

              {/* Card Back face */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">Card Back face (Detailed response)</label>
                <textarea
                  value={back}
                  onChange={(e) => setBack(e.target.value)}
                  placeholder="e.g., Explanatory steps, target pitfalls, or active notes."
                  className="border border-slate-800 rounded-lg p-2.5 w-full text-xs h-20 bg-slate-950 text-slate-200 placeholder-slate-705 outline-hidden focus:border-indigo-500 font-sans"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl py-3 text-xs font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer h-11 shadow-md shadow-indigo-900/20"
              >
                <Plus size={14} /> Add Card to Deck
              </button>
            </form>
          </div>

          <div className="bg-slate-955/35 border border-slate-800 rounded-xl p-4 text-slate-400 space-y-2 shadow-md">
            <h4 className="font-bold text-xs text-slate-200 flex items-center gap-1.5 font-mono">
              <Info size={13} className="text-indigo-400" /> SM-2 Spaced Retrieval Guide
            </h4>
            <p className="text-[10px] leading-relaxed text-slate-400">
              Pick subjects and topics directly from listed menus to design targets tailored precisely to standard competitive exams.
            </p>
          </div>
        </div>

        {/* Right Hand / Main Area: Review Viewport and Library Filters */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-3 font-sans">
            <div className="flex items-center gap-2.5">
              <Layers className="text-indigo-400 shrink-0" size={18} />
              <div>
                <h3 className="font-bold text-slate-205 text-xs">Aspirant's Active Deck Library</h3>
                <p className="text-[10px] text-emerald-450 font-bold font-mono">
                  {reviewTodayCount === 0 ? "🎉 Completed today's scheduled revision!" : `⏳ ${reviewTodayCount} cards scheduled for recall today`}
                </p>
              </div>
            </div>
            
            {reviewTodayCount > 0 && !isReviewMode && (
              <button
                onClick={() => {
                  setIsReviewMode(true);
                  setReviewIndex(0);
                  setIsFlipped(false);
                }}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-lg shadow-indigo-950/40"
              >
                <Play size={12} fill="white" /> Start Spaced Recall ({reviewTodayCount})
              </button>
            )}

            {isReviewMode && (
              <button
                onClick={() => setIsReviewMode(false)}
                className="bg-slate-900 hover:bg-slate-850 text-slate-300 px-4 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer border border-slate-800"
              >
                Close Recall Deck
              </button>
            )}
          </div>

          {isReviewMode ? (
            reviewIndex >= cardsToReview.length ? (
              <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-12 text-center shadow-lg space-y-4">
                <Award className="mx-auto text-amber-400 animate-bounce" size={48} />
                <h3 className="font-extrabold text-slate-100 text-base font-display">Recall Batch Completed!</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">Sensational persistence. Your brain pathways have reinforced their memory channels. Space parameters updated!</p>
                <button
                  onClick={() => setIsReviewMode(false)}
                  className="bg-indigo-650 hover:bg-indigo-600 text-white px-4.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Return to deck index
                </button>
              </div>
            ) : (
              <div className="space-y-4 font-sans">
                {/* Micro-Card visualization */}
                <div 
                  onClick={handleFlip}
                  className="bg-slate-950 border border-slate-800 hover:border-indigo-500 rounded-2xl p-8 min-h-[220px] flex flex-col justify-between items-center text-center shadow-lg cursor-pointer select-none transition-all duration-300 relative overflow-hidden group"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 to-violet-500"></div>
                  
                  <div className="w-full flex justify-between items-center text-[10px] text-slate-500 pb-3 border-b border-slate-900">
                    <span className="font-bold uppercase text-[9px] bg-indigo-500/15 border border-indigo-550/50 text-indigo-300 px-2.5 py-0.5 rounded font-mono">
                      {activeCard.subject}
                    </span>
                    <span className="font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded">
                      Topic: {activeCard.topic}
                    </span>
                  </div>

                  <div className="py-6 px-4">
                    {!isFlipped ? (
                      <div className="space-y-2">
                        <span className="text-[10px] text-indigo-400 uppercase tracking-widest font-bold font-mono">RECALL FRONT</span>
                        <p className="text-base font-extrabold text-slate-100 leading-relaxed max-w-lg mx-auto">
                          {activeCard.front}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2 animate-fade-in">
                        <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold font-mono">TEACHER RESPONSE</span>
                        <p className="text-sm font-medium text-slate-300 leading-relaxed whitespace-pre-wrap text-left max-w-lg mx-auto">
                          {activeCard.back}
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-[10px] text-slate-500 italic font-mono group-hover:text-indigo-400 transition-colors">
                    [!Click card face to flip and grade your memory accuracy]
                  </p>
                </div>

                {isFlipped && (
                  <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 shadow-xl space-y-3 animate-fade-in">
                    <p className="text-xs font-bold text-slate-200 text-center font-mono">
                      Rate memory correctness to calculate future spaced interval:
                    </p>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                      {[
                        { val: 0, label: "Forgot", color: "bg-rose-950/20 hover:bg-rose-900/30 border-rose-900/40 text-rose-300" },
                        { val: 1, label: "Wrong", color: "bg-red-950/20 hover:bg-red-900/30 border-red-900/40 text-red-300" },
                        { val: 2, label: "Tough", color: "bg-amber-955/20 hover:bg-amber-900/30 border-amber-900/40 text-amber-300" },
                        { val: 3, label: "Heavy Effort", color: "bg-yellow-950/20 hover:bg-yellow-900/20 border-yellow-850/45 text-yellow-300" },
                        { val: 4, label: "Good", color: "bg-emerald-950/20 hover:bg-emerald-900/30 border-emerald-900/40 text-emerald-300" },
                        { val: 5, label: "Instant", color: "bg-emerald-600 hover:bg-emerald-500 border-transparent text-white shadow-md shadow-emerald-950/20" }
                      ].map(rat => (
                        <button
                          key={rat.val}
                          onClick={() => handleRateRecall(rat.val)}
                          className={`p-2 rounded-lg border text-[10px] font-bold tracking-tight text-center flex flex-col justify-between items-center transition-all cursor-pointer h-12 ${rat.color}`}
                        >
                          <span className="font-mono text-xs">{rat.val}</span>
                          <span className="truncate max-w-full text-[9px]">{rat.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          ) : (
            /* Card Index visual listing */
            <div className="space-y-4 font-sans">
              
              <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-3.5 shadow-md flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search size={14} className="absolute left-3.5 top-3 text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search keywords, cards, or topic channels..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-xs text-slate-200 outline-hidden placeholder-slate-700 focus:border-indigo-500"
                  />
                </div>

                <div className="w-full sm:w-56">
                  <select
                    value={filterSubject}
                    onChange={(e) => setFilterSubject(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 cursor-pointer outline-hidden focus:border-indigo-500"
                  >
                    <option value="All">All Subjects (Show All)</option>
                    {availableSubjects.map((sub) => (
                      <option key={sub.name} value={sub.name}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCards.length === 0 ? (
                  <div className="col-span-2 text-center py-16 bg-[#0b0f19] rounded-xl border border-slate-800/85 text-slate-500 text-xs shadow-lg border-dashed flex flex-col items-center justify-center space-y-2">
                    <AlertCircle size={22} className="text-slate-650" />
                    <p className="font-mono">No matching study cards found in deck library.</p>
                    <p className="text-[10px] text-slate-600">Select another filter or pick a channel to draft a card.</p>
                  </div>
                ) : (
                  filteredCards.map(fc => (
                    <div key={fc.id} className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4.5 shadow-md flex flex-col justify-between space-y-3 relative overflow-hidden">
                      <div className="space-y-2.5">
                        <div className="flex justify-between items-start gap-1 pb-2 border-b border-slate-900/65">
                          <span className="bg-slate-950 border border-slate-900 text-indigo-400 text-[8px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full font-mono">
                            {fc.subject}
                          </span>
                          <button
                            onClick={() => onDeleteFlashcard(fc.id)}
                            className="text-slate-500 hover:text-rose-450 cursor-pointer transition-colors p-1 hover:bg-rose-500/10 rounded"
                            title="Delete card"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>

                        <div>
                          <p className="text-[9px] text-slate-500 uppercase tracking-wide font-bold font-mono">Front Prompt</p>
                          <h4 className="text-[11.5px] font-extrabold text-slate-200 line-clamp-2 leading-relaxed">{fc.front}</h4>
                        </div>
                        
                        <div className="bg-slate-950/70 border border-slate-900 p-2.5 rounded-lg">
                          <p className="text-[8.5px] text-indigo-400/90 uppercase tracking-wide font-black font-mono">Answer Key</p>
                          <p className="text-[10px] text-slate-400 line-clamp-3 italic leading-relaxed pt-0.5">
                            "{fc.back}"
                          </p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-900/60 flex justify-between items-center text-[9px] text-slate-500 font-mono">
                        <span className="truncate max-w-[130px] text-slate-400 font-medium">Topic: {fc.topic}</span>
                        <span className="font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-550 text-[8.5px] px-2 py-0.5 rounded">
                          Interval: {fc.intervalDays} {fc.intervalDays === 1 ? 'day' : 'days'}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
