import React, { useState } from 'react';
import { ShieldCheck, Plane, Crosshair, MapPin, Award, Flag, ChevronRight, Sparkles } from 'lucide-react';
import { DEFENCE_KNOWLEDGE_ITEMS } from '../data/defenceSpecialData';

export const DefenceVault: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = ['all', 'Aircraft Fleet', 'Air Commands', 'Missiles & Air Defence', 'Military Exercises', 'IAF Ranks & Structure'];

  const filteredItems = activeCategory === 'all'
    ? DEFENCE_KNOWLEDGE_ITEMS
    : DEFENCE_KNOWLEDGE_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>INDIAN AIR FORCE SPECIAL CAPSULE</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
          IAF Defence Special & Military Knowledge Vault
        </h2>

        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
          High-yield defence facts, fighter fleet specifications, missile ranges, air commands, ranks matrix, and joint military exercises directly tested in AFCAT General Awareness.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            {cat === 'all' ? 'All Defence Capsules' : cat}
          </button>
        ))}
      </div>

      {/* Items Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item) => (
          <div key={item.id} className="p-6 rounded-3xl glass-panel border border-slate-200 space-y-4">
            
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-700 border border-emerald-300 uppercase">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-slate-800 mt-1">{item.title}</h3>
                <p className="text-xs text-slate-500">{item.subtitle}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-2">
              {item.keyFacts.map((fact, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-xs text-slate-600 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                  <span>{fact}</span>
                </div>
              ))}
            </div>

            <div className="text-[11px] font-semibold text-amber-700 bg-amber-50 p-2.5 rounded-xl border border-amber-200 flex items-center space-x-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
              <span>{item.importance}</span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
