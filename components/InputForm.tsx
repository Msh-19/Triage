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
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6">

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
            className="w-full pl-10 pr-4 py-3 bg-white border border-black rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all placeholder:text-gray-400 text-sm text-black"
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
            className="w-full pl-10 pr-4 py-3 bg-white border border-black rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all placeholder:text-gray-400 text-sm text-black"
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
            "w-full pl-10 pr-4 py-4 min-h-[200px] bg-white border rounded-lg focus:ring-2 outline-none transition-all resize-none placeholder:text-gray-400 text-base leading-relaxed text-black",
            showWarning
              ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
              : "border-black focus:ring-black focus:border-black"
          )}
          required
        />
        {showWarning && (
          <p className="absolute bottom-4 right-4 text-xs text-red-600 bg-red-50 px-2 py-1 rounded border border-red-200">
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
            "flex items-center gap-2 px-8 py-3 rounded-lg font-medium transition-all duration-200 border",
            isLoading || !isValid
              ? "bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed"
              : "bg-black text-white border-black hover:bg-white hover:text-black active:scale-[0.98]"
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
