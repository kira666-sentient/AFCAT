import React, { useState, useRef, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ConceptAcademy } from './components/ConceptAcademy';
import { PracticeEngine } from './components/PracticeEngine';
import { DefenceVault } from './components/DefenceVault';
import { VocabDeck } from './components/VocabDeck';
import { FormulaCheatsheet } from './components/FormulaCheatsheet';
import { VideoRoom } from './components/VideoRoom';
import { RecommendedBooks } from './components/RecommendedBooks';

import { SubjectId, TopicStatus, MockTestResult, UserProgress, VocabSRSData } from './types';
import { SYLLABUS_TOPICS } from './data/syllabusMasterData';
import { loadUserProgress, saveUserProgress, updateTopicStatusInStorage, saveMockTestResultInStorage } from './utils/storage';

export function App() {
  const [userProgress, setUserProgress] = useState<UserProgress>(loadUserProgress());
  const [activeTab, setActiveTab] = useState<string>('academy');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('english');

  const masteredCount = Object.values(userProgress.completedTopics).filter((s) => s === 'mastered').length;
  const totalTopicsCount = SYLLABUS_TOPICS.length;

  const handleUpdateTopicStatus = (topicId: string, status: TopicStatus) => {
    const updated = updateTopicStatusInStorage(topicId, status);
    setUserProgress(updated);
  };

  const handleSaveMockResult = (result: MockTestResult) => {
    const updated = saveMockTestResultInStorage(result);
    setUserProgress(updated);
  };

  const handleUpdateSRS = (vocabId: string, srsData: VocabSRSData) => {
    setUserProgress(prev => {
      const updated = {
        ...prev,
        vocabSRS: {
          ...prev.vocabSRS,
          [vocabId]: srsData
        }
      };
      saveUserProgress(updated);
      return updated;
    });
  };

  const handleStartStudy = (subjectId: SubjectId) => {
    setSelectedSubject(subjectId);
    setActiveTab('academy');
  };

  const handleRefreshData = () => {
    setUserProgress(loadUserProgress());
  };

  const setIsAudioMuted = (muted: boolean) => {
    const updated = { ...userProgress, isAudioMuted: muted };
    setUserProgress(updated);
    saveUserProgress(updated);
  };

  // Scroll to top when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <>
      {/* Mobile Blocker */}
      <div className="lg:hidden fixed inset-0 z-[9999] bg-slate-900 text-white flex flex-col items-center justify-center p-8 text-center">
        <div className="text-7xl mb-6">🚫</div>
        <h1 className="text-4xl md:text-5xl font-black mb-4 text-rose-500 tracking-tight">
          GAREEB OPEN ON PC
        </h1>
        <p className="text-slate-400 text-lg">
          This AFCAT Simulator is designed strictly for serious aspirants on desktop and laptop screens.
        </p>
      </div>

      {/* Main App Container */}
      <div className="hidden lg:block min-h-screen relative text-slate-800 flex flex-col selection:bg-sky-200 selection:text-sky-900">
      
      {/* Calm Animated CSS Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-serene-anim">
        {/* Soft overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-slate-50/80" />
      </div>

      {/* Main Content Layer */}
      <div className="relative z-10 flex-grow flex flex-col">
        
        {/* Header Navigation */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          masteredCount={masteredCount}
          totalTopicsCount={totalTopicsCount}
          isAudioMuted={userProgress.isAudioMuted}
          setIsAudioMuted={setIsAudioMuted}
          onRefreshData={handleRefreshData}
        />

        {/* Container Body */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
          
          {/* Hero ONLY on the Academy tab */}
          {activeTab === 'academy' && (
            <>
              <HeroSection
                masteredCount={masteredCount}
                totalTopicsCount={totalTopicsCount}
                completedTopics={userProgress.completedTopics}
                onStartStudy={handleStartStudy}
                onOpenMockTest={() => setActiveTab('practice')}
              />
              <div id="academy-modules">
                <ConceptAcademy
                  completedTopics={userProgress.completedTopics}
                  onUpdateTopicStatus={handleUpdateTopicStatus}
                  initialSubject={selectedSubject}
                />
              </div>
            </>
          )}

          {activeTab === 'practice' && (
            <PracticeEngine onSaveMockResult={handleSaveMockResult} />
          )}

          {activeTab === 'defence' && <DefenceVault />}
          {activeTab === 'vocab' && <VocabDeck vocabSRS={userProgress.vocabSRS || {}} onUpdateSRS={handleUpdateSRS} />}
          {activeTab === 'formulas' && <FormulaCheatsheet />}
          {activeTab === 'videos' && <VideoRoom />}
          {activeTab === 'books' && <RecommendedBooks />}

        </main>

        {/* Footer */}
        <footer className="glass-panel border-t border-slate-200/80 py-6 text-center text-xs text-slate-500 mt-auto">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-slate-700">Mission AFCAT 2026</span>
              <span>— Crafted for Dhruv's Success ✈️</span>
            </div>
            <div className="text-slate-500">
              Exam Date: <span className="text-amber-600 font-bold">August 8th, 2026</span>
            </div>
          </div>
        </footer>

      </div>
    </div>
    </>
  );
}
