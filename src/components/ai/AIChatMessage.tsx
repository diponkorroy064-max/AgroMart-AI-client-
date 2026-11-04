'use client';

import React from 'react';
import Link from 'next/link';
import { Bot, User, AlertTriangle, ArrowRight, ShieldAlert } from 'lucide-react';
import { AIChatMessage as AIChatMessageType } from '@/types/ai';
import AIProductCard from './AIProductCard';
import AIProductComparison from './AIProductComparison';
import AICartConfirmationCard from './AICartConfirmationCard';
import AIOrderTrackingCard from './AIOrderTrackingCard';

interface AIChatMessageProps {
  message: AIChatMessageType;
  onSuggestionClick?: (prompt: string) => void;
}

/**
 * Format markdown text securely into styled paragraphs and bullet points
 */
function FormattedContent({ content }: { content: string }) {
  if (!content) return null;

  // Split into lines
  const lines = content.split('\n');

  return (
    <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={index} className="h-1" />;

        // Header ###
        if (trimmed.startsWith('### ')) {
          return (
            <h5 key={index} className="font-extrabold text-gray-900 dark:text-white pt-1">
              {trimmed.replace(/^###\s+/, '')}
            </h5>
          );
        }

        // Bullet point
        if (trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ')) {
          const bulletContent = trimmed.replace(/^[-•*]\s+/, '');
          return (
            <div key={index} className="flex items-start gap-2 pl-1">
              <span className="text-emerald-600 font-bold">•</span>
              <span>{renderBold(bulletContent)}</span>
            </div>
          );
        }

        return <p key={index}>{renderBold(trimmed)}</p>;
      })}
    </div>
  );
}

/**
 * Helper to parse **bold** text in markdown
 */
function renderBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-gray-950 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default function AIChatMessage({ message, onSuggestionClick }: AIChatMessageProps) {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex gap-2.5 sm:gap-3 ${isAssistant ? 'justify-start' : 'justify-end'} group`}>
      {/* Bot Avatar */}
      {isAssistant && (
        <div className="w-8 h-8 rounded-2xl bg-linear-to-br from-emerald-600 via-green-600 to-teal-700 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
          <Bot className="w-4 h-4" />
        </div>
      )}

      {/* Bubble Container */}
      <div className={`max-w-[88%] sm:max-w-[82%] space-y-2`}>
        <div
          className={`p-3.5 sm:p-4 rounded-2xl shadow-2xs ${
            isAssistant
              ? 'bg-white dark:bg-gray-800 border border-gray-200/90 dark:border-gray-700 text-gray-800 dark:text-gray-100'
              : 'bg-emerald-600 text-white font-medium ml-auto'
          }`}
        >
          {/* Main Formatted Text */}
          <FormattedContent content={message.content} />

          {/* Safety Disclaimer Banner */}
          {message.safetyWarning && (
            <div className="mt-3 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/80 flex items-start gap-2 text-[11px] text-amber-900 dark:text-amber-200">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{message.safetyWarning}</p>
            </div>
          )}

          {/* Embedded Product Cards (Carousel / Grid) */}
          {message.products && message.products.length > 0 && (
            <div className="mt-3.5 pt-3 border-t border-gray-100 dark:border-gray-700/60">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  অনুমোদিত কৃষি পণ্যসমূহ ({message.products.length} টি)
                </span>
                <Link
                  href="/products"
                  className="text-[11px] font-bold text-emerald-600 hover:underline flex items-center gap-0.5"
                >
                  <span>সকল পণ্য</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Responsive Scroll Container */}
              <div className="flex gap-3 overflow-x-auto pb-2 pt-1 scrollbar-thin">
                {message.products.map((product) => (
                  <AIProductCard key={product._id} product={product} />
                ))}
              </div>
            </div>
          )}

          {/* Embedded Product Comparison */}
          {message.comparison && (
            <AIProductComparison comparison={message.comparison} />
          )}

          {/* Embedded Cart Confirmation */}
          {message.cartAction && (
            <AICartConfirmationCard cartAction={message.cartAction} />
          )}

          {/* Embedded Order Tracking Card */}
          {message.orderInfo && (
            <AIOrderTrackingCard orderInfo={message.orderInfo} />
          )}

          {/* Embedded Multiple User Orders List */}
          {message.userOrders && message.userOrders.length > 0 && (
            <div className="mt-3 space-y-2">
              {message.userOrders.map((ord) => (
                <div
                  key={ord.orderId}
                  className="p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <strong className="text-gray-900 dark:text-white">{ord.orderNumber}</strong>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                        {ord.statusLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {ord.createdAt} • মোট: ৳ {ord.totalAmount}
                    </p>
                  </div>

                  <Link
                    href={`/dashboard/farmer/orders/${ord.orderId}`}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-700 transition"
                  >
                    ট্র্যাক
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Suggestion Chips */}
        {message.suggestions && message.suggestions.length > 0 && onSuggestionClick && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {message.suggestions.map((sug, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSuggestionClick(sug)}
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50/80 hover:bg-emerald-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-gray-700 transition-all cursor-pointer shadow-2xs active:scale-95"
              >
                {sug}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* User Avatar */}
      {!isAssistant && (
        <div className="w-8 h-8 rounded-2xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 flex items-center justify-center shrink-0 shadow-xs mt-0.5">
          <User className="w-4 h-4" />
        </div>
      )}
    </div>
  );
}
