import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Target, Clock, CheckCircle2, XCircle, ChevronLeft, ChevronRight, 
  Bookmark, Award, Sparkles, Zap, BarChart2, TrendingUp, TrendingDown, Minus, Flame, BookOpen, Calculator, BrainCircuit, Shield, AlertCircle, CheckSquare, X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question, SubjectId, MockTestResult } from '../types';
import { PRACTICE_QUESTIONS } from '../data/questionsData';
import katex from 'katex';

const renderTextWithMath = (text: string) => {
  if (!text) return null;
  const html = text
    .replace(/\$\$([\s\S]+?)\$\$/g, (match, math) => {
      try { return katex.renderToString(math, { displayMode: true }); } catch { return match; }
    })
    .replace(/\$([\s\S]+?)\$/g, (match, math) => {
      try { return katex.renderToString(math, { displayMode: false }); } catch { return match; }
    });
  return <div className="katex-render-wrapper inline" dangerouslySetInnerHTML={{ __html: html }} />;
};

interface PracticeEngineProps {
  onSaveMockResult: (result: MockTestResult) => void;
}

export const PracticeEngine: React.FC<PracticeEngineProps> = ({ onSaveMockResult }) => {
  const [isTestActive, setIsTestActive] = useState(false);
  const [testMode, setTestMode] = useState<SubjectId | 'all'>('all');
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>({});
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState(120 * 60);
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [testResult, setTestResult] = useState<MockTestResult | null>(null);
  const [showResultCard, setShowResultCard] = useState(false);

  const questionsRef = useRef<Question[]>([]);
  const userAnswersRef = useRef<Record<string, number>>({});
  const testModeRef = useRef<SubjectId | 'all'>('all');
  const timeRef = useRef(0);

  questionsRef.current = questions;
  userAnswersRef.current = userAnswers;
  testModeRef.current = testMode;
  timeRef.current = timeRemainingSeconds;

  useEffect(() => {
    if (isTestActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isTestActive]);

  const startTest = (filter: SubjectId | 'all') => {
    let qList: Question[] = [];
    if (filter === 'all') {
      const eng = PRACTICE_QUESTIONS.filter(q => q.subjectId === 'english').sort(() => Math.random() - 0.5).slice(0, 30);
      const gk = PRACTICE_QUESTIONS.filter(q => q.subjectId === 'gk').sort(() => Math.random() - 0.5).slice(0, 25);
      const math = PRACTICE_QUESTIONS.filter(q => q.subjectId === 'math').sort(() => Math.random() - 0.5).slice(0, 20);
      const reason = PRACTICE_QUESTIONS.filter(q => q.subjectId === 'reasoning').sort(() => Math.random() - 0.5).slice(0, 25);
      qList = [...eng, ...gk, ...math, ...reason];
    } else {
      qList = PRACTICE_QUESTIONS.filter((q) => q.subjectId === filter);
    }
    qList.sort(() => Math.random() - 0.5);
    setQuestions(qList);
    setCurrentIndex(0);
    setUserAnswers({});
    setMarkedForReview({});
    setTestSubmitted(false);
    setTestResult(null);
    setShowResultCard(false);
    setTestMode(filter);
    setTimeRemainingSeconds(filter === 'all' ? 120 * 60 : 30 * 60);
    setIsTestActive(true);
  };

  const calculateResult = useCallback(() => {
    const qs = questionsRef.current;
    const ans = userAnswersRef.current;
    const mode = testModeRef.current;
    const timeLeft = timeRef.current;

    let correct = 0, incorrect = 0, unattempted = 0;
    const subjectBreakdown: Record<SubjectId, { correct: number; total: number }> = {
      english: { correct: 0, total: 0 }, math: { correct: 0, total: 0 },
      gk: { correct: 0, total: 0 }, reasoning: { correct: 0, total: 0 },
    };

    qs.forEach((q) => {
      subjectBreakdown[q.subjectId].total += 1;
      const selected = ans[q.id];
      if (selected === undefined) { unattempted += 1; }
      else if (selected === q.correctOptionIndex) { correct += 1; subjectBreakdown[q.subjectId].correct += 1; }
      else { incorrect += 1; }
    });

    const score = correct * 3 - incorrect * 1;
    const totalMarks = qs.length * 3;
    const accuracy = (correct + incorrect) > 0 ? Math.round((correct / (correct + incorrect)) * 100) : 0;
    const totalTime = mode === 'all' ? 120 * 60 : 30 * 60;

    const result: MockTestResult = {
      id: `test-${Date.now()}`, date: new Date().toISOString().split('T')[0],
      score, totalMarks, correctCount: correct, incorrectCount: incorrect,
      unattemptedCount: unattempted, accuracy, timeSpentSeconds: totalTime - timeLeft,
      subjectBreakdown,
    };
    return result;
  }, []);

  const handleSubmitTest = useCallback(() => {
    setTestSubmitted(true);
    const result = calculateResult();
    setTestResult(result);
    setShowResultCard(true);
    onSaveMockResult(result);
    if (result.accuracy >= 60) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }
  }, [calculateResult, onSaveMockResult]);

  useEffect(() => {
    if (!isTestActive || testSubmitted) return;
    const timer = setInterval(() => {
      setTimeRemainingSeconds((prev) => {
        if (prev <= 1) { clearInterval(timer); handleSubmitTest(); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isTestActive, testSubmitted, handleSubmitTest]);

  const handleSelectOption = (optionIndex: number) => {
    if (testSubmitted) return;
    const currentQ = questions[currentIndex];
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: optionIndex }));
  };

  const toggleMarkForReview = () => {
    const currentQ = questions[currentIndex];
    setMarkedForReview((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }));
  };

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const getSubjectQuestionCount = (subId: SubjectId) => PRACTICE_QUESTIONS.filter(q => q.subjectId === subId).length;

  if (!isTestActive) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-100 rounded-full blur-3xl opacity-50 pointer-events-none -mr-20 -mt-20" />
          <div className="relative z-10 flex flex-col items-start space-y-4">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold tracking-wider">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>AFCAT MOCK TEST & PRACTICE ENGINE (+3 / -1 MARKING)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800">Simulate Real Computer-Based Test (CBT)</h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
              Practice under timed conditions with the exact AFCAT marking scheme: <span className="text-emerald-600 font-bold">+3</span> correct, <span className="text-rose-600 font-bold">-1</span> incorrect, <span className="text-slate-500">0</span> unattempted. Questions are shuffled each attempt.
            </p>
            <div className="pt-2">
              <button onClick={() => startTest('all')}
                className="px-6 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-extrabold rounded-xl text-xs sm:text-sm tracking-wide uppercase shadow-lg shadow-amber-500/25 flex items-center space-x-2 transition-all transform hover:-translate-y-0.5">
                <Award className="w-4 h-4" />
                <span>Launch Full Mock Test ({PRACTICE_QUESTIONS.length} Qs · 120 Mins)</span>
              </button>
            </div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-800 pt-2 flex items-center space-x-2">
          <Target className="w-5 h-5 text-sky-600" /><span>Subject-Wise Micro Drills</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {([
            { id: 'english' as SubjectId, name: 'English', icon: BookOpen, color: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-200' },
            { id: 'math' as SubjectId, name: 'Mathematics', icon: Calculator, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
            { id: 'reasoning' as SubjectId, name: 'Reasoning', icon: BrainCircuit, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
            { id: 'gk' as SubjectId, name: 'General Awareness', icon: Shield, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
          ]).map((sub) => (
            <div key={sub.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2.5 rounded-xl ${sub.bg} ${sub.color}`}>
                  <sub.icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{getSubjectQuestionCount(sub.id)} Qs</span>
              </div>
              <h4 className="font-bold text-slate-800 text-sm mb-1">{sub.name}</h4>
              <p className="text-[11px] text-slate-500 mb-4">Focus entirely on {sub.name.toLowerCase()} speed.</p>
              <button onClick={() => startTest(sub.id)}
                className={`w-full py-2.5 rounded-lg text-xs font-bold transition-colors border ${sub.bg} ${sub.color} ${sub.border} hover:bg-white`}>
                Start {sub.name} Drill
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (showResultCard && testResult) {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md">
        <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xl animate-fade-in relative">
          <button onClick={() => { setIsTestActive(false); setShowResultCard(false); }} className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 rounded-xl transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-sky-100 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-sky-200">
              <Award className="w-8 h-8 text-sky-600" />
            </div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Mission Accomplished</h2>
            <p className="text-sm text-slate-500 mt-1 font-medium">AFCAT CBT Simulation Completed</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Total Score</div>
              <div className="text-3xl font-black text-slate-800">{testResult.score} <span className="text-sm text-slate-400">/ {testResult.totalMarks}</span></div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Accuracy</div>
              <div className="text-3xl font-black text-sky-600">{testResult.accuracy}%</div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={() => setShowResultCard(false)} className="flex-1 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm shadow-md transition-colors">Review Answers & Solutions</button>
            <button onClick={() => { setIsTestActive(false); setShowResultCard(false); }} className="flex-1 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm shadow-md transition-colors">Exit to Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  if (!currentQ) return null;
  const selectedAns = userAnswers[currentQ.id];

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-slate-50">
      <div className="h-14 sm:h-16 bg-white border-b border-slate-200 px-4 flex items-center justify-between shadow-sm z-10 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center border border-red-200">
            <AlertCircle className="w-4 h-4 text-red-600" />
          </div>
          <div className="hidden sm:block">
            <h3 className="font-bold text-sm text-slate-800">CBT Mock Environment</h3>
            <p className="text-[10px] text-slate-500">Do not refresh or close this page.</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            <Clock className="w-4 h-4 text-slate-600" />
            <span className={`font-mono font-bold text-sm ${timeRemainingSeconds < 300 ? 'text-red-500 animate-pulse' : 'text-slate-800'}`}>{formatTime(timeRemainingSeconds)}</span>
          </div>
          <button onClick={() => { if(window.confirm('Are you sure you want to exit? Your progress will be lost.')) setIsTestActive(false); }} className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row">
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col">
          <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <span className="px-2.5 py-1 rounded bg-sky-100 text-sky-700 text-xs font-bold border border-sky-200 uppercase">{currentQ.subjectId}</span>
              <div className="flex items-center space-x-3 text-xs font-semibold">
                <span className="text-emerald-600 flex items-center"><CheckCircle2 className="w-3.5 h-3.5 mr-1"/> +3</span>
                <span className="text-red-600 flex items-center"><XCircle className="w-3.5 h-3.5 mr-1"/> -1</span>
              </div>
            </div>
            {testSubmitted && (
                <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-indigo-50/50 border border-indigo-100 animate-fade-in">
                  <h4 className="flex items-center space-x-2 text-indigo-700 font-bold mb-3">
                    <Sparkles className="w-5 h-5" />
                    <span>Official Solution & Shortcut</span>
                  </h4>
                  <div className="text-sm text-indigo-900/80 leading-relaxed">
                    {renderTextWithMath(currentQ.explanation)}
                  </div>
                </div>
              )}
            <div className="flex-1">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 leading-relaxed mb-8">
                <span className="text-slate-400 mr-2">Q{currentIndex + 1}.</span> {renderTextWithMath(currentQ.questionText)}
              </h3>
              <div className="space-y-3 mb-8">
                {currentQ.options.map((opt, i) => {
                  const isSelected = selectedAns === i;
                  let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all flex items-center space-x-3 text-sm ";
                  if (testSubmitted) {
                    const isCorrect = currentQ.correctOptionIndex === i;
                    if (isCorrect) btnClass += "border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm";
                    else if (isSelected && !isCorrect) btnClass += "border-red-500 bg-red-50 text-red-900";
                    else btnClass += "border-slate-200 bg-white text-slate-700 opacity-60";
                  } else {
                    if (isSelected) btnClass += "border-sky-500 bg-sky-50 text-sky-900 shadow-sm";
                    else btnClass += "border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-slate-50";
                  }
                  return (
                    <button key={i} disabled={testSubmitted} onClick={() => handleSelectOption(i)} className={btnClass}>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected && !testSubmitted ? 'border-sky-500 bg-sky-500 text-white' : testSubmitted && currentQ.correctOptionIndex === i ? 'border-emerald-500 bg-emerald-500 text-white' : testSubmitted && isSelected ? 'border-red-500 bg-red-500 text-white' : 'border-slate-300 text-slate-500'}`}>
                        <span className="text-[10px] font-bold">{String.fromCharCode(65 + i)}</span>
                      </div>
                      <div className="font-medium leading-relaxed">{renderTextWithMath(opt)}</div>
                    </button>
                  );
                })}
              </div>
              
              {testSubmitted && (
                <div className="p-5 sm:p-6 rounded-2xl bg-indigo-50 border border-indigo-100 animate-fade-in mb-8">
                  <h4 className="flex items-center space-x-2 text-indigo-700 font-bold mb-3">
                    <Sparkles className="w-5 h-5" />
                    <span>Official Solution & Shortcut</span>
                  </h4>
                  <div className="text-sm text-indigo-900 leading-relaxed">
                    {renderTextWithMath(currentQ.explanation)}
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between pt-8 border-t border-slate-200">
              <button onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))} disabled={currentIndex === 0} className="px-4 py-2 rounded-xl bg-slate-100 disabled:opacity-40 text-slate-600 text-xs font-bold flex items-center space-x-1">
                <ChevronLeft className="w-4 h-4" /><span>Previous</span>
              </button>
              <button onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))} disabled={currentIndex === questions.length - 1} className="px-5 py-2 rounded-xl bg-sky-500 disabled:opacity-40 hover:bg-sky-600 text-white text-xs font-bold flex items-center space-x-1">
                <span>Next</span><ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-80 bg-white border-l border-slate-200 flex flex-col">
          <div className="p-4 border-b border-slate-200 flex-1 overflow-y-auto">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-4">Question Palette</h4>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                let bg = 'bg-slate-100 border border-slate-200 text-slate-600';
                if (idx === currentIndex) bg = "ring-2 ring-sky-500 ring-offset-2 ring-offset-white border-sky-500";
                else if (userAnswers[q.id] !== undefined) bg = 'bg-emerald-500 text-white border-emerald-600';
                else if (markedForReview[q.id]) bg = 'bg-amber-500 text-white border-amber-600';
                return (
                  <button key={q.id} onClick={() => setCurrentIndex(idx)} className={`w-full aspect-square rounded-md text-xs font-bold flex items-center justify-center transition-all ${bg}`}>{idx + 1}</button>
                );
              })}
            </div>
          </div>
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            {!testSubmitted ? (
              <button onClick={handleSubmitTest} className="w-full py-3 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-red-500/25 flex items-center justify-center space-x-2">
                <CheckSquare className="w-4 h-4" /><span>Submit Exam Now</span>
              </button>
            ) : (
              <button onClick={() => setIsTestActive(false)} className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm transition-colors">Exit to Dashboard</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
