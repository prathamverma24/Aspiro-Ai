import React, { useState } from 'react';
import { 
  CheckSquare, Calendar, Flame, Award, Plus, 
  Trash2, TrendingUp, Sparkles, CheckCircle, Circle
} from 'lucide-react';
import { Habit } from '../types';

interface HabitProps {
  habits: Habit[];
  onToggleHabit: (id: string, date: string) => void;
  onAddHabit: (name: string, category: string) => void;
  onDeleteHabit: (id: string) => void;
}

export default function HabitView({ habits, onToggleHabit, onAddHabit, onDeleteHabit }: HabitProps) {
  const [newHabitName, setNewHabitName] = useState('');
  const [category, setCategory] = useState('Study');

  const todayStr = new Date().toISOString().split('T')[0];

  // Past 7 Days generation
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push({
        dateStr: d.toISOString().split('T')[0],
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: d.getDate()
      });
    }
    return days;
  };

  const last7Days = getLast7Days();

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    onAddHabit(newHabitName.trim(), category);
    setNewHabitName('');
  };

  const getCompletedCountForHabit = (habit: Habit) => {
    return habit.completedDates.length;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" id="habit-tracker-panel">
      
      {/* Habit Actions Panel */}
      <div className="space-y-6">
        
        {/* New Habit Form */}
        <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg">
          <h2 className="font-bold text-slate-200 text-sm mb-4 font-display tracking-tight">Track Custom Discipline</h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Discipline Objective</label>
              <input
                type="text"
                value={newHabitName}
                onChange={(e) => setNewHabitName(e.target.value)}
                placeholder="e.g., Read Editorial (Hindu)..."
                className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 placeholder-slate-700 font-medium outline-hidden focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">Category Domain</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-slate-800 rounded-lg p-2.5 text-xs bg-slate-950 text-slate-100 outline-hidden focus:border-indigo-500 cursor-pointer text-slate-100"
              >
                <option value="Study" className="bg-slate-900">Study Revision</option>
                <option value="Mindset" className="bg-slate-900">Mindset (Meditation/Bio)</option>
                <option value="Health" className="bg-slate-900">Physical Exercising</option>
                <option value="Routine" className="bg-slate-900">Daily Awakening routine</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl py-3 text-xs font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer h-11"
            >
              <Plus size={14} /> Add Daily Habit
            </button>
          </form>
        </div>

        {/* Gamification Streak Status */}
        <div className="bg-gradient-to-br from-[#0c142c] to-[#040813] border border-indigo-500/20 rounded-xl p-5 text-white shadow-lg">
          <div className="flex justify-between items-center pb-2 border-b border-indigo-950 select-none">
            <span className="text-[10px] uppercase font-bold text-indigo-300 tracking-wider font-mono">Aspiro AI Habit Score</span>
            <Sparkles size={14} className="text-amber-400" />
          </div>
          
          <div className="pt-3 text-center">
            <h3 className="text-3xl font-black font-mono tracking-tight text-white">
              {Math.round(habits.reduce((acc, h) => acc + h.completedDates.length, 0) * 1.5)} pts
            </h3>
            <p className="text-[10px] text-indigo-350 mt-1 font-mono">Consistency point values translate directly to badges!</p>
          </div>
        </div>
      </div>

      {/* Habit Status Grid */}
      <div className="lg:col-span-2 space-y-4">
        {habits.length === 0 ? (
          <div className="text-center py-20 bg-[#0b0f19] rounded-xl border border-slate-800/80 text-slate-500 text-xs shadow-lg border-dashed">
            No habits listed. Add some above to start charting streaks!
          </div>
        ) : (
          <div className="bg-[#0b0f19] border border-slate-800/80 rounded-xl p-5 shadow-lg space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-900/60">
              <h3 className="font-bold text-slate-200 text-sm font-display tracking-tight">Discipline Tracker Grid (Last 7 Days)</h3>
              <span className="text-xs text-slate-500 font-mono">Today: {todayStr}</span>
            </div>

            <div className="space-y-4 divide-y divide-slate-900">
              {habits.map(habit => {
                const todayCompleted = habit.completedDates.includes(todayStr);

                return (
                  <div key={habit.id} className="pt-4 first:pt-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-md font-mono border ${
                          habit.category === 'Study' ? 'bg-indigo-550/15 border-indigo-500/20 text-indigo-300' :
                          habit.category === 'Mindset' ? 'bg-purple-550/15 border-purple-500/20 text-purple-300' :
                          'bg-emerald-550/15 border-emerald-500/20 text-emerald-300'
                        }`}>
                          {habit.category}
                        </span>
                        <h4 className="text-xs font-bold text-slate-100 font-display">{habit.name}</h4>
                      </div>
                      <p className="text-[10px] text-slate-450 font-mono flex items-center gap-1">
                        <Flame size={12} className="text-orange-400 fill-orange-400" /> Active Streaks: {habit.streak} Days ({getCompletedCountForHabit(habit)} total ticks)
                      </p>
                    </div>

                    {/* Past 7 days toggler loops */}
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1.5">
                        {last7Days.map(day => {
                          const isDoneOnDay = habit.completedDates.includes(day.dateStr);

                          return (
                            <button
                              key={day.dateStr}
                              onClick={() => onToggleHabit(habit.id, day.dateStr)}
                              className={`w-9 h-9 rounded-lg border flex flex-col items-center justify-center transition-all cursor-pointer ${
                                isDoneOnDay 
                                  ? 'bg-emerald-600 border-transparent text-white shadow-md font-extrabold' 
                                  : day.dateStr === todayStr
                                    ? 'bg-indigo-950/50 border-indigo-805 text-indigo-300 hover:bg-indigo-900/30'
                                    : 'bg-slate-950 border-slate-900 text-slate-500 hover:bg-slate-900/60'
                              }`}
                              title={day.dateStr}
                            >
                              <span className="text-[8px] uppercase tracking-wide font-black select-none leading-none mb-0.5">{day.dayName}</span>
                              <span className="text-[10px] font-bold font-mono leading-none select-none">{day.dayNum}</span>
                            </button>
                          );
                        })}
                      </div>

                      <button
                        onClick={() => onDeleteHabit(habit.id)}
                        className="text-slate-500 hover:text-rose-450 p-1.5 rounded-lg hover:bg-slate-950 transition-colors cursor-pointer"
                        title="Delete discipline"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
