import React, { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, RotateCw, Lightbulb, BookOpen } from 'lucide-react';
import { VOCAB_ITEMS } from '../data/vocabMasterData';

export const VocabDeck: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentWord = VOCAB_ITEMS[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % VOCAB_ITEMS.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + VOCAB_ITEMS.length) % VOCAB_ITEMS.length);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 text-center space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 border border-sky-300 text-sky-700 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span>AFCAT HIGH-FREQUENCY VOCABULARY VAULT</span>
        </div>

        <h2 className="text-2xl font-black text-slate-800">
          Interactive Word Flashcards & Memory Mnemonics
        </h2>

        <p className="text-xs text-slate-500">
          Click the card to flip and reveal synonyms, antonyms, mnemonics, and example sentences.
        </p>
      </div>

      {/* Interactive Card */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="glass-panel min-h-[320px] p-8 rounded-3xl border border-slate-200 shadow-xl cursor-pointer flex flex-col justify-between transition-all transform hover:scale-[1.01] relative overflow-hidden"
      >
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="px-2.5 py-0.5 rounded bg-sky-100 border border-sky-200 font-bold uppercase tracking-wider text-sky-600">
            {currentWord.type === 'Synonym' || currentWord.type === 'Antonym' ? 'Vocab Word' : currentWord.type}
          </span>
          <span className="flex items-center space-x-1 text-slate-500">
            <RotateCw className="w-3.5 h-3.5" />
            <span>Click to Flip Card</span>
          </span>
        </div>

        {!isFlipped ? (
          /* Card Front */
          <div className="my-auto text-center space-y-3">
            <h1 className="text-4xl font-black text-slate-800 tracking-wider">{currentWord.word}</h1>
            <p className="text-sm font-medium text-slate-500 max-w-md mx-auto">{currentWord.meaning}</p>
          </div>
        ) : (
          /* Card Back */
          <div className="my-auto space-y-4">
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

        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pt-4 border-t border-slate-200">
          <span>Word {currentIndex + 1} of {VOCAB_ITEMS.length}</span>
          <span className="text-sky-400">{isFlipped ? 'Showing Back' : 'Showing Front'}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-2 border border-slate-200 shadow-sm disabled:opacity-50"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Word</span>
        </button>

        <button
          onClick={handleNext}
          className="px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs flex items-center space-x-2 shadow-md shadow-sky-500/20"
        >
          <span>Next Word</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
