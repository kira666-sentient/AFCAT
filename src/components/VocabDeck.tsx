import React, { useState, useMemo } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, RotateCw, Lightbulb, CheckCircle2, Flame, Brain } from 'lucide-react';
import { VOCAB_ITEMS } from '../data/vocabMasterData';
import { VocabSRSData } from '../types';

interface VocabDeckProps {
  vocabSRS: Record<string, VocabSRSData>;
  onUpdateSRS: (vocabId: string, srsData: VocabSRSData) => void;
}

export const VocabDeck: React.FC<VocabDeckProps> = ({ vocabSRS, onUpdateSRS }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  // Compute due words based on SRS
  const now = new Date();
  const dueWords = useMemo(() => {
    return VOCAB_ITEMS.filter((word) => {
      const srs = vocabSRS[word.id];
      if (!srs) return true; // New word
      return new Date(srs.nextReviewDate) <= now;
    });
  }, [vocabSRS]);

  const [sessionQueue, setSessionQueue] = useState(() => dueWords.map(w => w.id));

  // If no words are due, show a completion message
  if (sessionQueue.length === 0) {
    return (
      <div className="space-y-6 max-w-3xl mx-auto text-center mt-20 animate-fade-in">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12 text-emerald-500" />
        </div>
        <h2 className="text-3xl font-black text-slate-800">You're All Caught Up!</h2>
        <p className="text-slate-500 max-w-md mx-auto">
          You've reviewed all due vocabulary for now. Your Spaced Repetition System (SRS) will schedule the next batch for optimal memory retention.
        </p>
      </div>
    );
  }

  const currentWordId = sessionQueue[0];
  const currentWord = VOCAB_ITEMS.find(w => w.id === currentWordId)!;
  const currentSRS = vocabSRS[currentWordId];

  const handleSRSResponse = (quality: 'hard' | 'good' | 'easy') => {
    setIsFlipped(false);
    
    let interval = currentSRS?.interval || 0;
    let easeFactor = currentSRS?.easeFactor || 2.5;
    
    if (quality === 'hard') {
      easeFactor = Math.max(1.3, easeFactor - 0.2);
      interval = 1; // 1 day
    } else if (quality === 'good') {
      interval = interval === 0 ? 1 : interval === 1 ? 3 : Math.round(interval * easeFactor);
    } else if (quality === 'easy') {
      easeFactor += 0.15;
      interval = interval === 0 ? 3 : Math.round(interval * easeFactor * 1.3);
    }

    const nextReview = new Date();
    nextReview.setDate(nextReview.getDate() + interval);

    onUpdateSRS(currentWordId, {
      vocabId: currentWordId,
      nextReviewDate: nextReview.toISOString(),
      interval,
      easeFactor
    });

    // Remove from current session queue
    setSessionQueue(prev => prev.slice(1));
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 text-center space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 border border-sky-300 text-sky-700 text-xs font-semibold">
          <Brain className="w-3.5 h-3.5 text-sky-600" />
          <span>SM-2 SRS VOCABULARY ENGINE</span>
        </div>
        <h2 className="text-2xl font-black text-slate-800">
          Spaced Repetition Flashcards
        </h2>
        <p className="text-xs text-slate-500">
          Reviewing {sessionQueue.length} due words. The algorithm will adapt to your memory.
        </p>
      </div>

      {/* Interactive Card */}
      <div
        onClick={() => !isFlipped && setIsFlipped(true)}
        className={`glass-panel min-h-[320px] p-8 rounded-3xl border border-slate-200 shadow-xl flex flex-col justify-between transition-all transform relative overflow-hidden ${!isFlipped ? 'cursor-pointer hover:scale-[1.01]' : ''}`}
      >
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="px-2.5 py-0.5 rounded bg-sky-100 border border-sky-200 font-bold uppercase tracking-wider text-sky-600">
            {currentWord.type === 'Synonym' || currentWord.type === 'Antonym' ? 'Vocab Word' : currentWord.type}
          </span>
          {!isFlipped && (
            <span className="flex items-center space-x-1 text-slate-500 animate-pulse">
              <RotateCw className="w-3.5 h-3.5" />
              <span>Click to Reveal</span>
            </span>
          )}
        </div>

        {!isFlipped ? (
          /* Card Front */
          <div className="my-auto text-center space-y-3">
            <h1 className="text-4xl font-black text-slate-800 tracking-wider">{currentWord.word}</h1>
            <p className="text-sm font-medium text-slate-500 max-w-md mx-auto blur-sm select-none opacity-40 transition-all duration-1000">Hover or click to reveal</p>
          </div>
        ) : (
          /* Card Back */
          <div className="my-auto space-y-4 animate-fade-in mt-6">
            <h1 className="text-3xl font-black text-slate-800 tracking-wider text-center mb-6">{currentWord.word}</h1>
            <p className="text-sm font-bold text-slate-700 text-center mb-6 pb-6 border-b border-slate-100">{currentWord.meaning}</p>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="font-bold text-emerald-600 block mb-1">Synonyms:</span>
                <span className="text-slate-600">{currentWord.synonyms.join(', ')}</span>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                <span className="font-bold text-rose-600 block mb-1">Antonyms:</span>
                <span className="text-slate-600">{currentWord.antonyms.join(', ')}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-700 space-y-1">
              <div className="font-bold text-amber-600 flex items-center space-x-1">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Memory Mnemonic Trick:</span>
              </div>
              <p>{currentWord.mnemonic}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 italic">
              "{currentWord.exampleSentence}"
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      {isFlipped && (
        <div className="grid grid-cols-3 gap-3 animate-fade-in">
          <button onClick={() => handleSRSResponse('hard')} className="py-3 sm:py-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold border border-rose-200 shadow-sm flex flex-col items-center justify-center transition-colors">
            <span className="text-sm">Hard</span>
            <span className="text-[10px] opacity-70 font-normal">Review &lt;1d</span>
          </button>
          <button onClick={() => handleSRSResponse('good')} className="py-3 sm:py-4 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold border border-sky-600 shadow-sm flex flex-col items-center justify-center transition-colors">
            <span className="text-sm">Good</span>
            <span className="text-[10px] opacity-90 font-normal">Review ~2d</span>
          </button>
          <button onClick={() => handleSRSResponse('easy')} className="py-3 sm:py-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold border border-emerald-200 shadow-sm flex flex-col items-center justify-center transition-colors">
            <span className="text-sm">Easy</span>
            <span className="text-[10px] opacity-70 font-normal">Review ~4d</span>
          </button>
        </div>
      )}
    </div>
  );
};
