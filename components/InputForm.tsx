'use client';

import { useState } from 'react';
import { Send, Loader2, MessageSquare, Box, Hash } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface InputFormProps {
  onSubmit: (data: { message: string; productName?: string; channel?: string }) => void;
  isLoading: boolean;
}

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const [message, setMessage] = useState('');
  const [productName, setProductName] = useState('');
  const [channel, setChannel] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSubmit({ message, productName, channel });
  };

  function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
  }

  const isValid = message.trim().length >= 10 && message.trim().split(/\s+/).length >= 3;
  const showWarning = message.length > 0 && !isValid;

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Optional Fields Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Box size={16} />
          </div>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Product (Optional)"
            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-500 text-sm"
          />
        </div>

        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Hash size={16} />
          </div>
          <input
            type="text"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            placeholder="Channel (e.g. Email, Chat)"
            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-500 text-sm"
          />
        </div>
      </div>

      {/* Main Message Input */}
      <div className="relative">
        <div className="absolute top-4 left-3 pointer-events-none text-gray-400">
          <MessageSquare size={18} />
        </div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Paste the customer message here... (Min 10 chars, 3 words)"
          className={cn(
            "w-full pl-10 pr-4 py-4 min-h-[200px] bg-white/5 border rounded-2xl focus:ring-2 outline-none transition-all resize-none placeholder:text-gray-500 text-base leading-relaxed",
            showWarning 
              ? "border-red-500/50 focus:border-red-500/50 focus:ring-red-500/20" 
              : "border-white/10 focus:ring-blue-500 focus:border-transparent"
          )}
          required
        />
        {showWarning && (
          <p className="absolute bottom-4 right-4 text-xs text-red-400 bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
             Must be meaningful (10+ chars, 3+ words)
          </p>
        )}
      </div>

      {/* Action Bar */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading || !isValid}
          className={cn(
            "flex items-center gap-2 px-8 py-3 rounded-full font-medium transition-all duration-300 shadow-lg shadow-blue-500/20",
            isLoading || !isValid
              ? "bg-gray-700 text-gray-400 cursor-not-allowed opacity-50"
              : "bg-blue-600 hover:bg-blue-500 text-white hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0"
          )}
        >
          {isLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Triaging...
            </>
          ) : (
            <>
              Analyse Message
              <Send size={18} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
