'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Course, CourseSettings } from '../lib/types';

interface FinalSettingsProps {
  courseData: Course;
  onUpdateCourse: (updates: Partial<Course>) => void;
  onContinue: () => void;
  onBack: () => void;
}

export default function FinalSettings({
  courseData,
  onUpdateCourse,
  onContinue,
  onBack,
}: FinalSettingsProps) {
  const [settings, setSettings] = useState<CourseSettings>(courseData.settings);

  const handleSettingChange = (key: keyof CourseSettings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onUpdateCourse({ settings: newSettings });
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-soft-light pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Wave patterns */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{
              duration: 15 + i * 2,
              delay: i * 2,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute h-px"
            style={{
              top: `${20 + i * 15}%`,
              width: '150%',
              background: `linear-gradient(90deg, transparent, ${
                i % 2 === 0 ? 'rgba(168, 85, 247, 0.3)' : 'rgba(59, 130, 246, 0.2)'
              }, transparent)`,
            }}
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
            }}
            animate={{
              x: [
                Math.random() * 100 + '%',
                Math.random() * 100 + '%',
                Math.random() * 100 + '%',
              ],
              y: [
                Math.random() * 100 + '%',
                Math.random() * 100 + '%',
                Math.random() * 100 + '%',
              ],
            }}
            transition={{
              duration: 20,
              delay: i * 0.5,
              repeat: Infinity,
            }}
            className="absolute w-2 h-2 rounded-full bg-white/20"
          />
        ))}
      </div>

      <div className="relative z-10 px-8 md:px-16 lg:px-24 py-12">
        {/* Header - left aligned */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-500/30 bg-accent-500/10 backdrop-blur-xl mb-6">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="w-2 h-2 rounded-full bg-accent-400"
            />
            <span className="text-xs text-accent-300 font-medium">Final Polish</span>
          </div>

          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.95] text-white mb-4">
            Configure
            <br />
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="inline-block bg-gradient-to-r from-accent-300 via-white to-accent-300 bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 100%' }}
            >
              your course
            </motion.span>
          </h1>
          <p className="text-lg text-white/60">Customize appearance and delivery options</p>
        </motion.div>

        {/* Settings Grid */}
        <div className="max-w-7xl grid lg:grid-cols-2 gap-6 mb-12">
          {/* Cover Style */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Cover Style</h3>
                <p className="text-xs text-white/50">Visual appearance</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {([
                { id: 'dark', label: 'Dark' },
                { id: 'light', label: 'Light' },
                { id: 'professional', label: 'Professional' }
              ] as const).map((style) => (
                <motion.button
                  key={style.id}
                  onClick={() => handleSettingChange('coverStyle', style.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                >
                  <div
                    className={`aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                      settings.coverStyle === style.id
                        ? 'border-accent-400 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                        : 'border-white/20 hover:border-white/30'
                    }`}
                  >
                    {style.id === 'dark' && (
                      <div className="w-full h-full bg-black relative">
                        <div className="absolute bottom-2 left-2 right-2 h-1 bg-purple-500/60 rounded" />
                      </div>
                    )}
                    {style.id === 'light' && (
                      <div className="w-full h-full bg-gradient-to-br from-slate-50 via-white to-slate-100 relative">
                        <div className="absolute inset-0 bg-blue-600/5" />
                        <div className="absolute bottom-2 left-2 right-2 h-1 bg-blue-600/20 rounded" />
                      </div>
                    )}
                    {style.id === 'professional' && (
                      <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600 relative">
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/20 to-transparent" />
                        <div className="absolute bottom-2 left-2 right-2 h-1 bg-gradient-to-r from-blue-400/40 to-emerald-400/40 rounded" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-white/70 mt-2 font-medium text-center">
                    {style.label}
                  </p>
                  {settings.coverStyle === style.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-accent-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                      </svg>
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
            <p className="text-xs text-white/40 mt-4">Choose the visual theme for your course cover and interface</p>
          </motion.div>

          {/* Access Duration */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Duration</h3>
                <p className="text-xs text-white/50">Course length</p>
              </div>
            </div>

            <div className="space-y-3">
              {([
                { value: '14', label: '14 Days', description: 'Short-term engagement' },
                { value: '30', label: '30 Days', description: 'Standard coaching period' },
                { value: 'unlimited', label: 'As Needed', description: 'Content-driven timeline' },
              ] as const).map((option) => (
                <motion.button
                  key={option.value}
                  onClick={() => handleSettingChange('accessDuration', option.value)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full p-4 rounded-xl transition-all text-left flex items-start gap-4 ${
                    settings.accessDuration === option.value
                      ? 'bg-accent-500/20 border-2 border-accent-400'
                      : 'bg-white/5 border-2 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex-shrink-0 mt-1">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        settings.accessDuration === option.value
                          ? 'border-accent-400'
                          : 'border-white/30'
                      }`}
                    >
                      {settings.accessDuration === option.value && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-3 h-3 bg-accent-400 rounded-full"
                        />
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white mb-1">{option.label}</p>
                    <p className="text-sm text-white/60">{option.description}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Certificate */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Completion Badge</h3>
                <p className="text-xs text-white/50">Recognition reward</p>
              </div>
            </div>

            <motion.button
              onClick={() => handleSettingChange('includeCertificate', !settings.includeCertificate)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full p-6 rounded-xl transition-all text-left ${
                settings.includeCertificate
                  ? 'bg-gradient-to-br from-amber-500/20 to-amber-600/20 border-2 border-amber-400/50'
                  : 'bg-white/5 border-2 border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center mt-0.5 transition-colors ${
                    settings.includeCertificate
                      ? 'bg-amber-500 border-amber-400'
                      : 'border-white/30'
                  }`}
                >
                  {settings.includeCertificate && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white mb-2">
                    Award completion certificate
                  </p>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Clients receive a personalized certificate with your branding when they complete the course
                  </p>
                </div>
              </div>
            </motion.button>
          </motion.div>

          {/* End CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">End Call-to-Action</h3>
                <p className="text-xs text-white/50">Next step for clients</p>
              </div>
            </div>

            <input
              type="text"
              value={settings.endCTA}
              onChange={(e) => handleSettingChange('endCTA', e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border-2 border-white/20 rounded-xl text-white placeholder:text-white/40 focus:border-accent-400 outline-none transition-colors"
              placeholder="Ready to go deeper? Book your next session →"
            />
            <p className="text-xs text-white/40 mt-3">
              Shown after completing the final module
            </p>
          </motion.div>
        </div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="max-w-7xl bg-gradient-to-r from-accent-500/10 to-accent-600/10 backdrop-blur-xl rounded-3xl p-6 border border-accent-500/20 mb-8"
        >
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-400" />
              <span className="text-sm text-white/60">Style:</span>
              <span className="text-sm font-semibold text-white capitalize">{settings.coverStyle}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
              <span className="text-sm text-white/60">Access:</span>
              <span className="text-sm font-semibold text-white">
                {settings.accessDuration === 'unlimited' ? 'As Needed' : `${settings.accessDuration} Days`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-sm text-white/60">Certificate:</span>
              <span className="text-sm font-semibold text-white">
                {settings.includeCertificate ? 'Enabled' : 'Disabled'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="max-w-7xl flex items-center justify-between">
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 text-white/60 hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium">Back to Builder</span>
          </motion.button>

          <motion.button
            onClick={onContinue}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
          >
            <span>Preview Course</span>
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
