'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, PlayCircle, FileText, FileCheck, Lock, Clock, Award } from 'lucide-react';
import { Course } from '../lib/types';
import { contentLibrary } from '../lib/demo-data';
import Certificate from './certificate';

interface ClientPreviewProps {
  courseData: Course;
  onContinue: () => void;
  onBack: () => void;
}

export default function ClientPreview({
  courseData,
  onContinue,
  onBack,
}: ClientPreviewProps) {
  const [selectedModule, setSelectedModule] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);
  const coverStyle = courseData.settings.coverStyle;

  // Theme configuration
  const getTheme = () => {
    if (coverStyle === 'light') {
      return {
        bg: 'bg-slate-50',
        text: 'text-slate-900',
        textMuted: 'text-slate-600',
        textSubtle: 'text-slate-500',
        border: 'border-slate-200',
        cardBg: 'bg-white',
        sidebarBg: 'bg-white',
        progressBg: 'bg-slate-200',
        badgeBg: 'bg-green-50',
        badgeBorder: 'border-green-200',
        badgeText: 'text-green-700',
        animationColor: 'rgba(59, 130, 246, 0.2)',
      };
    } else if (coverStyle === 'professional') {
      return {
        bg: 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900',
        text: 'text-white',
        textMuted: 'text-slate-300',
        textSubtle: 'text-slate-400',
        border: 'border-slate-700',
        cardBg: 'bg-slate-800/50',
        sidebarBg: 'bg-slate-800/80',
        progressBg: 'bg-slate-700',
        badgeBg: 'bg-blue-500/10',
        badgeBorder: 'border-blue-400/30',
        badgeText: 'text-blue-300',
        animationColor: 'rgba(59, 130, 246, 0.3)',
      };
    } else if (coverStyle === 'vibrant') {
      return {
        bg: 'bg-gradient-to-br from-white via-purple-50 to-pink-50',
        text: 'text-slate-900',
        textMuted: 'text-slate-700',
        textSubtle: 'text-slate-600',
        border: 'border-purple-200',
        cardBg: 'bg-white/80',
        sidebarBg: 'bg-white/90',
        progressBg: 'bg-gradient-to-r from-purple-200 to-pink-200',
        badgeBg: 'bg-gradient-to-r from-violet-100 to-purple-100',
        badgeBorder: 'border-purple-300',
        badgeText: 'text-purple-700',
        animationColor: 'rgba(168, 85, 247, 0.25)',
      };
    } else if (coverStyle === 'cinematic') {
      return {
        bg: 'bg-gradient-to-br from-black via-red-950 to-black',
        text: 'text-white',
        textMuted: 'text-red-100',
        textSubtle: 'text-red-200',
        border: 'border-red-900/30',
        cardBg: 'bg-black/70',
        sidebarBg: 'bg-black/85',
        progressBg: 'bg-red-900/40',
        badgeBg: 'bg-red-500/15',
        badgeBorder: 'border-red-500/40',
        badgeText: 'text-red-400',
        animationColor: 'rgba(239, 68, 68, 0.3)',
      };
    } else if (coverStyle === 'arctic') {
      return {
        bg: 'bg-gradient-to-br from-slate-950 via-cyan-950 to-blue-950',
        text: 'text-cyan-50',
        textMuted: 'text-cyan-200',
        textSubtle: 'text-cyan-300',
        border: 'border-cyan-200',
        cardBg: 'bg-slate-950/70',
        sidebarBg: 'bg-white',
        sidebarText: 'text-slate-900',
        sidebarTextMuted: 'text-slate-600',
        progressBg: 'bg-cyan-100',
        badgeBg: 'bg-cyan-500/15',
        badgeBorder: 'border-cyan-400/50',
        badgeText: 'text-cyan-300',
        animationColor: 'rgba(6, 182, 212, 0.35)',
      };
    } else {
      // dark (default)
      return {
        bg: 'bg-black',
        text: 'text-white',
        textMuted: 'text-white/60',
        textSubtle: 'text-white/40',
        border: 'border-white/10',
        cardBg: 'bg-white/5',
        sidebarBg: 'bg-white/5',
        progressBg: 'bg-white/10',
        badgeBg: 'bg-green-500/10',
        badgeBorder: 'border-green-500/30',
        badgeText: 'text-green-300',
        animationColor: 'rgba(168, 85, 247, 0.3)',
      };
    }
  };

  const theme = getTheme();

  const getIcon = (type: string) => {
    switch (type) {
      case 'video':
        return PlayCircle;
      case 'document':
        return FileText;
      default:
        return FileCheck;
    }
  };

  const getContentById = (id: string) => {
    return contentLibrary.find((item) => item.id === id);
  };

  const currentModule = courseData.modules[selectedModule];
  const totalLessons = courseData.modules.reduce((acc, m) => acc + m.contentIds.length, 0);
  const completedLessons = Math.floor(totalLessons * 0.12);

  return (
    <div className={`min-h-screen ${theme.bg} relative overflow-hidden`}>
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-soft-light pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Diagonal data lines */}
      {coverStyle !== 'light' && coverStyle !== 'vibrant' && (
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: '-100%', opacity: 0 }}
              animate={{
                x: '200%',
                opacity: [0, 0.4, 0],
              }}
              transition={{
                duration: 8 + i * 1.5,
                delay: i * 1.2,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute h-px"
              style={{
                top: `${i * 12.5}%`,
                width: '200%',
                transform: 'rotate(-15deg)',
                background: `linear-gradient(90deg, transparent, ${theme.animationColor}, transparent)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Vibrant decorative pattern */}
      {coverStyle === 'vibrant' && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Diagonal flowing lines */}
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="vibrantGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(168, 85, 247)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="rgb(236, 72, 153)" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="vibrantGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgb(236, 72, 153)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="rgb(168, 85, 247)" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            <path d="M-100,50 Q200,100 500,50 T1100,50 L1100,150 Q800,100 500,150 T-100,150 Z" fill="url(#vibrantGrad1)" />
            <path d="M-100,200 Q300,250 600,200 T1200,200 L1200,300 Q900,250 600,300 T-100,300 Z" fill="url(#vibrantGrad2)" />
            <path d="M-100,400 Q250,450 550,400 T1150,400 L1150,500 Q850,450 550,500 T-100,500 Z" fill="url(#vibrantGrad1)" />
            <path d="M-100,600 Q350,650 650,600 T1250,600 L1250,700 Q950,650 650,700 T-100,700 Z" fill="url(#vibrantGrad2)" />
          </svg>
        </div>
      )}

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`px-8 py-6 border-b ${theme.border} backdrop-blur-xl ${theme.cardBg}`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div>
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${theme.badgeBorder} ${theme.badgeBg} mb-2`}>
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className={`text-xs ${theme.badgeText} font-medium`}>Live Preview</span>
              </div>
              <h2 className={`text-2xl font-bold ${theme.text}`}>
                {courseData.title}
              </h2>
            </div>
            <div className="text-right">
              <div className={`text-sm ${theme.textMuted} mb-1`}>Your Progress</div>
              <div className={`text-2xl font-bold ${theme.text}`}>{Math.round((completedLessons / totalLessons) * 100)}%</div>
            </div>
          </div>
        </motion.div>

        {/* Main Course Experience */}
        <div className="flex-1 grid lg:grid-cols-[380px_1fr] max-w-7xl mx-auto w-full">
          {/* Left Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className={`${theme.sidebarBg} backdrop-blur-xl border-r ${theme.border} overflow-y-auto`}
          >
            <div className="p-6">
              {/* Course Stats */}
              <div className={`mb-8 pb-6 border-b ${theme.border}`}>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-sm ${coverStyle === 'arctic' ? 'text-slate-600' : theme.textMuted}`}>Overall Progress</span>
                  <span className={`text-sm font-mono ${coverStyle === 'arctic' ? 'text-slate-900' : theme.text}`}>{completedLessons}/{totalLessons}</span>
                </div>
                <div className={`h-2 ${theme.progressBg} rounded-full overflow-hidden`}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(completedLessons / totalLessons) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full ${coverStyle === 'cinematic' ? 'bg-gradient-to-r from-red-500 to-red-600' : 'bg-gradient-to-r from-accent-400 to-accent-600'}`}
                  />
                </div>
              </div>

              {/* Modules List */}
              <div className="space-y-3">
                {courseData.modules.map((module, moduleIndex) => {
                  const moduleComplete = moduleIndex < 1;
                  const isActive = moduleIndex === selectedModule;

                  return (
                    <motion.button
                      key={module.id}
                      onClick={() => setSelectedModule(moduleIndex)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + moduleIndex * 0.1 }}
                      className={`w-full text-left p-4 rounded-xl transition-all ${
                        isActive
                          ? `${coverStyle === 'arctic' ? 'bg-cyan-50' : theme.cardBg} border-2 ${coverStyle === 'cinematic' ? 'border-red-500' : 'border-accent-400'}`
                          : `${coverStyle === 'arctic' ? 'bg-slate-50' : theme.cardBg} border-2 border-transparent hover:${theme.border}`
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                            moduleComplete
                              ? 'bg-green-500 border-green-400'
                              : isActive
                              ? coverStyle === 'cinematic' ? 'border-red-500' : 'border-accent-400'
                              : `${theme.border}`
                          }`}
                        >
                          {moduleComplete ? (
                            <svg viewBox="0 0 24 24" className={`w-4 h-4 ${coverStyle === 'arctic' ? 'text-white' : theme.text}`} fill="none" stroke="currentColor" strokeWidth="3">
                              <path d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <span className={`text-xs font-bold ${coverStyle === 'arctic' ? 'text-slate-900' : theme.text}`}>{moduleIndex + 1}</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className={`font-semibold ${coverStyle === 'arctic' ? 'text-slate-900' : theme.text} mb-1 text-sm`}>{module.title}</h4>
                          <div className={`flex items-center gap-2 text-xs ${coverStyle === 'arctic' ? 'text-slate-600' : theme.textMuted}`}>
                            <span>{module.contentIds.length} lessons</span>
                            {moduleComplete && (
                              <span className="text-green-400">• Complete</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Content Area */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="overflow-y-auto"
          >
            <div className="p-8 md:p-12">
              {/* Welcome Message */}
              {selectedModule === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mb-8 p-8 rounded-2xl ${theme.cardBg} border ${theme.border} backdrop-blur-xl`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl ${
                      coverStyle === 'light' ? 'bg-blue-100' :
                      coverStyle === 'vibrant' ? 'bg-gradient-to-br from-purple-200 to-pink-200' :
                      coverStyle === 'arctic' ? 'bg-cyan-500/20' :
                      coverStyle === 'cinematic' ? 'bg-red-500/20' :
                      'bg-accent-500/20'
                    } flex items-center justify-center`}>
                      <svg viewBox="0 0 24 24" className={`w-6 h-6 ${
                        coverStyle === 'light' ? 'text-blue-600' :
                        coverStyle === 'vibrant' ? 'text-purple-700' :
                        coverStyle === 'arctic' ? 'text-cyan-300' :
                        coverStyle === 'cinematic' ? 'text-red-400' :
                        'text-accent-400'
                      }`} fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h3 className={`text-xl font-bold ${theme.text}`}>Welcome!</h3>
                  </div>
                  <p className={`${theme.textMuted} leading-relaxed`}>{courseData.welcomeMessage}</p>
                </motion.div>
              )}

              {/* Module Header */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-8"
              >
                <h1 className={`text-4xl font-bold ${theme.text} mb-3`}>
                  {currentModule.title}
                </h1>
                <p className={theme.textMuted}>
                  {currentModule.contentIds.length} lessons in this module
                </p>
              </motion.div>

              {/* Lessons List */}
              <div className="space-y-4">
                {currentModule.contentIds.map((contentId, index) => {
                  const content = getContentById(contentId);
                  if (!content) return null;

                  const Icon = getIcon(content.type);
                  const isCompleted = selectedModule === 0 && index < 2;
                  const isLocked = selectedModule > 0 && index > 0;
                  const isActive = selectedModule === 0 && index === 2;

                  return (
                    <motion.div
                      key={contentId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className={`group relative p-6 rounded-2xl border-2 transition-all ${
                        isActive
                          ? 'bg-accent-500/10 border-accent-400 shadow-[0_0_30px_rgba(168,85,247,0.15)]'
                          : isCompleted
                          ? 'bg-green-500/5 border-green-500/30'
                          : isLocked
                          ? `${theme.cardBg} ${theme.border} opacity-60`
                          : `${theme.cardBg} ${theme.border} hover:${theme.border}`
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                            isCompleted
                              ? 'bg-green-500/20'
                              : isActive
                              ? 'bg-accent-500/20'
                              : isLocked
                              ? `${theme.cardBg}`
                              : `${theme.progressBg}`
                          }`}
                        >
                          {isLocked ? (
                            <Lock size={20} className={theme.textSubtle} />
                          ) : isCompleted ? (
                            <svg viewBox="0 0 24 24" className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <path d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <Icon size={20} className={isActive ? 'text-accent-400' : theme.textMuted} />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <h4 className={`font-semibold ${isActive ? theme.text : theme.text}`}>
                              {content.title}
                            </h4>
                            {content.duration && (
                              <div className={`flex items-center gap-1.5 text-xs ${theme.textMuted}`}>
                                <Clock size={14} />
                                <span>{content.duration}</span>
                              </div>
                            )}
                          </div>

                          {isCompleted && (
                            <div className="text-sm text-green-400 font-medium">✓ Completed</div>
                          )}

                          {isActive && (
                            <div className="mt-4">
                              <div className={`flex items-center justify-between text-xs ${theme.textMuted} mb-2`}>
                                <span>In Progress</span>
                                <span>34%</span>
                              </div>
                              <div className={`h-1.5 ${theme.progressBg} rounded-full overflow-hidden`}>
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: '34%' }}
                                  transition={{ duration: 1, delay: 0.8 }}
                                  className="h-full bg-gradient-to-r from-accent-400 to-accent-600"
                                />
                              </div>
                            </div>
                          )}

                          {isLocked && (
                            <div className={`text-sm ${theme.textSubtle}`}>Complete previous lessons to unlock</div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Certificate Preview */}
              {selectedModule === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/20 border border-amber-500/30"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/30 flex items-center justify-center flex-shrink-0">
                        <svg viewBox="0 0 24 24" className="w-6 h-6 text-amber-300" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className={`text-lg font-bold ${theme.text} mb-1`}>Completion Certificate</h4>
                        <p className={`text-sm ${theme.textMuted}`}>View and share your achievement</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowCertificate(true)}
                      className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2 text-sm flex-shrink-0"
                    >
                      <Award size={18} />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom Navigation */}
        <div className={`px-8 py-6 border-t ${theme.border} backdrop-blur-xl ${theme.cardBg}`}>
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={onBack}
              className={`flex items-center gap-2 px-6 py-3 ${theme.textMuted} hover:${theme.text} transition-colors`}
            >
              <ChevronLeft size={20} />
              <span className="font-medium">Back to Settings</span>
            </button>

            <button
              onClick={onContinue}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-full font-bold hover:shadow-xl transition-all"
            >
              <span>Complete & Share</span>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      {showCertificate && (
        <Certificate
          courseData={courseData}
          onClose={() => setShowCertificate(false)}
        />
      )}
    </div>
  );
}
