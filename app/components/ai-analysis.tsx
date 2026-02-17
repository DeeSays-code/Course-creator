'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { sessionInsights } from '../lib/demo-data';
import { useRef } from 'react';

interface AIAnalysisProps {
  onContinue: () => void;
}

export default function AIAnalysis({ onContinue }: AIAnalysisProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  return (
    <div ref={containerRef} className="min-h-screen bg-black relative overflow-hidden">
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-soft-light pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Network constellation */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.3 }}>
          {Array.from({ length: 25 }).map((_, i) => {
            const x = (i % 5) * 20 + 10;
            const y = Math.floor(i / 5) * 20 + 10;
            return (
              <g key={i}>
                <motion.circle
                  cx={`${x}%`}
                  cy={`${y}%`}
                  r="3"
                  fill={i % 3 === 0 ? '#a855f7' : i % 3 === 1 ? '#3b82f6' : '#fff'}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: [0.2, 0.8, 0.2],
                    r: [2, 4, 2],
                  }}
                  transition={{
                    duration: 3 + (i % 3),
                    delay: i * 0.1,
                    repeat: Infinity,
                  }}
                />
                {i % 5 < 4 && (
                  <motion.line
                    x1={`${x}%`}
                    y1={`${y}%`}
                    x2={`${x + 20}%`}
                    y2={`${y}%`}
                    stroke="rgba(255, 255, 255, 0.1)"
                    strokeWidth="1"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: [0, 1, 0] }}
                    transition={{
                      duration: 4,
                      delay: i * 0.15,
                      repeat: Infinity,
                    }}
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 px-8 md:px-16 lg:px-24 py-8">
        {/* Header - left aligned */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 backdrop-blur-xl mb-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-green-400"
            />
            <span className="text-xs text-green-300 font-medium">Analysis Complete</span>
          </div>

          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[0.95] text-white mb-3">
            Session with
            <br />
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="inline-block bg-gradient-to-r from-accent-300 via-white to-accent-300 bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 100%' }}
            >
              {sessionInsights.clientName}
            </motion.span>
          </h1>

          <p className="text-base text-white/60 max-w-2xl leading-relaxed">
            {sessionInsights.profile}
          </p>
        </motion.div>

        {/* Bento-style grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto] gap-3 max-w-7xl">
          {/* Key Topics - Large card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 lg:row-span-1 bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:border-white/20 transition-colors flex flex-col"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Key Topics</h3>
                <p className="text-xs text-white/50">Discussed in session</p>
              </div>
            </div>

            <div className="space-y-2 flex-1">
              {sessionInsights.topics.map((topic, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-2 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="flex-shrink-0 w-5 h-5 rounded-lg bg-accent-500/20 flex items-center justify-center mt-0.5"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-400" />
                  </motion.div>
                  <span className="text-white/80 text-sm leading-relaxed group-hover:text-white transition-colors">
                    {topic}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Knowledge Gaps - Tall card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 lg:row-span-1 bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-xl rounded-2xl p-5 border border-orange-500/20 hover:border-orange-500/30 transition-colors flex flex-col"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-red-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Growth Areas</h3>
                <p className="text-xs text-orange-300/70">Opportunities identified</p>
              </div>
            </div>

            <div className="space-y-2 flex-1">
              {sessionInsights.gaps.map((gap, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-2 p-2 rounded-lg bg-white/5 border border-orange-500/20 hover:border-orange-500/40 transition-colors group"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    className="flex-shrink-0 w-5 h-5 rounded-lg bg-orange-500/20 flex items-center justify-center mt-0.5"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                  </motion.div>
                  <span className="text-white/90 text-sm leading-relaxed group-hover:text-white transition-colors">{gap}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recommended Path */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-12 bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10"
          >
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Recommended Learning Path</h3>
                    <p className="text-xs text-white/50">AI-curated curriculum</p>
                  </div>
                </div>

                <p className="text-white/80 text-sm leading-relaxed max-w-3xl">
                  {sessionInsights.recommendedPath}
                </p>
              </div>

              <motion.button
                onClick={onContinue}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
              >
                Build Course
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
