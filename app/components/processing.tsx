'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ProcessingProps {
  onComplete: () => void;
}

export default function Processing({ onComplete }: ProcessingProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [liveMessages, setLiveMessages] = useState<string[]>([]);

  const steps = [
    {
      label: 'Transcribing audio',
      messages: [
        'Converting audio to text...',
        'Identifying speakers...',
        'Timestamping dialogue...',
        'Cleaning transcription...',
      ],
    },
    {
      label: 'Analyzing content',
      messages: [
        'Extracting key themes...',
        'Identifying skill gaps...',
        'Mapping learning objectives...',
        'Prioritizing topics...',
      ],
    },
    {
      label: 'Building course structure',
      messages: [
        'Searching content library...',
        'Matching resources...',
        'Organizing modules...',
        'Finalizing recommendations...',
      ],
    },
  ];

  useEffect(() => {
    // Realistic timing for processing
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + (100 / 96); // 9.6 seconds total
      });
    }, 100);

    // Step transitions
    const step1 = setTimeout(() => setCurrentStep(0), 100);
    const step2 = setTimeout(() => setCurrentStep(1), 3200);
    const step3 = setTimeout(() => setCurrentStep(2), 6400);
    const complete = setTimeout(() => onComplete(), 9600);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
      clearTimeout(complete);
    };
  }, [onComplete]);

  // Live message streaming
  useEffect(() => {
    const messages = steps[currentStep]?.messages || [];
    let messageIndex = 0;

    const interval = setInterval(() => {
      if (messageIndex < messages.length) {
        setLiveMessages((prev) => [...prev, messages[messageIndex]]);
        messageIndex++;
      }
    }, 700);

    return () => {
      clearInterval(interval);
      setLiveMessages([]);
    };
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-soft-light pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Flowing particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * window.innerWidth,
              y: -20,
              opacity: 0
            }}
            animate={{
              y: window.innerHeight + 20,
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              delay: i * 0.4,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute w-1 h-16 rounded-full"
            style={{
              background: i % 2 === 0
                ? 'linear-gradient(to bottom, transparent, rgba(168, 85, 247, 0.3), transparent)'
                : 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.2), transparent)',
            }}
          />
        ))}
      </div>

      {/* Asymmetric layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 grid lg:grid-cols-[45%_55%] gap-16 items-center">
        {/* Left: Progress visualization */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          {/* Header */}
          <div>
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="w-3 h-3 rounded-full bg-accent-400 mb-6"
            />
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[0.95] text-white mb-4">
              Processing
              <br />
              <motion.span
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="inline-block bg-gradient-to-r from-accent-300 via-white to-accent-300 bg-clip-text text-transparent"
                style={{ backgroundSize: '200% 100%' }}
              >
                your session
              </motion.span>
            </h2>
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-white/60">
                {steps[currentStep]?.label}
              </span>
              <span className="text-sm font-mono text-white/60">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-accent-400 to-white"
              >
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="h-full w-full bg-gradient-to-r from-transparent via-white/50 to-transparent"
                />
              </motion.div>
            </div>
          </div>

          {/* Steps list */}
          <div className="space-y-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  index === currentStep
                    ? 'bg-white/10 border-white/30'
                    : index < currentStep
                    ? 'bg-white/5 border-white/20'
                    : 'bg-white/5 border-white/10'
                }`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    index < currentStep
                      ? 'bg-accent-500 border-accent-400'
                      : index === currentStep
                      ? 'border-accent-400'
                      : 'border-white/20'
                  }`}
                >
                  {index < currentStep ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-xs font-bold text-white/60">
                      {index + 1}
                    </span>
                  )}
                </div>
                <span
                  className={`text-sm font-medium ${
                    index === currentStep
                      ? 'text-white'
                      : index < currentStep
                      ? 'text-white/70'
                      : 'text-white/40'
                  }`}
                >
                  {step.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Live activity feed */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 min-h-[500px] flex flex-col"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-3 h-3 rounded-full bg-accent-400"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Live Activity</h3>
              <p className="text-xs text-white/50">Real-time processing</p>
            </div>
          </div>

          {/* Activity feed */}
          <div className="flex-1 space-y-3 overflow-hidden">
            {liveMessages.map((message, index) => (
              <motion.div
                key={`${currentStep}-${index}`}
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-3"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex-shrink-0 w-5 h-5 rounded-full bg-white/10 flex items-center justify-center mt-0.5"
                >
                  <div className="w-2 h-2 rounded-full bg-accent-400" />
                </motion.div>
                <span className="text-sm text-white/80 leading-relaxed">
                  {message}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Bottom indicator */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs text-white/40">
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-white/40"
              />
              <span>Processing large dataset</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
