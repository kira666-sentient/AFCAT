import React from 'react';
import { FileText, Zap, Calculator, BookOpen, BrainCircuit } from 'lucide-react';

export const FormulaCheatsheet: React.FC = () => {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-700 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5 text-amber-600" />
          <span>LAST-MINUTE HIGH-YIELD REVISION</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
          AFCAT Formula & Golden Rules Cheatsheet
        </h2>

        <p className="text-xs sm:text-sm text-slate-500">
          Essential shortcut formulas and grammar rules for rapid 10-minute revision before exam day.
        </p>
      </div>

      {/* Math Formulas Section */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 space-y-4">
        <h3 className="text-base font-bold text-amber-400 flex items-center space-x-2">
          <Calculator className="w-5 h-5" />
          <span>Mathematics Shortcut Formulas</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
            <h4 className="font-bold text-sky-700">1. Time & Work</h4>
            <p className="text-slate-600">Combined time for 2 workers: <span className="font-mono font-bold text-amber-700">T = (A × B) / (A + B)</span></p>
            <p className="text-slate-600">Chain Rule: <span className="font-mono font-bold text-amber-700">M1 × D1 × H1 / W1 = M2 × D2 × H2 / W2</span></p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
            <h4 className="font-bold text-sky-700">2. Speed, Distance & Trains</h4>
            <p className="text-slate-600">km/h to m/s: <span className="font-mono font-bold text-amber-700">Multiply by 5 / 18</span></p>
            <p className="text-slate-600">Relative speed (Same direction): <span className="font-mono font-bold text-amber-700">S1 - S2</span></p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
            <h4 className="font-bold text-sky-700">3. Simple & Compound Interest</h4>
            <p className="text-slate-600">2-Year Difference (CI - SI): <span className="font-mono font-bold text-amber-700">D = P × (R / 100)²</span></p>
            <p className="text-slate-600">Simple Interest: <span className="font-mono font-bold text-amber-700">SI = (P × R × T) / 100</span></p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
            <h4 className="font-bold text-sky-700">4. Successive Percentage & Discount</h4>
            <p className="text-slate-600">Successive Change: <span className="font-mono font-bold text-amber-700">A + B + (A × B) / 100</span></p>
          </div>
        </div>
      </div>

      {/* English Rules Section */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 space-y-4">
        <h3 className="text-base font-bold text-sky-400 flex items-center space-x-2">
          <BookOpen className="w-5 h-5" />
          <span>English Grammar Golden Rules</span>
        </h3>

        <div className="space-y-3 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
            <span className="font-bold text-sky-700">Rule 1: "One of the" + Plural Noun + Singular Verb</span>
            <p className="text-slate-600">Example: One of my pilots <span className="text-emerald-600 font-bold">is</span> staying at AFS Ambala.</p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1">
            <span className="font-bold text-sky-700">Rule 2: "As well as", "Along with", "Together with"</span>
            <p className="text-slate-600">Verb agrees with the FIRST subject! Example: The captain along with his officers <span className="text-emerald-600 font-bold">was</span> commended.</p>
          </div>
        </div>
      </div>

    </div>
  );
};
