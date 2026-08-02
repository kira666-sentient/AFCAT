import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  BookOpen, 
  Calculator, 
  Shield, 
  BrainCircuit, 
  CheckCircle2, 
  Clock, 
  BookMarked, 
  PlayCircle, 
  ChevronRight, 
  Sparkles, 
  Lightbulb, 
  Award,
  X,
  FileCheck
} from 'lucide-react';
import { SubjectId, TopicContent, TopicStatus } from '../types';
import { SUBJECTS_CONFIG, SYLLABUS_TOPICS } from '../data/syllabusMasterData';

interface ConceptAcademyProps {
  completedTopics: Record<string, TopicStatus>;
  onUpdateTopicStatus: (topicId: string, status: TopicStatus) => void;
  initialSubject?: SubjectId;
}

export const ConceptAcademy: React.FC<ConceptAcademyProps> = ({
  completedTopics,
  onUpdateTopicStatus,
  initialSubject = 'english',
}) => {
  const [activeSubject, setActiveSubject] = useState<SubjectId>(initialSubject);
  const [selectedTopic, setSelectedTopic] = useState<TopicContent | null>(null);

  const subjectTopics = SYLLABUS_TOPICS.filter((t) => t.subjectId === activeSubject);

  const getSubjectIcon = (subId: SubjectId) => {
    switch (subId) {
      case 'english': return BookOpen;
      case 'math': return Calculator;
      case 'gk': return Shield;
      case 'reasoning': return BrainCircuit;
    }
  };

  useEffect(() => {
    if (selectedTopic) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedTopic]);

  return (
    <div className="space-y-6">
      
      {/* Subject Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(Object.keys(SUBJECTS_CONFIG) as SubjectId[]).map((subId) => {
          const cfg = SUBJECTS_CONFIG[subId];
          const Icon = getSubjectIcon(subId);
          const isActive = activeSubject === subId;
          
          const topics = SYLLABUS_TOPICS.filter((t) => t.subjectId === subId);
          const masteredCount = topics.filter((t) => completedTopics[t.id] === 'mastered').length;

          return (
            <button
              key={subId}
              onClick={() => setActiveSubject(subId)}
              className={`p-4 rounded-2xl border text-left transition-all duration-200 ${
                isActive
                  ? 'bg-white border-sky-400 shadow-lg shadow-sky-500/10'
                  : 'bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br ${cfg.color} text-white shadow-md`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                  {masteredCount}/{topics.length} Done
                </span>
              </div>
              <h3 className="font-bold text-sm text-slate-800">{cfg.name}</h3>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{cfg.description}</p>
            </button>
          );
        })}
      </div>

      {/* Topics Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center space-x-2">
            <span>{SUBJECTS_CONFIG[activeSubject].name}</span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 border border-sky-200">
              {subjectTopics.length} Zero-to-Hero Modules
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 font-medium">Click any module to open step-by-step theory, formulas, solved examples & video lecture.</p>
        </div>
      </div>

      {/* Topic Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjectTopics.map((topic) => {
          const status = completedTopics[topic.id] || 'not_started';
          const isMastered = status === 'mastered';
          const isInProgress = status === 'in_progress';

          return (
            <div
              key={topic.id}
              onClick={() => setSelectedTopic(topic)}
              className={`p-5 rounded-2xl border bg-white cursor-pointer relative group transition-all shadow-sm hover:shadow-md ${
                isMastered ? 'border-emerald-400 bg-emerald-50/50' : 'border-slate-200 hover:border-sky-300'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${
                  topic.priority.includes('🔥')
                    ? 'bg-amber-100 text-amber-700 border-amber-200'
                    : 'bg-sky-50 text-sky-700 border-sky-200'
                }`}>
                  {topic.priority}
                </span>

                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-medium text-slate-500 flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{topic.estimatedMinutes} mins</span>
                  </span>

                  {isMastered && (
                    <span className="p-1 bg-emerald-100 text-emerald-600 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </div>

              <h3 className="font-bold text-base text-slate-800 group-hover:text-sky-600 transition-colors mb-1.5 flex items-center justify-between">
                <span>{topic.title}</span>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500 transition-transform group-hover:translate-x-1" />
              </h3>

              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                {topic.summary}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                <span className="flex items-center space-x-1.5 truncate max-w-[240px]">
                  <BookMarked className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="truncate">{topic.bookReference}</span>
                </span>

                <span className="text-sky-600 font-semibold flex items-center space-x-1">
                  <PlayCircle className="w-3.5 h-3.5" />
                  <span>Learn & Practice</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Topic Reader Modal */}
      {selectedTopic && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-0.5 rounded border border-sky-200">
                    {SUBJECTS_CONFIG[selectedTopic.subjectId].name}
                  </span>
                  <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {selectedTopic.priority}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-slate-900">{selectedTopic.title}</h2>
              </div>

              <button
                onClick={() => setSelectedTopic(null)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mastery Toggle Button */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center space-x-2">
                <FileCheck className="w-5 h-5 text-sky-600" />
                <span className="text-xs font-bold text-slate-700">Module Mastery Status:</span>
              </div>

              <div className="flex space-x-2">
                {(['not_started', 'in_progress', 'mastered'] as TopicStatus[]).map((st) => {
                  const currentSt = completedTopics[selectedTopic.id] || 'not_started';
                  const isSel = currentSt === st;
                  let label = 'Not Started';
                  if (st === 'in_progress') label = 'In Progress ⏳';
                  if (st === 'mastered') label = 'Mastered ✅';

                  return (
                    <button
                      key={st}
                      onClick={() => onUpdateTopicStatus(selectedTopic.id, st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        isSel
                          ? st === 'mastered'
                            ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                            : 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                          : 'bg-white text-slate-500 border border-slate-200 hover:text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 1: Fundamental Theory Notes */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-sky-600 uppercase tracking-wider flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-sky-500" />
                <span>Zero-to-Hero Fundamental Theory</span>
              </h3>
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2.5">
                {selectedTopic.theoryNotes.map((note, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 flex-shrink-0" />
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Golden Rules & Formula Shortcuts */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-amber-600 uppercase tracking-wider flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Golden Rules & Shortcut Formulas</span>
              </h3>
              <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-2">
                {selectedTopic.goldenRules.map((rule, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-amber-200 text-xs sm:text-sm text-amber-800 font-medium leading-relaxed flex items-start space-x-2 shadow-sm">
                    <Lightbulb className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Solved Examples */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-emerald-600 uppercase tracking-wider flex items-center space-x-2">
                <Award className="w-4 h-4 text-emerald-500" />
                <span>Step-by-Step Solved Examples</span>
              </h3>
              <div className="space-y-3">
                {selectedTopic.solvedExamples.map((ex, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="text-xs sm:text-sm font-bold text-slate-800 flex items-start space-x-2">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[11px]">Ex {idx + 1}</span>
                      <span>{ex.question}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white text-xs text-slate-700 leading-relaxed border-l-2 border-emerald-400 shadow-sm">
                      <div className="font-semibold text-emerald-600 mb-1">Step-by-Step Solution:</div>
                      {ex.solution}
                    </div>
                    {ex.shortcutTip && (
                      <div className="text-[11px] text-amber-700 font-medium bg-amber-50 p-2 rounded-lg border border-amber-200">
                        ⚡ <span className="font-bold">Shortcut Trick:</span> {ex.shortcutTip}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4: Recommended Book & Video */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Book Reference</span>
                <p className="text-xs font-bold text-slate-800 mt-1">{selectedTopic.bookReference}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Video Lecture Title</span>
                <p className="text-xs font-bold text-sky-600 mt-1 flex items-center space-x-1.5">
                  <PlayCircle className="w-3.5 h-3.5" />
                  <span>{selectedTopic.videoTitle}</span>
                </p>
              </div>
            </div>
            
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
