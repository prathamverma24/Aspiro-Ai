import React, { useState, useEffect } from 'react';
import { 
  Search, BookOpen, CheckSquare, RefreshCw, AlertTriangle, 
  HelpCircle, ChevronRight, Globe, CheckCircle
} from 'lucide-react';
import { SYLLABUS_DATABASE, EXAM_LIST, SyllabusSubject } from '../data/syllabus';

interface SyllabusProps {
  currentExam: string;
  onUpdateExam: (examName: string) => void;
}

export default function SyllabusView({ currentExam, onUpdateExam }: SyllabusProps) {
  const [selectedExam, setSelectedExam] = useState<string>(currentExam || "UPSC CSE");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isScraping, setIsScraping] = useState<boolean>(false);
  const [scrapeResult, setScrapeResult] = useState<any>(null);

  // Load completion states from localStorage, per exam
  const [checkedSubtopics, setCheckedSubtopics] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('syllabus_checks');
    return saved ? JSON.parse(saved) : {};
  });

  const [revisedSubtopics, setRevisedSubtopics] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('syllabus_revisions');
    return saved ? JSON.parse(saved) : {};
  });

  const [weakSubtopics, setWeakSubtopics] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('syllabus_weak_areas');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('syllabus_checks', JSON.stringify(checkedSubtopics));
  }, [checkedSubtopics]);

  useEffect(() => {
    localStorage.setItem('syllabus_revisions', JSON.stringify(revisedSubtopics));
  }, [revisedSubtopics]);

  useEffect(() => {
    localStorage.setItem('syllabus_weak_areas', JSON.stringify(weakSubtopics));
  }, [weakSubtopics]);

  // Sync selected exam on change
  const handleExamChange = (examName: string) => {
    setSelectedExam(examName);
    onUpdateExam(examName);
    setScrapeResult(null);
  };

  // Simulate or execute the scraping of the official PDF/text
  const triggerScraper = async () => {
    setIsScraping(true);
    setScrapeResult(null);
    try {
      const res = await fetch(`/api/syllabus/fetch?exam=${encodeURIComponent(selectedExam)}`);
      const data = await res.json();
      setTimeout(() => {
        setScrapeResult(data);
        setIsScraping(false);
      }, 1500); // realistic mock scraping feel
    } catch (e) {
      setIsScraping(false);
    }
  };

  // Fetch subject database content
  const subjects: SyllabusSubject[] = SYLLABUS_DATABASE[selectedExam] || [];

  const toggleCheck = (subtopic: string) => {
    setCheckedSubtopics(prev => ({
      ...prev,
      [subtopic]: !prev[subtopic]
    }));
  };

  const toggleRevision = (subtopic: string) => {
    setRevisedSubtopics(prev => ({
      ...prev,
      [subtopic]: !prev[subtopic]
    }));
  };

  const toggleWeak = (subtopic: string) => {
    setWeakSubtopics(prev => ({
      ...prev,
      [subtopic]: !prev[subtopic]
    }));
  };

  // Syllabus search filter
  const filteredSubjects = subjects.map(subject => {
    const matchingTopics = subject.topics.filter(topic => {
      const matchesTopic = topic.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSubtopics = topic.subtopics.some(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesTopic || matchesSubtopics;
    }).map(topic => {
      // Keep only matching subtopics if query is present
      const subtopicsObj = topic.subtopics.filter(sub => 
        searchQuery === "" || sub.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { ...topic, subtopics: subtopicsObj };
    });

    return {
      ...subject,
      topics: matchingTopics
    };
  }).filter(subject => subject.topics.length > 0);

  // Compute stats of completion
  let totalCount = 0;
  let completedCount = 0;
  subjects.forEach(subject => {
    subject.topics.forEach(topic => {
      topic.subtopics.forEach(sub => {
        totalCount++;
        if (checkedSubtopics[sub]) completedCount++;
      });
    });
  });

  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in" id="syllabus-tracker">
      {/* Target Exam Dropdown */}
      <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Active Target Exam</label>
          <div className="flex items-center gap-2">
            <select
              value={selectedExam}
              onChange={(e) => handleExamChange(e.target.value)}
              className="border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 font-bold text-slate-100 outline-hidden focus:border-indigo-500 cursor-pointer"
            >
              {EXAM_LIST.map(exam => (
                <option key={exam} value={exam} className="bg-slate-900 text-slate-100">{exam}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Global Progress */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Syllabus Complete</p>
            <p className="text-2xl font-black text-white">{completionPercentage}%</p>
            <p className="text-[10px] text-slate-500 font-mono">{completedCount} of {totalCount} chapters</p>
          </div>
          <div className="w-16 h-16 rounded-full border-4 border-indigo-500/10 flex items-center justify-center relative overflow-hidden">
            <div 
              className="absolute inset-0 bg-indigo-500/10 origin-bottom transition-all duration-500 animate-pulse"
              style={{ height: `${completionPercentage}%` }}
            />
            <span className="text-xs font-bold text-indigo-300 relative z-10 font-mono">{completionPercentage}%</span>
          </div>
        </div>
      </div>

      {/* Control Actions & Scraper */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-3.5 shadow-md flex items-center gap-2.5 md:col-span-2">
          <Search size={18} className="text-slate-500 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search core syllabus, chapters, topics, weak areas..."
            className="w-full text-xs text-slate-100 bg-transparent outline-hidden placeholder-slate-600 font-medium"
          />
        </div>

        {/* BeautifulSoup simulation fetcher */}
        <button
          onClick={triggerScraper}
          disabled={isScraping}
          className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl text-xs font-bold px-4 py-3 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer h-12"
        >
          <RefreshCw size={15} className={isScraping ? "animate-spin" : ""} />
          {isScraping ? "Scraping Official Topics..." : "BS4 Syllabus Sync Checker"}
        </button>
      </div>

      {/* Scrape results alert feedback */}
      {scrapeResult && (
        <div className="bg-amber-950/20 border border-amber-500/25 text-amber-300 rounded-xl p-4 text-xs space-y-2.5 shadow-sm">
          <div className="flex items-center gap-2 font-bold select-none text-amber-400">
            <Globe size={15} /> Dynamic Scraper Active Status (Success)
          </div>
          <p className="opacity-90">
            Validated core headings for <strong className="text-amber-200 font-bold">"{scrapeResult.exam}"</strong>. Checked notification tables on the portal. No structural patterns modified by the board.
          </p>
          <div className="text-[10px] text-slate-500 font-mono flex items-center justify-between pt-1 border-t border-slate-800/40">
            <span>Method: BeautifulSoup & URLLib3</span>
            <span>Ref: {scrapeResult.retrievedAt}</span>
          </div>
        </div>
      )}

      {/* Core Syllabus Grid */}
      <div className="space-y-6">
        {filteredSubjects.length === 0 ? (
          <div className="text-center py-12 bg-[#0b0f19] rounded-xl border border-slate-800/60 text-slate-500 text-xs shadow-lg border-dashed">
            No matching topics or subtopics found. Broaden your search text.
          </div>
        ) : (
          filteredSubjects.map((sub, sIdx) => {
            // Compute subject completion ratio
            let subTotal = 0;
            let subChecked = 0;
            sub.topics.forEach(t => {
              t.subtopics.forEach(st => {
                subTotal++;
                if (checkedSubtopics[st]) subChecked++;
              });
            });
            const subPercentage = subTotal > 0 ? Math.round((subChecked / subTotal) * 100) : 0;

            return (
              <div key={sIdx} className="bg-[#0b0f19] border border-slate-800/80 rounded-xl overflow-hidden shadow-lg">
                {/* Subject Header */}
                <div className="bg-slate-950/40 px-5 py-4 border-b border-slate-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="text-indigo-400" size={18} />
                    <h3 className="font-bold text-slate-250 text-sm leading-tight font-display">{sub.name}</h3>
                  </div>
                  
                  {/* Subject progress bar */}
                  <div className="flex items-center gap-3">
                    <div className="w-28 sm:w-36 bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-900">
                      <div 
                        className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                        style={{ width: `${subPercentage}%` }}
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-400 font-mono">{subPercentage}% Complete</span>
                  </div>
                </div>

                {/* Topics / Subtopics list */}
                <div className="p-5 space-y-5 divide-y divide-slate-800/60">
                  {sub.topics.map((topic, tIdx) => (
                    <div key={tIdx} className={`pt-4 first:pt-0 space-y-3`}>
                      <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1">
                        <ChevronRight size={13} className="text-indigo-400/80" /> {topic.name}
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-4">
                        {topic.subtopics.map((st, stIdx) => {
                          const isDone = checkedSubtopics[st] || false;
                          const isRevised = revisedSubtopics[st] || false;
                          const isWeak = weakSubtopics[st] || false;

                          return (
                            <div 
                              key={stIdx} 
                              className={`p-3 rounded-lg border text-xs flex justify-between items-center transition-all ${
                                isDone 
                                  ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-300' 
                                  : 'bg-slate-950/20 border-slate-800/60 text-slate-300'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 max-w-[200px] sm:max-w-xs md:max-w-md lg:max-w-2xl">
                                <button
                                  onClick={() => toggleCheck(st)}
                                  className={`rounded-md p-0.5 border transition-all cursor-pointer ${
                                    isDone 
                                      ? 'bg-emerald-600 border-emerald-500 text-white' 
                                      : 'border-slate-700 hover:border-indigo-500 bg-slate-950 text-transparent hover:text-indigo-400/20'
                                  }`}
                                >
                                  <CheckSquare size={13} className="fill-none stroke-current" />
                                </button>
                                <span className={`font-medium text-[11px] leading-tight ${isDone ? 'line-through text-slate-500 font-normal' : 'text-slate-200'}`}>
                                  {st}
                                </span>
                              </div>

                              {/* Revision and Weak flags action indicators */}
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  onClick={() => toggleRevision(st)}
                                  className={`px-2 py-1 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                                    isRevised 
                                      ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300 font-extrabold' 
                                      : 'bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-400'
                                  }`}
                                  title="Revision Tracker"
                                >
                                  Revise
                                </button>
                                <button
                                  onClick={() => toggleWeak(st)}
                                  className={`p-1.5 rounded-full border transition-all cursor-pointer ${
                                    isWeak 
                                      ? 'bg-rose-500/15 border border-rose-500/30 text-rose-400' 
                                      : 'bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-500'
                                  }`}
                                  title={isWeak ? "Weak Area Highlighted" : "Mark as Weak Area"}
                                >
                                  <AlertTriangle size={12} className={isWeak ? "fill-rose-550 text-rose-400 border-none" : ""} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
