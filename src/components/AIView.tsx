import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Brain, BookOpen, Clock, Activity, Award, Sparkles, 
  Trash2, Terminal, Plus, HelpCircle, FileText, Cpu 
} from 'lucide-react';
import { ChatMessage } from '../types';

interface AIProps {
  targetExam: string;
}

export default function AIView({ targetExam }: AIProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('study_chat_history');
    return saved ? JSON.parse(saved) : [
      {
        id: "wel-1",
        sender: "assistant",
        text: `👋 Greetings, aspirant! I am your dedicated AI Study Mentor for **${targetExam || "Competitive Exams"}**. \n\nHow can I help you today? You can:
* **Doubt Solve**: Type in any difficult concept, equation, or past question.
* **Revision**: Ask me to generate bulleted summaries or notes.
* **Flashcards**: Ask me to format specific question/answer decks.
* **Smart Quiz**: Ask me to quiz you on a custom subtopic.`,
        timestamp: new Date().toLocaleTimeString()
      }
    ];
  });

  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activePreset, setActivePreset] = useState("Doubt Solving");

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    localStorage.setItem('study_chat_history', JSON.stringify(messages));
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = (customPrompt || inputMessage).trim();
    if (!textToSend) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage("");
    setIsTyping(true);

    try {
      const chatHistoryForPayload = [...messages, userMsg].slice(-8); // send past context limit
      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistoryForPayload,
          targetExam,
        })
      });
      const data = await res.json();
      
      setMessages(prev => [...prev, {
        id: data.id || `ast-${Date.now()}`,
        sender: "assistant",
        text: data.text,
        timestamp: data.timestamp || new Date().toLocaleTimeString()
      }]);
    } catch (e) {
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        sender: "assistant",
        text: "🚨 Socket delay encountered. Please copy your query, verify your network settings, and try sending again.",
        timestamp: new Date().toLocaleTimeString()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    if (window.confirm("Are you sure you want to clear your AI Doubt Chat history?")) {
      const defaultState = [
        {
          id: "wel-1",
          sender: "assistant",
          text: `👋 Greetings, aspirant! I am your dedicated AI Study Mentor under the **${targetExam || "Competitive Exams"}** program. How can I facilitate your prep session today?`,
          timestamp: new Date().toLocaleTimeString()
        }
      ];
      setMessages(defaultState);
      localStorage.setItem('study_chat_history', JSON.stringify(defaultState));
    }
  };

  const selectPresetPrompt = (promptText: string) => {
    handleSendMessage(promptText);
  };

  const presets = [
    { label: "Explain quantum numbers simply", prompt: "Explain Quantum Numbers simply with key shapes and formulas for JEE." },
    { label: "Summarize DPSP principles", prompt: "Summarize Directive Principles of State Policy (UPSC Constitution part IV) in 5 bulleted summaries." },
    { label: "Syllogism quick tutorial", prompt: "Teach me how to solve Syllogism questions with Venn diagrams for Banking." },
    { label: "Generate GATE math quiz", prompt: "Generate a 3-question MCQ quiz on Linear Algebra eigenvalues." }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[600px] md:h-[680px] animate-fade-in" id="ai-assistant-chatbot-station">
      
      {/* Side Prompts Preset Panels */}
      <div className="lg:col-span-1 bg-[#0b0f19] border border-slate-800/80 rounded-xl p-4 shadow-lg flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-1.5 border-b border-slate-900 pb-2">
            <Sparkles className="text-indigo-400 animate-pulse animate-duration-1000" size={16} />
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-205 font-mono">Quick Prep Prompts</h3>
          </div>

          <div className="space-y-2">
            {presets.map((pre, idx) => (
              <button
                key={idx}
                onClick={() => selectPresetPrompt(pre.prompt)}
                className="w-full text-slate-300 hover:text-indigo-300 bg-slate-950 hover:bg-slate-900/40 border border-slate-900 hover:border-indigo-500/30 p-3 rounded-lg text-[11px] font-medium text-left leading-normal transition-all cursor-pointer"
              >
                {pre.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={clearChat}
          className="w-full bg-slate-950 hover:bg-rose-950/40 border border-slate-900 hover:border-rose-900/55 text-slate-400 hover:text-rose-300 rounded-lg py-2 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer h-9"
        >
          <Trash2 size={13} /> Clear Chat Logs
        </button>
      </div>

      {/* Main Conversation Window */}
      <div className="lg:col-span-3 bg-[#0b0f19] border border-slate-800/80 rounded-xl shadow-lg overflow-hidden flex flex-col justify-between">
        {/* Chat Window Header */}
        <div className="bg-slate-950 border-b border-slate-900 px-5 py-3.5 flex justify-between items-center select-none">
          <div className="flex items-center gap-2.5">
            <Brain size={18} className="text-indigo-400 animate-pulse" />
            <div>
              <h3 className="font-bold text-slate-200 text-xs font-display">AI Study Companion Chatbot</h3>
              <p className="text-[10px] text-slate-500 font-mono">Powered by Google Gemini 3.5 — Active Agentic Context</p>
            </div>
          </div>
          <span className="bg-emerald-500/15 border border-emerald-550 text-emerald-300 text-[10px] px-2.5 py-0.5 rounded-full font-bold font-mono">
            Active
          </span>
        </div>

        {/* Messages Screen Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 max-h-[460px] md:max-h-[520px] bg-slate-950/30">
          {messages.map((msg, idx) => {
            const isUser = msg.sender === 'user';
            return (
              <div 
                key={msg.id || idx} 
                className={`flex gap-3 max-w-2xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto text-left'}`}
              >
                {/* Icon Avatars */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 select-none ${
                  isUser ? 'bg-indigo-600 text-white font-mono' : 'bg-slate-950 text-indigo-400 border border-indigo-900'
                }`}>
                  {isUser ? 'ME' : 'AI'}
                </div>

                {/* Bubble content */}
                <div className={`p-4 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
                  isUser 
                    ? 'bg-indigo-650 text-white rounded-tr-none' 
                    : 'bg-slate-950 border border-slate-900 text-slate-200 rounded-tl-none font-medium'
                }`}>
                  {msg.text}
                  <span className={`block font-mono text-[9px] mt-2.5 text-right ${isUser ? 'text-indigo-200' : 'text-slate-500'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Typing simulation bubble */}
          {isTyping && (
            <div className="flex gap-3 max-w-md text-left">
              <div className="w-8 h-8 rounded-full bg-slate-950 border border-indigo-950 flex items-center justify-center text-indigo-400 shrink-0 select-none">
                <Brain size={14} className="animate-spin" />
              </div>
              <div className="bg-slate-950 border border-slate-900 p-4 rounded-xl rounded-tl-none text-xs text-slate-400 italic flex items-center gap-2 font-mono">
                <Cpu size={12} className="animate-pulse text-indigo-400" />
                Gemini is looking up reference files and computing concepts...
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Controls block form inputs */}
        <div className="p-4 border-t border-slate-900/80 bg-slate-950/40">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask me: 'Explain article 21', 'Solve integral log x', or 'Provide exam plan'..."
              className="flex-1 border border-slate-850 rounded-xl px-4 py-3 text-xs bg-slate-950 text-slate-100 placeholder-slate-700 font-medium outline-hidden focus:border-indigo-500 transition-colors"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={isTyping || !inputMessage.trim()}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl px-5 py-3 transition-colors flex items-center justify-center cursor-pointer min-w-12"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
