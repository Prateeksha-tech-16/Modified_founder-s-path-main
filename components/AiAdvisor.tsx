import React, { useState, useRef, useEffect } from 'react';
import { generateStartupAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

export const AiAdvisor: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hello. I am your strategic AI consultant. I can assist with market validation, funding pitch reviews, and competitive analysis.\n\nHow can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const responseText = await generateStartupAdvice(userMsg.text);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
       const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "I'm having trouble connecting to the network. Please check your API key and try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[calc(100vh-180px)] md:h-[calc(100vh-200px)] flex flex-col max-w-4xl mx-auto">
      <div className="flex-grow bg-earth-100 rounded-2xl shadow-sm border border-earth-300 overflow-hidden flex flex-col relative">
        {/* Header */}
        <div className="bg-earth-100 p-4 border-b border-earth-300 flex justify-between items-center z-10">
          <div className="flex items-center">
            <div className="relative">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 mr-3"></div>
                <div className="absolute top-0 left-0 w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping opacity-75"></div>
            </div>
            <h2 className="font-bold text-taupe-900 text-sm tracking-wide font-serif">AI STRATEGY CONSULTANT</h2>
          </div>
          <span className="text-[10px] bg-earth-200 border border-earth-300 px-2 py-1 rounded text-taupe-900 font-semibold">GEMINI PRO</span>
        </div>

        {/* Chat Area */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-earth-50 scrollbar-thin scrollbar-thumb-earth-300 scrollbar-track-transparent">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] rounded-2xl p-5 text-sm leading-relaxed border shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-taupe-900 text-earth-100 rounded-br-none border-taupe-900' 
                    : 'bg-white text-taupe-900 border-earth-200 rounded-bl-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>
                <div className={`text-[10px] mt-2 ${msg.role === 'user' ? 'text-earth-400' : 'text-taupe-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex justify-start">
               <div className="bg-white p-4 rounded-2xl rounded-bl-none border border-earth-200 shadow-sm flex items-center space-x-2">
                 <div className="w-1.5 h-1.5 bg-taupe-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                 <div className="w-1.5 h-1.5 bg-taupe-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                 <div className="w-1.5 h-1.5 bg-taupe-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="p-4 bg-earth-100 border-t border-earth-300">
          <div className="flex space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about validation, funding, or competitors..."
              className="flex-grow px-5 py-3 rounded-xl bg-earth-50 border border-earth-300 focus:border-taupe-900 focus:ring-1 focus:ring-taupe-900 outline-none transition-all text-taupe-900 placeholder-taupe-400"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className="bg-taupe-900 hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold transition-colors flex items-center shadow-md"
            >
              <span>Send</span>
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9-2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};