'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  Bot,
  X,
  Send,
  Trash2,
  Maximize2,
  Minimize2,
  Sparkles,
  RefreshCw,
  ShoppingBag,
} from 'lucide-react';
import { AIChatMessage as AIChatMessageType } from '@/types/ai';
import { sendAIChatMessage, getAISuggestions } from '@/lib/api/ai';
import { useAuth } from '@/contexts/AuthContext';
import AIChatMessage from './AIChatMessage';

const INITIAL_WELCOME_MESSAGE: AIChatMessageType = {
  id: 'welcome-msg',
  role: 'assistant',
  content:
    'স্বাগতম! আমি **AgroMart AI Shopping Assistant**। 🌾\n\nখাঁটি বীজ, সুষম জৈব/রাসায়নিক সার, আধুনিক স্প্রেয়ার ও সেচ যন্ত্রপাতি খুঁজতে আমি সাহায্য করতে পারি। আপনার বাজেট, কাঙ্ক্ষিত ফসল বা সমস্যা সম্পর্কে জানতে চান?',
  timestamp: new Date(),
  suggestions: [
    '৫০০ টাকার মধ্যে সবজির বীজ দেখাও',
    'জৈব ও ভার্মিকম্পোস্ট সার আছে?',
    'স্প্রে মেশিন ও খামার যন্ত্রপাতি',
    'আমার অর্ডারের অবস্থা কী?',
  ],
};

