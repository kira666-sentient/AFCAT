import React from 'react';
import { Video, PlayCircle, ExternalLink, Sparkles } from 'lucide-react';
import { VIDEO_LECTURES } from '../data/videoLecturesData';

export const VideoRoom: React.FC = () => {
  return (
    <div className="space-y-6">
      
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-100 border border-rose-300 text-rose-700 text-xs font-semibold">
          <Video className="w-3.5 h-3.5 text-rose-600" />
          <span>CURATED AFCAT 1-SHOT LECTURES & MARATHONS</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
          AFCAT Masterclass Video Library
        </h2>

        <p className="text-xs sm:text-sm text-slate-500">
          Handpicked top-rated one-shot video marathons covering complete English, Math, Defence GK, and Reasoning for AFCAT.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {VIDEO_LECTURES.map((lecture) => (
          <div key={lecture.id} className="p-6 rounded-3xl glass-panel border border-slate-200 space-y-4">
            <div className="flex items-start justify-between">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-rose-100 text-rose-700 border border-rose-300">
                {lecture.tag}
              </span>
              <span className="text-xs text-slate-500 font-mono">{lecture.duration}</span>
            </div>

            <div>
              <h3 className="font-bold text-base text-slate-800">{lecture.title}</h3>
              <p className="text-xs text-slate-500 mt-1">Channel: {lecture.channelName}</p>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">{lecture.description}</p>

            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(lecture.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-2 transition-all"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Watch Lecture on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>

    </div>
  );
};
