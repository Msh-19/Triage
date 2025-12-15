'use client';

import { useState } from 'react';
import { Sparkles, AlertTriangle } from 'lucide-react';
import InputForm from '@/components/InputForm';
import ResultsPanel from '@/components/ResultsPanel';
import { TriageResponse, ApiError } from '@/app/types';

export default function Home() {
  const [result, setResult] = useState<TriageResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTriage = async (data: { message: string; productName?: string; channel?: string }) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error((json as ApiError).error || 'Failed to triage message');
      }

      setResult(json as TriageResponse);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
            <Sparkles size={14} className="text-blue-400" />
            <span className="text-xs font-medium text-blue-200 tracking-wide uppercase">AI Customer Support Triage</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-400">
            Support Intelligence
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto text-lg">
            Instantly analyze customer sentiment, urgency, and category with AI.
          </p>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="w-full max-w-2xl mx-auto mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-200 animate-in fade-in slide-in-from-top-4">
            <AlertTriangle size={20} className="shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* Input Section */}
        <InputForm onSubmit={handleTriage} isLoading={isLoading} />

        {/* Results Section */}
        {result && (
          <div className="mt-12">
            <div className="flex items-center justify-center mb-8">
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent w-full max-w-xs" />
            </div>
            <ResultsPanel result={result} />
          </div>
        )}
      </div>
    </main>
  );
}
