import React, { useState, useEffect } from 'react';
import { 
  Plane, 
  BookOpen, 
  Target, 
  ShieldCheck, 
  Sparkles, 
  FileText, 
  Video, 
  Volume2, 
  VolumeX, 
  Award, 
  Download, 
  Upload,
  Library
} from 'lucide-react';
import { exportUserDataAsJSON, importUserDataFromJSON } from '../utils/storage';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  masteredCount: number;
  totalTopicsCount: number;
  isAudioMuted: boolean;
  setIsAudioMuted: (muted: boolean) => void;
  onRefreshData: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  masteredCount,
  totalTopicsCount,
  isAudioMuted,
  setIsAudioMuted,
  onRefreshData,
}) => {
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [importJsonText, setImportJsonText] = useState('');

  // Calculate Rank based on mastery progress
  const percentage = Math.round((masteredCount / Math.max(1, totalTopicsCount)) * 100);
  let rankTitle = 'Flight Cadet';
  let rankBadgeColor = 'text-slate-500 bg-slate-100 border-slate-200';

  if (percentage >= 80) {
    rankTitle = 'Group Captain Dhruv';
    rankBadgeColor = 'text-amber-700 bg-amber-50 border-amber-200';
  } else if (percentage >= 60) {
    rankTitle = 'Wing Commander Dhruv';
    rankBadgeColor = 'text-sky-700 bg-sky-50 border-sky-200';
  } else if (percentage >= 40) {
    rankTitle = 'Squadron Leader Dhruv';
    rankBadgeColor = 'text-indigo-700 bg-indigo-50 border-indigo-200';
  } else if (percentage >= 20) {
    rankTitle = 'Flight Lieutenant Dhruv';
    rankBadgeColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
  } else if (percentage > 0) {
    rankTitle = 'Flying Officer Dhruv';
    rankBadgeColor = 'text-blue-700 bg-blue-50 border-blue-200';
  }

  useEffect(() => {
    if (showBackupModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [showBackupModal]);

  const handleExport = () => {
    const json = exportUserDataAsJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Mission_AFCAT_Dhruv_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSubmit = () => {
    if (importUserDataFromJSON(importJsonText)) {
      alert('Progress restored successfully!');
      onRefreshData();
      setShowBackupModal(false);
      setImportJsonText('');
    } else {
      alert('Failed to import data. Please check the JSON format.');
    }
  };

  const navItems = [
    { id: 'academy', label: 'Zero-to-Hero Academy', icon: BookOpen },
    { id: 'practice', label: 'Practice & Mock Tests', icon: Target },
    { id: 'defence', label: 'IAF Defence Vault', icon: ShieldCheck },
    { id: 'vocab', label: 'Vocab Flashcards', icon: Sparkles },
    { id: 'formulas', label: 'Formula Cheatsheet', icon: FileText },
    { id: 'videos', label: '1-Shot Lectures', icon: Video },
    { id: 'books', label: 'Best Books', icon: Library },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-200/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo & Rank */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('academy')}>
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 p-0.5 shadow-lg shadow-sky-500/20">
              <div className="w-full h-full bg-[#080c14] rounded-[10px] flex items-center justify-center">
                <Plane className="w-5 h-5 sm:w-6 sm:h-6 text-sky-400 transform -rotate-45" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-display font-extrabold text-sm sm:text-lg tracking-wider text-slate-800 whitespace-nowrap">
                  MISSION <span className="text-sky-600">AFCAT</span> 2026
                </span>
              </div>
              <div className="flex items-center space-x-1.5 mt-1">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span className={`text-[10px] font-bold px-2.5 py-0.5 leading-tight rounded-full border ${rankBadgeColor}`}>
                  {rankTitle}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation is handled by the sub-bar below */}

          {/* Backup Button */}
          <div className="flex items-center ml-2">
            <button
              onClick={() => setShowBackupModal(true)}
              title="Backup / Restore Progress"
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors flex items-center space-x-2 text-xs shadow-sm"
            >
              <Download className="w-4 h-4 text-sky-600" />
              <span className="hidden sm:inline font-medium">Backup</span>
            </button>
          </div>
        </div>

        {/* Navigation Sub-bar (All Screens) */}
        <div className="flex items-center space-x-2 overflow-x-auto py-3 border-t border-slate-200 no-scrollbar px-4 sm:px-6 max-w-7xl mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Backup / Restore Modal */}
      {showBackupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center space-x-2">
              <Download className="w-5 h-5 text-sky-600" />
              <span>Backup & Restore Progress</span>
            </h3>
            <p className="text-xs text-slate-600 mb-4">
              Dhruv's progress is auto-saved in your browser. You can also download a copy or paste JSON data below to restore.
            </p>

            <div className="flex space-x-3 mb-6">
              <button
                onClick={handleExport}
                className="flex-1 py-2.5 px-4 bg-sky-500 hover:bg-sky-400 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 transition-colors shadow-sm shadow-sky-500/20"
              >
                <Download className="w-4 h-4" />
                <span>Export Progress JSON</span>
              </button>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <label className="block text-xs font-bold text-slate-700 mb-2">Import JSON Data:</label>
              <textarea
                value={importJsonText}
                onChange={(e) => setImportJsonText(e.target.value)}
                placeholder="Paste backup JSON string here..."
                rows={4}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-none focus:border-sky-500 font-mono mb-3 shadow-inner"
              />
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setShowBackupModal(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-200 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={handleImportSubmit}
                  disabled={!importJsonText.trim()}
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white text-xs font-bold rounded-lg flex items-center space-x-1.5 shadow-sm shadow-emerald-500/20"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Restore</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
