
import React, { useState, useRef, useEffect } from 'react';
import { generateStartupAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';
import { supabase } from '../services/supabase';
import { useAuth } from '../context/AuthContext';

export const AiAdvisor: React.FC = () => {
  const { user } = useAuth();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hello. I am your strategic AI consultant. I can assist with market validation, funding pitch reviews, and competitive analysis.\n\nI can also use your saved startup ideas to give more relevant advice. How can I help you today?",
      timestamp: new Date()
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [startupContext, setStartupContext] = useState('');
  const [contextLoading, setContextLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  
  useEffect(() => {
    const loadStartupContext = async () => {
      if (!user?.id) {
        setStartupContext('');
        setContextLoading(false);
        return;
      }

      setContextLoading(true);

      try {
        const [ideasResult, companiesResult] = await Promise.all([
          supabase
            .from('ideas')
            .select('title, content, created_at')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })
            .limit(5),

          supabase
            .from('saved_companies')
            .select('company_name, company_data')
            .eq('user_id', user.id)
            .limit(10)
        ]);

        if (ideasResult.error) console.error('Unable to load saved ideas:', ideasResult.error);
        if (companiesResult.error) console.error('Unable to load saved companies:', companiesResult.error);

        const ideas = ideasResult.data || [];
        const companies = companiesResult.data || [];

        const ideaContext = ideas.map((idea, index) => `
Saved Startup Idea ${index + 1}
Title: ${idea.title}
Details: ${typeof idea.content === 'string' ? idea.content : JSON.stringify(idea.content || {})}
`).join('\n');

        const companyContext = companies.map((company, index) => `
Saved Company ${index + 1}
Name: ${company.company_name}
Details: ${JSON.stringify(company.company_data || {})}
`).join('\n');

        setStartupContext(`
The following information belongs to the currently logged-in user.

${ideaContext || 'No saved startup ideas were found.'}

${companyContext || 'No bookmarked companies were found.'}

Use these details only when relevant to the user's question.
Do not invent missing information.
        `.slice(0, 12000));
      } catch (error) {
        console.error('Startup context loading error:', error);
        setStartupContext('');
      } finally {
        setContextLoading(false);
      }
    };

    loadStartupContext();
  }, [user?.id]);

  useEffect(() => {
    let isActive = true;

    const loadChatHistory = async () => {
      setHistoryLoading(true);

      if (!user?.id) {
        setHistoryLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('chat_messages')
          .select('id, role, content, created_at')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(100);

        if (error) throw error;
        if (!isActive) return;

        const savedMessages: ChatMessage[] = (data || [])
          .reverse()
          .filter(item => item.role === 'user' || item.role === 'model')
          .map(item => ({
            id: String(item.id),
            role: item.role as ChatMessage['role'],
            text: item.content,
            timestamp: new Date(item.created_at)
          }));

        if (savedMessages.length > 0) {
          setMessages(savedMessages);
        }
      } catch (error) {
        console.error('Chat history loading error:', error);
      } finally {
        if (isActive) setHistoryLoading(false);
      }
    };

    loadChatHistory();

    return () => {
      isActive = false;
    };
  }, [user?.id]);
     

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!input.trim() || isTyping || contextLoading || historyLoading) return;

    const question = input.trim();

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: question,
      timestamp: new Date()
    };

    const conversationHistory = messages
      .filter(message => message.id !== 'welcome')
      .slice(-12)
      .map(message => ({
        role: message.role === 'model' ? 'model' as const : 'user' as const,
        text: message.text
      }));

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      if (user?.id) {
  const { error: saveUserError } = await supabase
    .from('chat_messages')
    .insert({
      user_id: user.id,
      role: 'user',
      content: question
    });

  if (saveUserError) {
    console.error('Unable to save user message:', saveUserError);
  }
}
      const responseText = await generateStartupAdvice(
        question,
        startupContext,
        conversationHistory
      );

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      if (user?.id) {
  const { error: saveBotError } = await supabase
    .from('chat_messages')
    .insert({
      user_id: user.id,
      role: 'model',
      content: responseText
    });

  if (saveBotError) {
    console.error('Unable to save AI response:', saveBotError);
  }
}
    } catch (error) {
      console.error('AI Advisor error:', error);

      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "I'm having trouble connecting to the AI service. Please try again.",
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
            <h2 className="font-bold text-taupe-900 text-sm tracking-wide font-serif">
              AI STRATEGY CONSULTANT
            </h2>
          </div>

          <span className="text-[10px] bg-earth-200 border border-earth-300 px-2 py-1 rounded text-taupe-900 font-semibold">
            GEMINI PRO
          </span>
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
                  {msg.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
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
              placeholder={
                contextLoading
                  ? 'Loading your saved startup information...'
                  : 'Ask about your startup, funding, or competitors...'
              }
              className="flex-grow px-5 py-3 rounded-xl bg-earth-50 border border-earth-300 focus:border-taupe-900 focus:ring-1 focus:ring-taupe-900 outline-none transition-all text-taupe-900 placeholder-taupe-400"
            />

            <button
              type="submit"
              disabled={!input.trim() || isTyping || contextLoading || historyLoading}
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
