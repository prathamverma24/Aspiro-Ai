import React, { useState } from 'react';
import { 
  Plus, Play, Layers, RotateCw, Check, X, Award, 
  Trash2, AlertCircle, BookOpen, Clock, Calendar
} from 'lucide-react';
import { Flashcard } from '../types';

interface FlashcardProps {
  flashcards: Flashcard[];
  onAddFlashcard: (fc: Omit<Flashcard, 'id'>) => void;
  onUpdateFlashcard: (fc: Flashcard) => void;
  onDeleteFlashcard: (id: string) => void;
}

export default function FlashcardsView({ 
  flashcards, 
  onAddFlashcard, 
  onUpdateFlashcard, 
  onDeleteFlashcard 
}: FlashcardProps) {
  // New flashcard form state
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [subject, setSubject] = useState('Indian Polity & Governance');
  const [topic, setTopic] = useState('');

  // Review session state
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Filter study cards needing review today
  const todayStr = new Date().toISOString().split('T')[0];
  const cardsToReview = flashcards.filter(fc => {
    return !fc.nextReviewDate || fc.nextReviewDate <= todayStr;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim() || !topic.trim()) return;

    onAddFlashcard({
      front: front.trim(),
      back: back.trim(),
      subject,
      topic: topic.trim(),
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: todayStr
    });

    setFront('');
    setBack('');
    setTopic('');
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // Implement standard SM-2 Spaced Repetition Scheduling algorithm
  const handleRateRecall = (quality: number) => {
    const activeCard = cardsToReview[reviewIndex];
    let { intervalDays, easeFactor, repetitions } = activeCard;

    // Quality ranges from 0 to 5.
    // 0: Complete blackout, 5: Perfect recall.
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

    // Ease Factor calculation adjustments
    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;

    // Compute next review date
    const nextDateObj = new Date();
    nextDateObj.setDate(nextDateObj.getDate() + intervalDays);
    const nextReviewDateStr = nextDateObj.toISOString().split('T')[0];

    // Push state update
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" id="spaced-repetition-studio">
      
      {/* Create custom Flashcard Form */}
      <div className="space-y-6">
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
          <h2 className="font-bold text-slate-200 text-sm mb-4 font-display tracking-tight">Create Study Flashcard</h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Subject domain</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500 cursor-pointer"
              >
                <option value="Indian Polity & Governance" className="bg-slate-900">Polity & Governance</option>
                <option value="History of India & National Movement" className="bg-slate-900">History of India</option>
                <option value="Geography" className="bg-slate-900">Geography</option>
                <option value="Indian Economy" className="bg-slate-900">Indian Economy</option>
                <option value="Quantitative Aptitude" className="bg-slate-900">Quant & Calculation</option>
                <option value="General Intelligence & Reasoning" className="bg-slate-900">Reasoning Sense</option>
                <option value="Theoretical Computer Science" className="bg-slate-900">Theoretical CS (GATE)</option>
                <option value="Verbal Ability & Reading Comprehension (VARC)" className="bg-slate-900">VARC (CAT)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Specific topic/chapter</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Fundamental Rights part 3"
                className="border border-slate-800 rounded-lg p-2.5 w-full text-xs bg-slate-950 text-slate-100 placeholder-slate-700 outline-hidden focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Card Front (Concept/Question/Formula)</label>
              <textarea
                value={front}
                onChange={(e) => setFront(e.target.value)}
                placeholder="e.g., What is Article 21 of Indian Constitution?"
                className="border border-slate-800 rounded-lg p-2.5 w-full text-xs h-16 bg-slate-950 text-slate-200 placeholder-slate-700 outline-hidden focus:border-indigo-500 font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Card Back (Definition/Explanation/Solution)</label>
              <textarea
                value={back}
                onChange={(e) => setBack(e.target.value)}
                placeholder="e.g., Protection of Life and Personal Liberty: No person shall be deprived of his life..."
                className="border border-slate-800 rounded-lg p-2.5 w-full text-xs h-16 bg-slate-950 text-slate-200 placeholder-slate-700 outline-hidden focus:border-indigo-500 font-medium"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl py-3 text-xs font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer h-11"
            >
              <Plus size={14} /> Add Card to Deck
            </button>
          </form>
        </div>

        {/* Spaced repetition tutorial indicator */}
        <div className="bg-slate-955/35 border border-slate-800 rounded-xl p-5 text-slate-400 space-y-3 shadow-md">
          <h4 className="font-bold text-xs text-slate-200 flex items-center gap-1.5 font-mono">
            <AlertCircle size={13} className="text-indigo-400 font-bold" /> What is SM-2 Spaced Repetition?
          </h4>
          <p className="text-[11px] leading-relaxed text-slate-400">
            The <strong className="text-slate-300">SuperMemo-2 (SM-2) scheduler</strong> scientifically times card revisions. High recall scores push the card's next recall schedule further out, while lower ratings trigger a re-review tomorrow.
          </p>
        </div>
      </div>

      {/* Review viewport cards */}
      <div className="lg:col-span-2 space-y-4">
        
        {/* Toggle study review status header */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 shadow-lg flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Layers className="text-indigo-400 shrink-0" size={18} />
            <div>
              <h3 className="font-bold text-slate-200 text-xs">Total Deck Count: {flashcards.length} Card(s)</h3>
              <p className="text-[10px] text-emerald-400 font-semibold font-mono">{cardsToReview.length} schedule card(s) ready to review today</p>
            </div>
          </div>
          
          {cardsToReview.length > 0 && !isReviewMode && (
            <button
              onClick={() => {
                setIsReviewMode(true);
                setReviewIndex(0);
                setIsFlipped(false);
              }}
              className="bg-indigo-600 hover:bg-indigo-505 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer"
            >
              Start Review Session
            </button>
          )}

          {isReviewMode && (
            <button
              onClick={() => setIsReviewMode(false)}
              className="bg-slate-900 hover:bg-slate-800 text-slate-300 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border border-slate-800"
            >
              Close Studio
            </button>
          )}
        </div>

        {/* Review active card screen */}
        {isReviewMode ? (
          reviewIndex >= cardsToReview.length ? (
            <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-12 text-center shadow-lg space-y-4">
              <Award className="mx-auto text-amber-400 animate-bounce" size={48} />
              <h3 className="font-extrabold text-slate-100 text-base font-display">Spaced Repetition Completed!</h3>
              <p className="text-xs text-slate-400">You updated the next recall schedules for all active target cards today. Brilliant!</p>
              <button
                onClick={() => setIsReviewMode(false)}
                className="bg-indigo-600 hover:bg-indigo-505 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                Return to deck library
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Interactive Flashcard widget */}
              <div 
                onClick={handleFlip}
                className="bg-slate-950 border border-slate-800 hover:border-indigo-500 rounded-2xl p-8 min-h-[220px] flex flex-col justify-between items-center text-center shadow-lg cursor-pointer select-none transition-all"
              >
                <div className="w-full flex justify-between items-center text-[10px] text-slate-500 pb-3 border-b border-slate-900">
                  <span className="font-bold uppercase text-[9px] bg-indigo-500/15 border border-indigo-550 text-indigo-300 px-2 py-0.5 rounded font-mono">
                    {activeCard.subject}
                  </span>
                  <span className="font-mono">Topic: {activeCard.topic}</span>
                </div>

                <div className="py-6 px-4">
                  {!isFlipped ? (
                    <p className="text-base font-extrabold text-slate-100 leading-relaxed">{activeCard.front}</p>
                  ) : (
                    <p className="text-base font-semibold text-indigo-300 leading-relaxed whitespace-pre-wrap">{activeCard.back}</p>
                  )}
                </div>

                <p className="text-[10px] text-slate-505 italic font-mono">Click card face to flip and review solution</p>
              </div>

              {/* Recall rating button grids */}
              {isFlipped && (
                <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 shadow-xl space-y-3 animate-fade-in">
                  <p className="text-xs font-bold text-slate-200 text-center select-none font-mono">How accurately did you recall the card?</p>
                  
                  <div className="grid grid-cols-6 gap-2">
                    {[
                      { val: 0, label: "Forgot", color: "bg-rose-955/40 hover:bg-rose-900/40 border border-rose-800 text-rose-300" },
                      { val: 1, label: "Wrong", color: "bg-red-955/40 hover:bg-red-900/40 border border-red-800 text-red-300" },
                      { val: 2, label: "Tough", color: "bg-amber-955/45 hover:bg-amber-900/40 border-amber-800 text-amber-300" },
                      { val: 3, label: "High Effort", color: "bg-yellow-955/40 hover:bg-yellow-905/30 border border-yellow-850 text-yellow-300" },
                      { val: 4, label: "Good", color: "bg-emerald-955/40 hover:bg-emerald-900/40 border border-emerald-800 text-emerald-300" },
                      { val: 5, label: "Instant", color: "bg-emerald-600 hover:bg-emerald-500 border-transparent text-white" }
                    ].map(rat => (
                      <button
                        key={rat.val}
                        onClick={() => handleRateRecall(rat.val)}
                        className={`p-2.5 rounded-lg border text-[9px] font-bold tracking-tight text-center flex flex-col justify-between items-center transition-all cursor-pointer ${rat.color}`}
                      >
                        <span className="font-mono text-xs">{rat.val}</span>
                        <span className="truncate max-w-full font-sans">{rat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        ) : (
          /* Card Library visual index */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {flashcards.length === 0 ? (
              <div className="col-span-2 text-center py-16 bg-[#0b0f19] rounded-xl border border-slate-800/80 text-slate-500 text-xs shadow-lg border-dashed">
                No cards created yet. Create custom topics above to start study decks.
              </div>
            ) : (
              flashcards.map(fc => (
                <div key={fc.id} className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 shadow-md flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="bg-slate-950 border border-slate-905 text-slate-400 text-[8px] uppercase font-black px-1.5 py-0.5 rounded font-mono">
                        {fc.subject}
                      </span>
                      <button
                        onClick={() => onDeleteFlashcard(fc.id)}
                        className="text-slate-505 hover:text-rose-455 cursor-pointer transition-colors"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>

                    <h4 className="text-xs font-bold text-slate-100 line-clamp-2">{fc.front}</h4>
                    <p className="text-[10px] text-slate-400 line-clamp-3 bg-slate-950 border border-slate-900 p-2 rounded italic font-mono leading-relaxed">
                      "{fc.back}"
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-900/60 flex justify-between items-center text-[9px] text-slate-500 font-mono">
                    <span className="truncate max-w-[130px]">Topic: {fc.topic}</span>
                    <span className="font-bold text-indigo-300 bg-indigo-500/15 border border-indigo-550 px-1.5 py-0.5 rounded">
                      Next: {fc.nextReviewDate}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
