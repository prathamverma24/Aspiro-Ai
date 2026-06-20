import React, { useState, useEffect, useRef } from 'react';
import { 
  Plus, Play, Square, RefreshCw, Trash2, Calendar, 
  Clock, AlertTriangle, AlertCircle, CheckCircle, Tag, RotateCcw
} from 'lucide-react';
import { Task } from '../types';

interface PlannerProps {
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onUpdateStatus: (id: string, status: Task['status']) => void;
  onDeleteTask: (id: string) => void;
  onAddFocusMinutes: (mins: number) => void;
}

export default function PlannerView({ 
  tasks, 
  onAddTask, 
  onUpdateStatus, 
  onDeleteTask,
  onAddFocusMinutes 
}: PlannerProps) {
  // Task form state
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Indian Polity & Governance');
  const [topic, setTopic] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [duration, setDuration] = useState(45); // defaulted to standard 45m session
  const [dueDate, setDueDate] = useState(() => new Date().toISOString().split('T')[0]);

  // Pomodoro Timer state
  const [pomoMinutes, setPomoMinutes] = useState(25);
  const [pomoSeconds, setPomoSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<'focus' | 'break'>('focus');
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        if (pomoSeconds > 0) {
          setPomoSeconds(prev => prev - 1);
        } else if (pomoMinutes > 0) {
          setPomoMinutes(prev => prev - 1);
          setPomoSeconds(59);
        } else {
          // Timer finished!
          handleTimerExpiry();
        }
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning, pomoMinutes, pomoSeconds]);

  const handleTimerExpiry = () => {
    setIsTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);

    if (timerMode === 'focus') {
      const activeTask = tasks.find(t => t.id === selectedTaskId);
      const minutesCompleted = timerMode === 'focus' ? (pomoMinutes === 0 ? 25 : 25) : 5; // simplified logging
      
      onAddFocusMinutes(25); // Log 25 focus minutes on success
      
      // Auto transition selected task to 'completed'
      if (selectedTaskId) {
        onUpdateStatus(selectedTaskId, 'completed');
      }
      
      alert("🎉 Focus session completed! Keep up the momentum. Take a 5-minute breather.");
      setTimerMode('break');
      setPomoMinutes(5);
      setPomoSeconds(0);
    } else {
      alert("⏰ Break is over! Let's resume study. Set a task and focus.");
      setTimerMode('focus');
      setPomoMinutes(25);
      setPomoSeconds(0);
    }
  };

  const startStopTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerMode('focus');
    setPomoMinutes(25);
    setPomoSeconds(0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !topic.trim()) return;
    
    onAddTask({
      title: title.trim(),
      subject,
      topic: topic.trim(),
      priority,
      duration,
      status: 'pending',
      dueDate
    });

    setTitle('');
    setTopic('');
  };

  // Filter tasks
  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const progressTasks = tasks.filter(t => t.status === 'in_progress');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" id="planner-section">
      {/* Task Creation & Pomodoro board */}
      <div className="space-y-6">
        {/* Pomodoro Study Timer */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-indigo-500 to-violet-500" />
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">Pomodoro Study Engine</h2>
          
          <div className="text-center py-5 bg-slate-950/60 rounded-xl border border-slate-900/60 relative overflow-hidden">
            <span className={`text-xs px-3.5 py-1.5 rounded-full font-bold border ${
              timerMode === 'focus' 
                ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20' 
                : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
            }`}>
              {timerMode === 'focus' ? '🎯 Study Focus Interval' : '🌿 Rejuvenation Break'}
            </span>
            
            <div className="text-5xl font-extrabold text-white mt-5 tracking-wider font-mono">
              {String(pomoMinutes).padStart(2, '0')}:{String(pomoSeconds).padStart(2, '0')}
            </div>

            <div className="flex justify-center gap-3 mt-6">
              <button
                onClick={startStopTimer}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold text-xs shadow-md transition-all cursor-pointer ${
                  isTimerRunning 
                    ? 'bg-amber-600/20 text-amber-300 border border-amber-500/30 hover:bg-amber-600/30' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-500'
                }`}
              >
                {isTimerRunning ? <Square size={12} /> : <Play size={12} />}
                {isTimerRunning ? 'Pause Engine' : 'Start Focus'}
              </button>
              <button
                onClick={resetTimer}
                className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800/80 px-4 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-all"
              >
                <RotateCcw size={12} /> Reset
              </button>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-400 mb-1.5 font-sans">Link Focus to Task</label>
            <select
              value={selectedTaskId}
              onChange={(e) => setSelectedTaskId(e.target.value)}
              className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500"
            >
              <option value="" className="bg-slate-900 text-slate-100">-- Standalone Timer (No task target) --</option>
              {tasks.filter(t => t.status !== 'completed').map(t => (
                <option key={t.id} value={t.id} className="bg-slate-900 text-slate-100">{t.title} ({t.subject})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Task Creator Form */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
          <h2 className="font-bold text-slate-200 text-sm mb-3.5 font-display tracking-tight">Add Daily Study Task</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Subject Domain</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500"
              >
                <option value="Indian Polity & Governance" className="bg-slate-900">Polity & Governance</option>
                <option value="History of India & National Movement" className="bg-slate-900">History of India</option>
                <option value="Geography" className="bg-slate-900">Geography & Eco</option>
                <option value="Indian Economy" className="bg-slate-900">Indian Economy</option>
                <option value="Quantitative Aptitude" className="bg-slate-900">Quantitative Aptitude</option>
                <option value="General Intelligence & Reasoning" className="bg-slate-900">Reasoning Ability</option>
                <option value="Theoretical Computer Science" className="bg-slate-900">Theoretical CS (GATE)</option>
                <option value="Verbal Ability & Reading Comprehension (VARC)" className="bg-slate-900">VARC (CAT)</option>
                <option value="Biology (Botany & Zoology)" className="bg-slate-900">Biology (NEET)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Task or Session Objective</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Read Parliamentary Committees..."
                className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500 placeholder-slate-600 font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Specific Topic or Chapter</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Chapter 12: Central Government Committees"
                className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500 placeholder-slate-600 font-medium"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Priority (Focus)</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500"
                >
                  <option value="high" className="bg-slate-900">🔴 High</option>
                  <option value="medium" className="bg-slate-900">🟡 Medium</option>
                  <option value="low" className="bg-slate-900">🔵 Low</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Duration (Min)</label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value) || 30)}
                  className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500"
                  min="5"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl py-3 text-xs font-semibold flex items-center justify-center gap-1 h-11 transition-all cursor-pointer mt-2"
            >
              <Plus size={14} /> Schedule Task
            </button>
          </form>
        </div>
      </div>

      {/* Task Buckets (Pending, In Progress, Completed) */}
      <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4" id="task-columns">
        {/* Pending Bucket */}
        <div className="space-y-3">
          <div className="bg-slate-950/40 p-3 rounded-lg flex justify-between items-center border border-slate-900">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <AlertCircle size={14} className="text-slate-400" /> Pending ({pendingTasks.length})
            </span>
          </div>
          <div className="space-y-3 overflow-y-auto max-h-[500px] pr-1">
            {pendingTasks.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500 border border-slate-900/60 border-dashed rounded-xl">No pending tasks. Great job!</div>
            ) : (
              pendingTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onTransition={(tName) => onUpdateStatus(task.id, 'in_progress')}
                  onDelete={() => onDeleteTask(task.id)}
                  transitionText="Start Task"
                />
              ))
            )}
          </div>
        </div>

        {/* In Progress Bucket */}
        <div className="space-y-3">
          <div className="bg-amber-500/10 p-3 rounded-lg flex justify-between items-center border border-amber-500/10">
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
              <Clock size={14} className="text-amber-500 animate-pulse" /> In Progress ({progressTasks.length})
            </span>
          </div>
          <div className="space-y-3 overflow-y-auto max-h-[500px] pr-1">
            {progressTasks.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500 border border-slate-900/60 border-dashed rounded-xl">No active work now. Click "Start" on a task.</div>
            ) : (
              progressTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onTransition={(tName) => onUpdateStatus(task.id, 'completed')}
                  onDelete={() => onDeleteTask(task.id)}
                  transitionText="Complete"
                />
              ))
            )}
          </div>
        </div>

        {/* Completed Bucket */}
        <div className="space-y-3">
          <div className="bg-emerald-500/10 p-3 rounded-lg flex justify-between items-center border border-emerald-500/10">
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle size={14} className="text-emerald-500" /> Completed ({completedTasks.length})
            </span>
          </div>
          <div className="space-y-3 overflow-y-auto max-h-[500px] pr-1">
            {completedTasks.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-500 border border-slate-900/60 border-dashed rounded-xl">Commit focus block to wrap up metrics.</div>
            ) : (
              completedTasks.map(task => (
                <div key={task.id} className="bg-[#0b0f19]/70 border border-slate-900 rounded-xl p-4.5 shadow-xs space-y-2.5 opacity-60">
                  <div className="flex justify-between items-start gap-1">
                    <span className="bg-slate-950/60 text-slate-400 text-[9px] px-2 py-0.5 rounded font-medium border border-slate-900">
                      {task.subject}
                    </span>
                    <button 
                      onClick={() => onDeleteTask(task.id)}
                      className="text-slate-500 hover:text-rose-400 p-0.5 cursor-pointer transition-all"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase line-through leading-normal">{task.title}</h4>
                  <p className="text-[10px] text-slate-500 font-mono">Topic: {task.topic}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Inner helper component for Task Card
interface TaskCardProps {
  key?: string;
  task: Task;
  onTransition: (title: string) => void;
  onDelete: () => void;
  transitionText: string;
}

function TaskCard({ task, onTransition, onDelete, transitionText }: TaskCardProps) {
  const priorityColor = 
    task.priority === 'high' ? 'border-l-4 border-l-rose-500' :
    task.priority === 'medium' ? 'border-l-4 border-l-amber-500' :
    'border-l-4 border-l-indigo-500';

  return (
    <div className={`bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 shadow-xs space-y-3.5 relative hover:border-slate-700/60 transition-all ${priorityColor}`}>
      <div className="flex justify-between items-start gap-2">
        <span className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[9px] px-2 py-0.5 rounded-md font-extrabold tracking-wide font-mono">
          {task.subject}
        </span>
        <button 
          onClick={onDelete}
          className="text-slate-500 hover:text-rose-400 pointer-events-auto cursor-pointer p-0.5 transition-all"
          title="Delete action"
        >
          <Trash2 size={13} />
        </button>
      </div>

      <div className="space-y-1">
        <h4 className="text-xs font-bold text-slate-100 leading-normal">{task.title}</h4>
        <p className="text-[10px] text-slate-400 font-medium">Topic: <strong className="text-slate-200 font-semibold">{task.topic}</strong></p>
      </div>

      <div className="flex justify-between items-center pt-3 border-t border-slate-900/60">
        <span className="text-[10px] text-slate-400 font-mono font-semibold flex items-center gap-1">
          <Clock size={11} className="text-slate-500" /> {task.duration} mins
        </span>
        <button
          onClick={() => onTransition(task.title)}
          className="bg-slate-950 hover:bg-indigo-600/20 text-indigo-300 border border-slate-800 rounded-md px-3 py-1.5 text-[10px] font-bold cursor-pointer transition-all"
        >
          {transitionText}
        </button>
      </div>
    </div>
  );
}
