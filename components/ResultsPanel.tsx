'use client';

import { TriageResponse, UrgencyLevel } from '@/app/types';
import { AlertCircle, CheckCircle2, Clock, ShieldAlert, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { clsx } from'clsx';
import { twMerge } from 'tailwind-merge';

interface ResultsPanelProps {
  result: TriageResponse;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result.suggested_response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const urgencyColors: Record<UrgencyLevel, string> = {
    low: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    high: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    critical: 'bg-red-500/20 text-red-300 border-red-500/30 animate-pulse',
  };

  const UrgencyIcon = {
    low: CheckCircle2,
    medium: Clock,
    high: AlertCircle,
    critical: ShieldAlert,
  }[result.urgency];

  function cn(...inputs: (string | undefined | null | false)[]) {
     return twMerge(clsx(inputs));
  }

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
      
      {/* Top Meta Data Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Urgency Card */}
        <div className={cn("flex flex-col items-center justify-center p-4 rounded-2xl border backdrop-blur-md", urgencyColors[result.urgency])}>
          <UrgencyIcon size={24} className="mb-2" />
          <span className="text-xs uppercase tracking-wider opacity-80">Urgency</span>
          <span className="text-lg font-bold capitalize">{result.urgency}</span>
        </div>

        {/* Category Card */}
        <div className="flex flex-col items-center justify-center p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
          <span className="text-xs uppercase tracking-wider opacity-60 text-gray-300">Category</span>
          <span className="text-lg font-bold capitalize text-white mt-1">{result.category.replace('_', ' ')}</span>
        </div>

        {/* Sentiment Card */}
        <div className="flex flex-col items-center justify-center p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
          <span className="text-xs uppercase tracking-wider opacity-60 text-gray-300">Sentiment</span>
          <span className={cn(
            "text-lg font-bold capitalize mt-1",
            result.sentiment === 'positive' ? 'text-green-400' : 
            result.sentiment === 'negative' ? 'text-red-400' : 'text-gray-300'
          )}>
            {result.sentiment}
          </span>
        </div>
      </div>

      {/* Suggested Response */}
      <div className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50" />
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white/90">Suggested Response</h3>
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-medium text-gray-300 transition-colors"
          >
            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <div className="bg-black/20 rounded-xl p-4 border border-white/5">
          <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result.suggested_response}</p>
        </div>
      </div>

      {/* Internal Notes */}
      <div className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-purple-500/50" />
        <h3 className="text-lg font-semibold text-white/90 mb-3">Internal Guidance</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{result.internal_notes}</p>
      </div>

    </div>
  );
}
