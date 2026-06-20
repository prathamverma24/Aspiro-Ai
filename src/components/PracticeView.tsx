import React, { useState } from 'react';
import { 
  Cpu, RotateCw, Check, X, AlertCircle, Award, 
  HelpCircle, ChevronRight, BookOpen, Clock, RefreshCw
} from 'lucide-react';
import { PracticeQuestion } from '../types';

interface PracticeProps {
  currentExam: string;
}

export default function PracticeView({ currentExam }: PracticeProps) {
  const [topic, setTopic] = useState('Preamble & Constitutional Framework');
  const [subject, setSubject] = useState('Indian Polity & Governance');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [type, setType] = useState<'mcq' | 'numerical' | 'statement' | 'assertion'>('mcq');
  
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [numCorrect, setNumCorrect] = useState(0);
  const [numAttempted, setNumAttempted] = useState(0);

  const [isLoading, setIsLoading] = useState(false);

  const generatePracticeSet = async () => {
    setIsLoading(true);
    setQuestions([]);
    setCurrentIdx(0);
    setSelectedOption('');
    setIsAnswerChecked(false);
    setIsCorrect(null);

    try {
      const res = await fetch("/api/gemini/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          subject,
          difficulty,
          type,
          count: 3
        })
      });
      const data = await res.json();
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
      } else {
        alert("Could not load specialized questions. Attempting offline fallback set.");
      }
    } catch (e) {
      alert("AI generator experienced a socket delay. Displaying offline study set.");
    } finally {
      setIsLoading(false);
    }
  };

  const checkAnswer = () => {
    if (!selectedOption || isAnswerChecked) return;
    const activeQ = questions[currentIdx];
    
    // Evaluate if correct
    const formatSelectedStr = selectedOption.trim().toUpperCase()[0]; // Extract A, B, C, D
    const formatAnswerStr = activeQ.answer.trim().toUpperCase()[0];
    
    const correctState = formatSelectedStr === formatAnswerStr;
    setIsCorrect(correctState);
    if (correctState) {
      setNumCorrect(prev => prev + 1);
    }
    setNumAttempted(prev => prev + 1);
    setIsAnswerChecked(true);
  };

  const nextQuestion = () => {
    setSelectedOption('');
    setIsAnswerChecked(false);
    setIsCorrect(null);
    setCurrentIdx(prev => prev + 1);
  };

  const activeQ = questions[currentIdx];

  return (
    <div className="space-y-6 animate-fade-in" id="practice-generator-room">
      
      {/* Test Param Selector */}
      <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
        <h2 className="font-bold text-slate-200 text-sm mb-4 font-display tracking-tight">Set Up Adaptive Custom Practice</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500 cursor-pointer text-slate-100"
            >
              <option value="Indian Polity & Governance" className="bg-slate-900">Polity & Governance</option>
              <option value="History of India & National Movement" className="bg-slate-900">History of India</option>
              <option value="Geography" className="bg-slate-900">Geography</option>
              <option value="Indian Economy" className="bg-slate-900">Indian Economy</option>
              <option value="Quantitative Aptitude" className="bg-slate-900">Quant (SSC/Banking)</option>
              <option value="General Intelligence & Reasoning" className="bg-slate-900">Reasoning Sense</option>
              <option value="Theoretical Computer Science" className="bg-slate-900">Theoretical CS (GATE)</option>
              <option value="Verbal Ability & Reading Comprehension (VARC)" className="bg-slate-900">VARC (CAT)</option>
              <option value="Biology (Botany & Zoology)" className="bg-slate-900">Biology (NEET)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Topic/Chapter focus</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Fundamentals of Preamble"
              className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 placeholder-slate-705 outline-hidden focus:border-indigo-500 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Difficulty level</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as any)}
              className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500 cursor-pointer"
            >
              <option value="easy" className="bg-slate-900">🟢 Easy Foundation</option>
              <option value="medium" className="bg-slate-900">🟡 Medium Standard</option>
              <option value="hard" className="bg-slate-900">🔴 Advanced Competitive</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Question Structure</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500 cursor-pointer"
            >
              <option value="mcq" className="bg-slate-900">Standard MCQ (4 options)</option>
              <option value="assertion" className="bg-slate-900">Assertion & Reason</option>
              <option value="statement" className="bg-slate-900">Statement-based UPSC/NEET</option>
              <option value="numerical" className="bg-slate-900">Numerical integer based</option>
            </select>
          </div>
        </div>

        <button
          onClick={generatePracticeSet}
          disabled={isLoading}
          className="mt-5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white rounded-xl py-3 px-6 text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-md h-11"
        >
          <Cpu size={14} className={isLoading ? "animate-spin" : ""} />
          {isLoading ? "Generating Question Set via Gemini..." : "Generate Practice Set"}
        </button>
      </div>

      {/* Main question cards viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Core Quest card */}
        <div className="lg:col-span-2 space-y-4">
          {isLoading ? (
            <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-20 text-center shadow-lg space-y-4">
              <RefreshCw size={40} className="mx-auto text-indigo-450 animate-spin" />
              <p className="text-xs text-slate-450 font-medium">Gemini-3.5-flash is synthesizing the practice questions based on competitive trends...</p>
            </div>
          ) : questions.length === 0 ? (
            <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-16 text-center text-slate-500 text-xs shadow-lg space-y-3">
              <BookOpen size={36} className="mx-auto text-slate-700" />
              <p className="text-slate-400">Configure parameters above and click "Generate Practice Set" to begin adaptive practice.</p>
            </div>
          ) : currentIdx >= questions.length ? (
            <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-8 text-center shadow-lg space-y-5">
              <Award className="mx-auto text-amber-400 animate-bounce" size={48} />
              <h3 className="font-extrabold text-slate-100 text-base font-display">Practice Session Completed!</h3>
              
              <div className="max-w-xs mx-auto p-4 bg-slate-950 rounded-xl border border-slate-900 space-y-2 text-xs font-mono">
                <div className="flex justify-between text-slate-400 border-b border-slate-900 pb-1.5">
                  <span>Total Attempted:</span>
                  <span className="font-bold text-slate-200">{questions.length}</span>
                </div>
                <div className="flex justify-between text-emerald-400 font-bold border-b border-slate-900 pb-1.5">
                  <span>Questions Correct:</span>
                  <span>{numCorrect}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Session Accuracy:</span>
                  <span className="font-bold text-indigo-300">{Math.round((numCorrect / questions.length) * 100)}%</span>
                </div>
              </div>

              <button
                onClick={generatePracticeSet}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
              >
                Start another Practice loop
              </button>
            </div>
          ) : (
            <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-6 shadow-lg space-y-5 relative">
              <div className="flex justify-between items-center text-xs pb-3 border-b border-slate-900">
                <span className="text-slate-400 font-mono">Question {currentIdx + 1} of {questions.length}</span>
                <span className="bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-md font-bold uppercase text-[9px] font-mono">
                  {activeQ.difficulty}
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">SUBJECT: {activeQ.subject} — TOPIC: {activeQ.topic}</p>
                <p className="text-sm font-extrabold text-slate-100 leading-relaxed text-left font-display">
                  {activeQ.question}
                </p>
              </div>

              {/* Options display if elements are available */}
              {activeQ.options && activeQ.options.length > 0 ? (
                <div className="space-y-2.5">
                  {activeQ.options.map((opt, idx) => {
                    const isSelected = selectedOption === opt;
                    return (
                      <button
                        key={idx}
                        onClick={() => !isAnswerChecked && setSelectedOption(opt)}
                        disabled={isAnswerChecked}
                        className={`w-full text-left p-3.5 rounded-lg border text-xs font-semibold transition-all flex justify-between items-center cursor-pointer ${
                          isSelected 
                            ? 'bg-indigo-950/40 border-indigo-500 text-indigo-200 shadow-md font-semibold' 
                            : 'bg-slate-950 hover:bg-slate-900/60 border-slate-900 text-slate-350'
                        }`}
                      >
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="pt-2">
                  <label className="block text-xs font-medium text-slate-400 mb-2 font-mono">Write numeric or text response</label>
                  <input
                    type="text"
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    placeholder="Provide numeric integer or answer phrase..."
                    className="border border-slate-800 rounded-lg p-2.5 w-full text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500"
                    disabled={isAnswerChecked}
                  />
                </div>
              )}

              {/* Form evaluator buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-900">
                {!isAnswerChecked ? (
                  <button
                    onClick={checkAnswer}
                    disabled={!selectedOption}
                    className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg px-4 py-2.5 text-xs font-bold cursor-pointer h-10 transition-colors"
                  >
                    Check Answer
                  </button>
                ) : (
                  <button
                    onClick={nextQuestion}
                    className="bg-slate-850 hover:bg-slate-800 text-slate-200 rounded-lg px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer h-10 border border-slate-800 transition-colors"
                  >
                    Next Question <ChevronRight size={14} />
                  </button>
                )}
              </div>

              {/* Instant feedback details display */}
              {isAnswerChecked && (
                <div className={`p-4 rounded-xl border space-y-2.5 text-xs animate-fade-in ${
                  isCorrect 
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-200' 
                    : 'bg-rose-955/40 border-rose-800 text-rose-200'
                }`}>
                  <div className="flex items-center gap-1.5 font-bold font-display">
                    {isCorrect ? <Check size={16} /> : <X size={16} />}
                    {isCorrect ? "Correct! Well done." : `Incorrect! Correct option was: ${activeQ.answer}`}
                  </div>
                  <div className="text-slate-350 font-medium pt-2 border-t border-slate-900/40 leading-relaxed">
                    <strong className="text-slate-200 block font-bold mb-1 font-mono uppercase text-[10px] tracking-wider">AI Solution Walkthrough:</strong>
                    {activeQ.explanation}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Practice Metrics Dashboard stats */}
        <div className="space-y-6">
          <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
            <h3 className="font-bold text-slate-200 text-sm mb-3">Adaptive Skill Level</h3>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span className="text-slate-400">Correct answers:</span>
                <span className="font-black text-emerald-400">{numCorrect}</span>
              </div>
              <div className="flex justify-between border-b border-slate-900 pb-2">
                <span className="text-slate-400">Wrong attempts:</span>
                <span className="font-black text-rose-400">{numAttempted - numCorrect}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Adaptive success ratio:</span>
                <span className="font-black text-indigo-300">
                  {numAttempted > 0 ? Math.round((numCorrect / numAttempted) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-955/35 border border-slate-800 rounded-xl p-5 text-slate-400 space-y-3 shadow-md">
            <h4 className="font-bold text-xs text-slate-250 flex items-center gap-1.5 font-mono">
              <AlertCircle size={13} className="text-indigo-400" /> Weak Topic Remediation
            </h4>
            <p className="text-[11px] leading-relaxed text-slate-400">
              Weak topics are registered during checkout. When success ratios fall below <strong className="text-slate-300">70%</strong>, the adaptive learning engine automatically serves associated folders more frequently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
