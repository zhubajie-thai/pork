
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, ExternalLink, ChefHat } from 'lucide-react';
import { getGeminiResponse } from '../lib/geminiService';

interface Message {
  role: 'user' | 'bot';
  content: string;
  sources?: { title: string; uri: string }[];
}

const SmartAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: "Master Butcher Zhuba here. Need the perfect heritage cut for a specific recipe?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    const { text, sources } = await getGeminiResponse(userMsg);
    setMessages(prev => [...prev, { role: 'bot', content: text, sources }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[120]">
      {isOpen ? (
        <div className="w-80 sm:w-[400px] bg-white rounded-[2rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] border border-slate-100 overflow-hidden flex flex-col h-[550px] animate-in slide-in-from-bottom-10">
          {/* Header */}
          <div className="bg-slate-950 p-6 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-slate-950">
                <ChefHat size={20} />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest">Zhuba AI</h3>
                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Master Butcher</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Chat Body */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-slate-950 text-white rounded-tr-none' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
                }`}>
                  <div className="prose prose-sm prose-slate">
                    {msg.content}
                  </div>
                  
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Verified Sources:</p>
                      <div className="space-y-2">
                        {msg.sources.slice(0, 2).map((source, sIdx) => (
                          <a 
                            key={sIdx}
                            href={source.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-[11px] font-bold text-slate-600"
                          >
                            <span className="truncate">{source.title}</span>
                            <ExternalLink size={12} className="flex-shrink-0 ml-2" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-6 bg-white border-t border-slate-100 flex gap-3">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask for recipe pairings..."
              className="flex-1 bg-slate-100 border-none rounded-xl px-5 py-3 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
            <button 
              onClick={handleSend}
              className="bg-slate-950 text-white p-3 rounded-xl hover:scale-105 transition-all shadow-lg"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-slate-950 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all group"
        >
          <MessageSquare className="group-hover:rotate-12 transition-transform" size={26} />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
          </span>
        </button>
      )}
    </div>
  );
};

export default SmartAssistant;
