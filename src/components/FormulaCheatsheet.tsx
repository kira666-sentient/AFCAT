import React from 'react';
import { Zap, Calculator, BookOpen, Compass, Ruler, Flame } from 'lucide-react';
import katex from 'katex';

const MathRender = ({ math, block = false }: { math: string; block?: boolean }) => {
  const html = katex.renderToString(math, { displayMode: block, throwOnError: false });
  return <span className={block ? "block text-center my-2" : "inline"} dangerouslySetInnerHTML={{ __html: html }} />;
};

export const FormulaCheatsheet: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-700 text-xs font-semibold">
          <Zap className="w-3.5 h-3.5 text-amber-600" />
          <span>AFCAT ZERO-TO-HERO CHEATSHEET</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
          The Ultimate Formula Vault
        </h2>
        <p className="text-sm text-slate-500">
          Every mathematical formula and grammatical golden rule you need to ace the exam, fully updated.
        </p>
      </div>

      {/* Math - Arithmetic & Algebra */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 space-y-5">
        <h3 className="text-lg font-bold text-sky-600 flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Calculator className="w-5 h-5" />
          <span>Arithmetic & Algebra</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Percentage & Profit/Loss</h4>
            <p className="text-slate-600">Successive Change: <MathRender math={String.raw`A + B + \frac{AB}{100}`} /></p>
            <p className="text-slate-600">Profit %: <MathRender math={String.raw`\frac{SP - CP}{CP} \times 100`} /></p>
            <p className="text-slate-600">Discount %: <MathRender math={String.raw`\frac{MP - SP}{MP} \times 100`} /></p>
            <p className="text-slate-600 text-xs italic text-amber-600">Note: Discount is ALWAYS on Marked Price (MP).</p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Simple & Compound Interest</h4>
            <p className="text-slate-600">SI Formula: <MathRender math={String.raw`SI = \frac{P \times R \times T}{100}`} /></p>
            <p className="text-slate-600">Amount (CI): <MathRender math={String.raw`A = P \left(1 + \frac{R}{100}\right)^T`} /></p>
            <p className="text-slate-600">Diff (2 years): <MathRender math={String.raw`CI - SI = P \left(\frac{R}{100}\right)^2`} /></p>
            <p className="text-slate-600">Diff (3 years): <MathRender math={String.raw`P \left(\frac{R}{100}\right)^2 \left(\frac{300+R}{100}\right)`} /></p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Time, Speed & Distance</h4>
            <p className="text-slate-600">km/h to m/s: <MathRender math={String.raw`\times \frac{5}{18}`} /></p>
            <p className="text-slate-600">Average Speed: <MathRender math={String.raw`\frac{2xy}{x+y}`} /> (for equal distances)</p>
            <p className="text-slate-600">Relative Speed: <MathRender math={String.raw`S_1 \pm S_2`} /> (+ opposite, - same dir)</p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Time & Work (Chain Rule)</h4>
            <p className="text-slate-600">Combined (A+B): <MathRender math={String.raw`\frac{A \times B}{A + B}`} /></p>
            <p className="text-slate-600">MDH Rule: <MathRender math={String.raw`\frac{M_1 D_1 H_1}{W_1} = \frac{M_2 D_2 H_2}{W_2}`} /></p>
          </div>
        </div>
      </div>

      {/* Math - Geometry & Mensuration */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 space-y-5">
        <h3 className="text-lg font-bold text-emerald-600 flex items-center space-x-2 border-b border-slate-100 pb-3">
          <Ruler className="w-5 h-5" />
          <span>Mensuration & Geometry (2D/3D)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-2">
            <h4 className="font-bold text-slate-800">Cylinder</h4>
            <p className="text-slate-600">Volume: <MathRender math={String.raw`\pi r^2 h`} /></p>
            <p className="text-slate-600">CSA: <MathRender math={String.raw`2\pi r h`} /></p>
            <p className="text-slate-600">TSA: <MathRender math={String.raw`2\pi r(r + h)`} /></p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-2">
            <h4 className="font-bold text-slate-800">Cone</h4>
            <p className="text-slate-600">Volume: <MathRender math={String.raw`\frac{1}{3} \pi r^2 h`} /></p>
            <p className="text-slate-600">Slant ($l$): <MathRender math={String.raw`\sqrt{r^2 + h^2}`} /></p>
            <p className="text-slate-600">TSA: <MathRender math={String.raw`\pi r(l + r)`} /></p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-2">
            <h4 className="font-bold text-slate-800">Sphere & Hemi</h4>
            <p className="text-slate-600">Sphere Vol: <MathRender math={String.raw`\frac{4}{3}\pi r^3`} /></p>
            <p className="text-slate-600">Hemi Vol: <MathRender math={String.raw`\frac{2}{3}\pi r^3`} /></p>
            <p className="text-slate-600">Hemi TSA: <MathRender math={String.raw`3\pi r^2`} /></p>
          </div>
        </div>
      </div>

      {/* English Rules Section */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 space-y-5">
        <h3 className="text-lg font-bold text-indigo-600 flex items-center space-x-2 border-b border-slate-100 pb-3">
          <BookOpen className="w-5 h-5" />
          <span>English Grammar Golden Rules</span>
        </h3>

        <div className="space-y-4 text-sm">
          <div className="p-5 rounded-2xl bg-white border border-indigo-100 shadow-sm">
            <h4 className="font-bold text-indigo-700 mb-2">Rule 1: "One of the" / "Either of" / "Neither of"</h4>
            <p className="text-slate-600 mb-2">Always followed by a <span className="font-bold text-rose-500 underline decoration-rose-200 underline-offset-4">Plural Noun</span> and a <span className="font-bold text-emerald-600 underline decoration-emerald-200 underline-offset-4">Singular Verb</span>.</p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs">
              <span className="text-red-500 font-medium">❌ Incorrect:</span> One of the boy are playing.<br/>
              <span className="text-emerald-600 font-medium">✅ Correct:</span> One of the <span className="font-bold">boys is</span> playing.
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-indigo-100 shadow-sm">
            <h4 className="font-bold text-indigo-700 mb-2">Rule 2: The "As well as" Subject Trap</h4>
            <p className="text-slate-600 mb-2">When subjects are joined by <i>as well as, along with, together with, besides</i>, the verb agrees with the <span className="font-bold text-indigo-500">FIRST subject</span>.</p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs">
              <span className="text-emerald-600 font-medium">✅ Correct:</span> <span className="font-bold underline">The captain</span> along with the soldiers <span className="font-bold text-emerald-600">was</span> killed in action.
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-indigo-100 shadow-sm">
            <h4 className="font-bold text-indigo-700 mb-2">Rule 3: Conditionals (The Subjunctive Mood)</h4>
            <p className="text-slate-600 mb-2">For impossible/hypothetical situations, always use <span className="font-bold text-rose-500">"were"</span> for all subjects.</p>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs">
              <span className="text-emerald-600 font-medium">✅ Correct:</span> If I <span className="font-bold text-emerald-600">were</span> a bird, I would fly to the academy.
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
