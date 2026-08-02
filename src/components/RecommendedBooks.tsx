import React from 'react';
import { Library, Star, CheckCircle, BookMarked } from 'lucide-react';
import { RECOMMENDED_BOOKS } from '../data/booksData';

export const RecommendedBooks: React.FC = () => {
  return (
    <div className="space-y-6">
      
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-100 border border-purple-300 text-purple-700 text-xs font-semibold">
          <Library className="w-3.5 h-3.5 text-purple-600" />
          <span>AFCAT TOP-RECOMMENDED STUDY BOOKS & CHAPTER GUIDE</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
          Best Books for AFCAT Preparation
        </h2>

        <p className="text-xs sm:text-sm text-slate-500">
          Selected high-impact textbooks with exact chapter priority callouts for maximum return on investment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {RECOMMENDED_BOOKS.map((book) => (
          <div key={book.id} className="p-6 rounded-3xl glass-panel border border-slate-200 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-base text-slate-800">{book.title}</h3>
                <p className="text-xs text-slate-500">Author: {book.author}</p>
              </div>
              <div className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-amber-100 border border-amber-300 text-amber-700 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{book.rating}</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              <span className="font-bold text-sky-400">Why Essential:</span> {book.whyEssential}
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 mt-4">
              <span className="text-[11px] font-bold text-purple-600 uppercase tracking-wider block">Must-Read Chapters:</span>
              {book.mustReadChapters.map((ch, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs text-slate-600">
                  <CheckCircle className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                  <span>{ch}</span>
                </div>
              ))}
            </div>

            <div className="text-xs text-slate-500 italic">
              Strategy: {book.studyStrategy}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
