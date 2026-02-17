'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { sessionInsights, contentLibrary } from '../lib/demo-data';

interface ContentMappingProps {
  onComplete: () => void;
}

export default function ContentMapping({ onComplete }: ContentMappingProps) {
  const [phase, setPhase] = useState(0);
  const [connections, setConnections] = useState<Array<{ from: number; to: number }>>([]);

  const selectedContent = contentLibrary.slice(0, 9);
  const needs = sessionInsights.gaps.slice(0, 3);

  useEffect(() => {
    // Realistic timing for mapping - searching through large content library takes time
    const timers = [
      setTimeout(() => setPhase(1), 200), // 0-0.2s: Start analyzing needs
      setTimeout(() => setPhase(2), 1400), // 0.2-1.4s: Scanning content library (simulating large dataset search)
      setTimeout(() => setPhase(3), 3200), // 1.4-3.2s: Building connections (matching algorithm)
      setTimeout(() => {
        // Generate connections
        const newConnections = [];
        for (let i = 0; i < needs.length; i++) {
          for (let j = i * 3; j < i * 3 + 3 && j < selectedContent.length; j++) {
            newConnections.push({ from: i, to: j });
          }
        }
        setConnections(newConnections);
        setPhase(4);
      }, 4800), // 3.2-4.8s: Finalizing structure
      setTimeout(() => onComplete(), 6200), // 4.8-6.2s: Complete (allow time to see final state)
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete, needs.length, selectedContent.length]);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-soft-light pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Data streams */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => {
          const startX = (i % 3) * 33;
          const delay = i * 0.3;
          return (
            <motion.div
              key={i}
              initial={{ y: '-10%', opacity: 0 }}
              animate={{
                y: '110%',
                opacity: [0, 0.6, 0.6, 0],
              }}
              transition={{
                duration: 6 + (i % 3) * 2,
                delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute w-px rounded-full"
              style={{
                left: `${startX + Math.random() * 33}%`,
                height: '40px',
                background: i % 3 === 0
                  ? 'linear-gradient(to bottom, transparent, rgba(168, 85, 247, 0.6), rgba(168, 85, 247, 0.2), transparent)'
                  : i % 3 === 1
                  ? 'linear-gradient(to bottom, transparent, rgba(59, 130, 246, 0.6), rgba(59, 130, 246, 0.2), transparent)'
                  : 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.1), transparent)',
              }}
            />
          );
        })}
      </div>

      <div className="relative z-10 px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto mb-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-500/30 bg-accent-500/10 backdrop-blur-xl mb-3">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-3 h-3"
            >
              <svg viewBox="0 0 24 24" className="w-full h-full text-accent-400" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </motion.div>
            <span className="text-xs text-accent-300 font-medium">AI Mapping</span>
          </div>

          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[0.95] text-white mb-2">
            Matching content
            <br />
            to learning needs
          </h1>
          <p className="text-sm text-white/60">Analyzing {contentLibrary.length}+ resources</p>
        </motion.div>

        {/* Connection visualization */}
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-8 items-center">
            {/* Left: Needs */}
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: phase >= 1 ? 1 : 0 }}
                className="text-xs font-bold text-white/40 uppercase tracking-wider mb-4"
              >
                Learning Needs ({needs.length})
              </motion.div>

              {needs.map((need, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{
                    opacity: phase >= 1 ? 1 : 0,
                    x: phase >= 1 ? 0 : -50,
                  }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group relative"
                >
                  <motion.div
                    animate={{
                      boxShadow:
                        phase >= 3
                          ? [
                              '0 0 20px rgba(251, 146, 60, 0)',
                              '0 0 40px rgba(251, 146, 60, 0.3)',
                              '0 0 20px rgba(251, 146, 60, 0)',
                            ]
                          : '0 0 0px rgba(251, 146, 60, 0)',
                    }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-xl border border-orange-500/30"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-red-600 flex items-center justify-center">
                        <span className="text-sm font-bold text-white">{index + 1}</span>
                      </div>
                      <p className="text-white/90 text-xs leading-relaxed flex-1">{need}</p>
                    </div>
                  </motion.div>

                  {/* Connection point */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: phase >= 3 ? 1 : 0 }}
                    transition={{ delay: 1.8 + index * 0.1 }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 rounded-full bg-orange-400 border-4 border-black z-10"
                  />
                </motion.div>
              ))}
            </div>

            {/* Middle: Connection lines */}
            <div className="hidden lg:block relative w-32 h-full">
              <svg className="absolute inset-0 w-full h-full" style={{ minHeight: '400px' }}>
                <defs>
                  <linearGradient id="connectionGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#fb923c" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>

                {connections.map((conn, index) => {
                  const fromY = 100 + conn.from * 170;
                  const toY = 80 + conn.to * 120;

                  return (
                    <motion.path
                      key={index}
                      d={`M 0 ${fromY} Q 64 ${(fromY + toY) / 2}, 128 ${toY}`}
                      stroke="url(#connectionGrad)"
                      strokeWidth="2"
                      fill="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.6 }}
                      transition={{
                        duration: 0.8,
                        delay: 1.8 + index * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  );
                })}
              </svg>
            </div>

            {/* Right: Content */}
            <div className="space-y-2">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: phase >= 2 ? 1 : 0 }}
                className="text-xs font-bold text-white/40 uppercase tracking-wider mb-4"
              >
                Matched Content ({selectedContent.length})
              </motion.div>

              <div className="grid gap-2">
                {selectedContent.map((content, index) => (
                  <motion.div
                    key={content.id}
                    initial={{ opacity: 0, x: 50, scale: 0.9 }}
                    animate={{
                      opacity: phase >= 2 ? 1 : 0,
                      x: phase >= 2 ? 0 : 50,
                      scale: phase >= 2 ? 1 : 0.9,
                    }}
                    transition={{ delay: 0.6 + index * 0.08, duration: 0.5 }}
                    className="group relative"
                  >
                    <motion.div
                      animate={{
                        backgroundColor:
                          phase >= 3
                            ? 'rgba(168, 85, 247, 0.1)'
                            : 'rgba(255, 255, 255, 0.05)',
                        borderColor:
                          phase >= 3
                            ? 'rgba(168, 85, 247, 0.3)'
                            : 'rgba(255, 255, 255, 0.1)',
                      }}
                      className="p-3 rounded-lg backdrop-blur-xl border"
                    >
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={{
                            scale: phase >= 4 ? [1, 1.2, 1] : 1,
                          }}
                          transition={{ duration: 0.5, delay: 2 + index * 0.05 }}
                          className="w-6 h-6 rounded-lg bg-accent-500/20 flex items-center justify-center flex-shrink-0"
                        >
                          <div className="w-2 h-2 rounded bg-accent-400" />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-xs font-medium truncate">
                            {content.title}
                          </p>
                          {content.duration && (
                            <p className="text-white/40 text-xs">{content.duration}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>

                    {/* Connection point */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: phase >= 3 ? 1 : 0 }}
                      transition={{ delay: 1.8 + index * 0.05 }}
                      className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent-400 border-4 border-black z-10"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Progress indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 max-w-md mx-auto"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-white/60 font-medium">
              {phase === 1 && 'Analyzing needs...'}
              {phase === 2 && 'Scanning library...'}
              {phase === 3 && 'Building connections...'}
              {phase === 4 && 'Finalizing structure...'}
            </span>
            <span className="text-sm text-white/60 font-mono">
              {Math.min(phase * 25, 100)}%
            </span>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${Math.min(phase * 25, 100)}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-gradient-to-r from-orange-400 via-accent-500 to-accent-600"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