export default function AIAssistantWidget() {
  const pathname = usePathname();
  const { user, token } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<AIChatMessageType[]>([INITIAL_WELCOME_MESSAGE]);
  const [prompts, setPrompts] = useState<string[]>([
    '৫০০ টাকার মধ্যে সবজির বীজ দেখাও',
    'জৈব ও ভার্মিকম্পোস্ট সার আছে?',
    'স্প্রে মেশিন ও খামার যন্ত্রপাতি',
    'আমার অর্ডারের অবস্থা কী?',
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load chat history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('agromart_ai_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // Safe fallback
    }

    // Load server contextual suggestions
    getAISuggestions(token || undefined)
      .then((sugs) => {
        if (sugs.length > 0) {
          setPrompts(sugs.map((s) => s.text));
        }
      })
      .catch(() => {});
  }, [token]);

  // Persist chat history to localStorage
  useEffect(() => {
    try {
      if (messages.length > 1) {
        localStorage.setItem('agromart_ai_history', JSON.stringify(messages.slice(-20)));
      }
    } catch {
      // Safe fallback
    }
  }, [messages]);

  // Auto-scroll on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  // Auto focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Listen for open-agromart-ai event (optionally carrying a prompt to auto-send)
  useEffect(() => {
    const handleOpen = (e: Event) => {
      setIsOpen(true);
      const customPrompt = (e as CustomEvent<{ prompt?: string }> | undefined)?.detail?.prompt;
      if (customPrompt && typeof customPrompt === 'string' && customPrompt.trim()) {
        setTimeout(() => {
          handleSendMessage(customPrompt.trim());
        }, 120);
      }
    };
    window.addEventListener('open-agromart-ai', handleOpen);
    return () => window.removeEventListener('open-agromart-ai', handleOpen);
  }, [messages, token, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: AIChatMessageType = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const history = messages.slice(-6).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await sendAIChatMessage(text, history, token || undefined);

      const botMsg: AIChatMessageType = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: response.reply,
        timestamp: new Date(),
        products: response.products,
        comparison: response.comparison,
        cartAction: response.cartAction,
        orderInfo: response.orderInfo,
        userOrders: response.userOrders,
        suggestions: response.suggestions,
        safetyWarning: response.safetyWarning,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      const errorMsg: AIChatMessageType = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content:
          'সংযোগ স্থাপনে সাময়িক বিঘ্ন ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন অথবা ভিন্ন ভাষায় জিজ্ঞাসা করুন।',
        timestamp: new Date(),
        suggestions: ['আবার চেষ্টা করুন', 'সবজির বীজ দেখুন', 'জৈব সার তালিকা'],
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('আপনি কি পূর্ববর্তী কথোপকথন মুছে ফেলতে চান?')) {
      setMessages([INITIAL_WELCOME_MESSAGE]);
      localStorage.removeItem('agromart_ai_history');
    }
  };

  return (
    <>
      {/* 1. Floating Launch Button (Bottom Right) */}
      {!isOpen && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 group">
          {/* Subtle Label on Hover */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-900/90 text-white text-xs font-semibold shadow-lg backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>AI কৃষক চ্যাটবট</span>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open AI Shopping Assistant"
            className="relative w-14 h-14 rounded-2xl bg-linear-to-tr from-emerald-700 via-emerald-600 to-teal-600 text-white shadow-xl shadow-emerald-700/35 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border border-white/25 cursor-pointer ring-4 ring-emerald-500/15 hover:ring-amber-400/30"
          >
            <Bot className="w-7 h-7" />

            {/* Pulse Indicator */}
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 border-2 border-white text-[9px] font-black items-center justify-center text-white">
                AI
              </span>
            </span>
          </button>
        </div>
      )}

      {/* 2. Floating Chat Drawer / Panel */}
      {isOpen && (
        <div
          className={`fixed z-50 transition-all duration-300 flex flex-col bg-gray-50 dark:bg-gray-900 shadow-2xl border border-gray-200/90 dark:border-gray-700/80 overflow-hidden ${
            isExpanded
              ? 'inset-3 sm:inset-6 sm:max-w-4xl sm:mx-auto rounded-3xl'
              : 'bottom-4 right-4 w-[calc(100vw-32px)] sm:w-[440px] h-[580px] max-h-[85vh] rounded-3xl'
          }`}
        >
          {/* Header Bar */}
          <div className="px-4 py-3 bg-linear-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white flex items-center justify-between shrink-0 shadow-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-xs flex items-center justify-center border border-white/20">
                <Bot className="w-5 h-5 text-emerald-200" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold tracking-tight">AgroMart AI Assistant</h3>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/30 text-emerald-100 font-extrabold uppercase">
                    PRO
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>রিয়েল ডেটাবেজ অনুসন্ধান সক্রিয়</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Expand / Minimize Toggle */}
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                title={isExpanded ? 'ছোট করুন' : 'বড় করুন'}
                className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-100 transition cursor-pointer"
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Clear History */}
              <button
                type="button"
                onClick={handleClearChat}
                title="চ্যাট হিস্ট্রি মুছুন"
                className="p-1.5 rounded-lg hover:bg-white/10 text-emerald-100 transition cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="বন্ধ করুন"
                className="p-1.5 rounded-lg hover:bg-white/20 text-white transition cursor-pointer ml-0.5"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((message) => (
              <AIChatMessage
                key={message.id}
                message={message}
                onSuggestionClick={(sug) => handleSendMessage(sug)}
              />
            ))}

            {/* Typing / Loading indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <div className="w-7 h-7 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="px-4 py-2.5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center gap-1.5 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce [animation-delay:0.4s]" />
                  <span className="text-[11px] text-gray-500 pl-1 font-medium">
                    ডেটাবেজ ও এগ্রি ডাটা যাচাই হচ্ছে...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Contextual Quick Suggestions Bar */}
          <div className="px-3 py-1.5 bg-gray-100/70 dark:bg-gray-800/80 border-t border-gray-200/70 dark:border-gray-700/70 overflow-x-auto flex gap-1.5 scrollbar-none shrink-0">
            {prompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(p)}
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-gray-600 border border-gray-200/80 dark:border-gray-600 transition whitespace-nowrap cursor-pointer shrink-0 shadow-2xs"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white dark:bg-gray-900 border-t border-gray-200/80 dark:border-gray-700 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="যেমন: ৫০০ টাকার মধ্যে ধানের বীজ, স্প্রে মেশিন, বা অর্ডারের অবস্থা..."
                disabled={isLoading}
                className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-gray-900 dark:text-gray-100 placeholder:text-gray-400"
              />

              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className={`p-2.5 rounded-xl font-bold transition shadow-xs cursor-pointer shrink-0 ${
                  !inputMessage.trim() || isLoading
                    ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95'
                }`}
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1.5 px-1">
              <span>🌾 বাংলা ও ইংরেজি উভয় ভাষায় প্রশ্ন করতে পারেন</span>
              <span className="hidden sm:inline">Enter চেপে পাঠান</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
