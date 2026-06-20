import React, { useState, useEffect } from 'react';
import { 
  Play, Plus, Award, AlertTriangle, TrendingUp, BarChart, 
  HelpCircle, Trash2, Cpu, FileText, CheckCircle, Brain, XCircle 
} from 'lucide-react';
import { TestReport } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart as RechartsBarChart, Bar, Legend, Cell
} from 'recharts';

interface TestProps {
  reports: TestReport[];
  onAddReport: (report: TestReport) => void;
  onDeleteReport: (id: string) => void;
  targetExam: string;
}

export default function TestView({ reports, onAddReport, onDeleteReport, targetExam }: TestProps) {
  // Report Logger form state
  const [subject, setSubject] = useState('Indian Polity & Governance');
  const [totalQuestions, setTotalQuestions] = useState(100);
  const [correct, setCorrect] = useState(70);
  const [wrong, setWrong] = useState(20);
  const [skipped, setSkipped] = useState(10);
  const [takeaways, setTakeaways] = useState('');

  // Mistake logger distribution
  const [conceptual, setConceptual] = useState(8);
  const [silly, setSilly] = useState(7);
  const [guesswork, setGuesswork] = useState(5);

  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState<string>('');

  const activeReport = reports.find(r => r.id === selectedReportId) || reports[0];

  useEffect(() => {
    if (reports.length > 0 && !selectedReportId) {
      setSelectedReportId(reports[0].id);
    }
  }, [reports, selectedReportId]);

  // Form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (correct + wrong + skipped !== totalQuestions) {
      alert(`⚠️ Sum of Correct (${correct}), Wrong (${wrong}), and Skipped (${skipped}) must equal Total Questions (${totalQuestions})! Currently: ${correct + wrong + skipped}`);
      return;
    }

    const accuracy = totalQuestions > skipped ? Math.round((correct / (totalQuestions - skipped)) * 100) : 0;
    const attemptRatio = Math.round(((totalQuestions - skipped) / totalQuestions) * 100);
    const negativeMarks = Number((wrong * 0.33).toFixed(2));
    const score = Number((correct - negativeMarks).toFixed(2));

    setIsLoadingAi(true);

    const reportPayload: Omit<TestReport, 'id' | 'aiAnalysis'> = {
      date: new Date().toISOString().split('T')[0],
      subject,
      totalQuestions,
      correct,
      wrong,
      skipped,
      mistakes: { conceptual, silly, guesswork },
      takeaways,
      accuracy,
      score,
      negativeMarks,
      attemptRatio
    };

    try {
      const res = await fetch("/api/gemini/analyze-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ report: reportPayload })
      });
      const data = await res.json();
      
      const completeReport: TestReport = {
        ...reportPayload,
        id: `rpt-${Date.now()}`,
        aiAnalysis: data.analysis
      };

      onAddReport(completeReport);
      setSelectedReportId(completeReport.id);
      
      // Reset fields
      setTakeaways('');
      setConceptual(0);
      setSilly(0);
      setGuesswork(0);
    } catch (err) {
      alert("Test recorded successfully. AI suggestions will load when backend is active.");
      // Add report even if AI fails
      const completeReport: TestReport = {
        ...reportPayload,
        id: `rpt-${Date.now()}`
      };
      onAddReport(completeReport);
      setSelectedReportId(completeReport.id);
    } finally {
      setIsLoadingAi(false);
    }
  };

  // Prepare chart datasets
  const chronologicalReports = [...reports].sort((a,b) => a.date.localeCompare(b.date));
  const trendData = chronologicalReports.map(r => ({
    date: r.date,
    accuracy: r.accuracy,
    score: r.score,
    subject: r.subject.substring(0, 15) + '...'
  }));

  const errorColors = ['#f43f5e', '#f59e0b', '#3b82f6'];

  return (
    <div className="space-y-6 animate-fade-in" id="test-analyzer-view">
      {/* Dynamic Report Splitter */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Logger input form */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
          <h2 className="font-bold text-slate-200 text-sm mb-4 font-display tracking-tight">Log New Mock Test Result</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-sans">Subject domain</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500"
              >
                <option value="Indian Polity & Governance" className="bg-slate-900">Polity & Governance</option>
                <option value="History of India & National Movement" className="bg-slate-900">History of India</option>
                <option value="Geography" className="bg-slate-900">Geography</option>
                <option value="Indian Economy" className="bg-slate-900">Indian Economy</option>
                <option value="Quantitative Aptitude" className="bg-slate-900">Quantitative Aptitude</option>
                <option value="General Intelligence & Reasoning" className="bg-slate-900">Reasoning Ability</option>
                <option value="Theoretical Computer Science" className="bg-slate-900">Theoretical CS (GATE)</option>
                <option value="Verbal Ability & Reading Comprehension (VARC)" className="bg-slate-900">VARC (CAT)</option>
              </select>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-400 mb-1">Total Qs</label>
                <input
                  type="number"
                  value={totalQuestions}
                  onChange={(e) => setTotalQuestions(parseInt(e.target.value) || 0)}
                  className="w-full border border-slate-800 rounded-lg p-2 text-xs bg-slate-950 text-slate-100 outline-hidden"
                  min="1"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-emerald-400 mb-1">Correct</label>
                <input
                  type="number"
                  value={correct}
                  onChange={(e) => setCorrect(parseInt(e.target.value) || 0)}
                  className="w-full border border-emerald-500/20 rounded-lg p-2 text-xs bg-emerald-500/5 text-emerald-300 outline-hidden focus:border-emerald-500"
                  min="0"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-rose-400 mb-1">Wrong</label>
                <input
                  type="number"
                  value={wrong}
                  onChange={(e) => setWrong(parseInt(e.target.value) || 0)}
                  className="w-full border border-rose-500/20 rounded-lg p-2 text-xs bg-rose-500/5 text-rose-300 outline-hidden focus:border-rose-500"
                  min="0"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-[10px] font-bold text-slate-400 mb-1">Skipped</label>
                <input
                  type="number"
                  value={skipped}
                  onChange={(e) => setSkipped(parseInt(e.target.value) || 0)}
                  className="w-full border border-slate-800 rounded-lg p-2 text-xs bg-slate-950 text-slate-100 outline-hidden"
                  min="0"
                />
              </div>
            </div>

            {/* Error distribution checkboxes */}
            <div className="border border-slate-800/80 p-3 rounded-lg space-y-3 bg-slate-950/45">
              <h3 className="text-xs font-bold text-slate-300 flex items-center gap-1">
                <AlertTriangle size={13} className="text-rose-500" /> Mistake Audit Analysis
              </h3>
              
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[9px] text-slate-400 font-medium">Conceptual</label>
                  <input
                    type="number"
                    value={conceptual}
                    onChange={(e) => setConceptual(parseInt(e.target.value) || 0)}
                    className="w-full border border-slate-800 rounded-lg p-1.5 text-xs bg-slate-950 text-slate-250 outline-hidden"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-slate-400 font-medium">Silly mistake</label>
                  <input
                    type="number"
                    value={silly}
                    onChange={(e) => setSilly(parseInt(e.target.value) || 0)}
                    className="w-full border border-slate-800 rounded-lg p-1.5 text-xs bg-slate-950 text-slate-250 outline-hidden"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-slate-400 font-medium">Guesswork</label>
                  <input
                    type="number"
                    value={guesswork}
                    onChange={(e) => setGuesswork(parseInt(e.target.value) || 0)}
                    className="w-full border border-slate-800 rounded-lg p-1.5 text-xs bg-slate-950 text-slate-250 outline-hidden"
                    min="0"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Important takeaways / Revision notes</label>
              <textarea
                value={takeaways}
                onChange={(e) => setTakeaways(e.target.value)}
                placeholder="e.g., Struggled with DPSP classification, formula for binomial coefficients confused me..."
                className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 h-20 outline-hidden focus:border-indigo-500 placeholder-slate-700"
              />
            </div>

            <button
              type="submit"
              disabled={isLoadingAi}
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white rounded-xl py-3 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer h-11"
            >
              <Cpu size={14} className={isLoadingAi ? "animate-spin" : ""} />
              {isLoadingAi ? "Running Gemini Insights..." : "Record Test & Analyze"}
            </button>
          </form>
        </div>

        {/* Detailed Insights view */}
        <div className="lg:col-span-2 space-y-6">
          {reports.length === 0 ? (
            <div className="text-center py-20 bg-[#0b0f19] rounded-xl border border-slate-800/80 text-slate-500 text-xs shadow-lg space-y-3.5 border-dashed">
              <FileText size={40} className="mx-auto text-slate-700 animate-pulse" />
              <p className="font-medium">No tests logged yet. Track your first UPSC/SSC/GATE test metrics above!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Select logged reports dropdown */}
              <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 shadow-lg flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FileText className="text-indigo-400 shrink-0" size={18} />
                  <span className="text-xs font-bold text-slate-350">Select Test Instance:</span>
                  <select
                    value={selectedReportId}
                    onChange={(e) => setSelectedReportId(e.target.value)}
                    className="border border-slate-800 rounded-lg p-1.5 text-xs bg-slate-950 font-semibold text-slate-200 outline-hidden"
                  >
                    {reports.map((r, idx) => (
                      <option key={r.id} value={r.id} className="bg-slate-900">{r.subject} ({r.date})</option>
                    ))}
                  </select>
                </div>
                {activeReport && (
                  <button
                    onClick={() => {
                      onDeleteReport(activeReport.id);
                      setSelectedReportId('');
                    }}
                    className="text-slate-500 hover:text-rose-400 font-semibold text-xs flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                )}
              </div>

              {/* Active metrics summary */}
              {activeReport && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in">
                  {/* Score */}
                  <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 text-center shadow-md">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Net Score</p>
                    <p className="text-3xl font-black text-indigo-400 mt-1">{activeReport.score}</p>
                    <p className="text-[9px] text-slate-500 mt-1 font-mono">Penalty: -{activeReport.negativeMarks}</p>
                  </div>

                  {/* Accuracy */}
                  <div className="bg-[#0b0f19] border border-slate-800/85 rounded-xl p-4 text-center shadow-md">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Accuracy</p>
                    <p className={`text-3xl font-black mt-1 ${
                      activeReport.accuracy >= 80 ? "text-emerald-400" : activeReport.accuracy >= 60 ? "text-amber-400" : "text-rose-400"
                    }`}>
                      {activeReport.accuracy}%
                    </p>
                    <p className="text-[9px] text-slate-505 mt-1 font-mono">{activeReport.correct} correct / {activeReport.totalQuestions - activeReport.skipped} att.</p>
                  </div>

                  {/* Attempt Ratio */}
                  <div className="bg-[#0b0f19] border border-slate-800/85 rounded-xl p-4 text-center shadow-md">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Attempt Ratio</p>
                    <p className="text-3xl font-black text-slate-250 mt-1">{activeReport.attemptRatio}%</p>
                    <p className="text-[9px] text-slate-505 mt-1 font-mono">{activeReport.totalQuestions - activeReport.skipped} of {activeReport.totalQuestions} items</p>
                  </div>

                  {/* Negative Impact */}
                  <div className="bg-[#0b0f19] border border-slate-800/85 rounded-xl p-4 text-center shadow-md">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Negatives Penalty</p>
                    <p className="text-3xl font-black text-rose-400 mt-1">-{activeReport.negativeMarks}</p>
                    <p className="text-[9px] text-slate-505 mt-1 font-mono">{activeReport.wrong} wrong answers</p>
                  </div>
                </div>
              )}

              {/* Mistake classification and AI Insights */}
              {activeReport && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Mistake distribution bar chart */}
                  <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4 font-mono">Error distribution analysis</h3>
                    
                    <div className="space-y-4 font-mono text-xs">
                      <div>
                        <div className="flex justify-between text-slate-350 mb-1.5 text-[11px]">
                          <span>Conceptual Mistakes</span>
                          <span className="font-bold text-rose-400">{activeReport.mistakes.conceptual}</span>
                        </div>
                        <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-900">
                          <div className="bg-rose-500 h-full rounded-full" style={{ width: `${(activeReport.mistakes.conceptual / (activeReport.wrong || 1)) * 100}%` }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-slate-350 mb-1.5 text-[11px]">
                          <span>Silly / Oversights</span>
                          <span className="font-bold text-amber-400">{activeReport.mistakes.silly}</span>
                        </div>
                        <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-900">
                          <div className="bg-amber-500 h-full rounded-full" style={{ width: `${(activeReport.mistakes.silly / (activeReport.wrong || 1)) * 100}%` }} />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-slate-350 mb-1.5 text-[11px]">
                          <span>Unsafe Guessworks</span>
                          <span className="font-bold text-indigo-400">{activeReport.mistakes.guesswork}</span>
                        </div>
                        <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-900">
                          <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${(activeReport.mistakes.guesswork / (activeReport.wrong || 1)) * 100}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Tutor feedback assessment */}
                  <div className="bg-linear-to-br from-indigo-950/80 to-[#070b13] border border-indigo-500/25 rounded-xl p-5 text-white shadow-lg">
                    <h3 className="text-xs font-black text-indigo-300 uppercase tracking-widest flex items-center gap-1.5 mb-3 font-mono">
                      <Cpu size={14} className="text-indigo-400" /> Google Gemini Insights Assessment
                    </h3>

                    {activeReport.aiAnalysis ? (
                      <div className="space-y-3.5 text-xs leading-relaxed">
                        <div>
                          <strong className="text-indigo-200 font-bold">Strengths:</strong>
                          <p className="text-indigo-100 hover:text-white transition-colors mt-0.5 opacity-90">{activeReport.aiAnalysis.strengths}</p>
                        </div>
                        <div>
                          <strong className="text-amber-300 font-bold">Weaknesses:</strong>
                          <p className="text-indigo-100 hover:text-white transition-colors mt-0.5 opacity-90">{activeReport.aiAnalysis.weaknesses}</p>
                        </div>
                        <div>
                          <strong className="text-indigo-300 font-bold">Suggestions:</strong>
                          <p className="text-indigo-100 hover:text-white transition-colors mt-0.5 opacity-90">{activeReport.aiAnalysis.suggestions}</p>
                        </div>
                        <div>
                          <strong className="text-purple-300 font-bold block mb-1">Topics for Revision:</strong>
                          <div className="flex flex-wrap gap-1.5">
                            {activeReport.aiAnalysis.recommendedTopics.map((top, idx) => (
                              <span key={idx} className="bg-indigo-950 border border-indigo-550 text-indigo-300 px-2 py-0.5 rounded text-[10px] font-mono font-medium">
                                {top}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="py-8 text-center text-indigo-200/60 text-xs">
                        No custom feedback generated for this test. Re-submit metadata with the AI engine active to run analyses.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Progress trend charts */}
              {reports.length > 1 && (
                <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4 font-mono">Mock Test trends performance</h3>
                  <div className="h-60">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#64748b' }} stroke="#1e293b" />
                        <YAxis tick={{ fontSize: 10, fill: '#64748b' }} stroke="#1e293b" />
                        <Tooltip contentStyle={{ backgroundColor: '#090d16', borderColor: '#1e293b', labelStyle: { color: '#f3f4f6' } }} />
                        <Legend wrapperStyle={{ fontSize: 10, color: '#94a3b8' }} />
                        <Line type="monotone" dataKey="score" stroke="#6366f1" name="Net Score" strokeWidth={2.5} activeDot={{ r: 8 }} />
                        <Line type="monotone" dataKey="accuracy" stroke="#10b981" name="Accuracy %" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
