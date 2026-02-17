'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { Course } from '../lib/types';

interface SuccessModalProps {
  courseData: Course;
  onClose: () => void;
}

export default function SuccessModal({ courseData, onClose }: SuccessModalProps) {
  const [copied, setCopied] = useState(false);
  const shareableLink = 'https://courses.example.com/delegation-mastery-sarah-chen';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleJoinBeta = () => {
    window.open('https://calendly.com/example', '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Celebration particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * window.innerWidth,
              y: -20,
              rotate: Math.random() * 360,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              y: window.innerHeight + 20,
              rotate: Math.random() * 720,
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              delay: Math.random() * 0.5,
              ease: 'linear',
            }}
            className={`absolute w-3 h-3 ${
              i % 3 === 0
                ? 'bg-accent-400'
                : i % 3 === 1
                ? 'bg-primary-400'
                : 'bg-amber-400'
            }`}
            style={{
              clipPath:
                i % 2 === 0 ? 'polygon(50% 0%, 100% 100%, 0% 100%)' : 'circle(50%)',
            }}
          />
        ))}
      </div>

      {/* Modal */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative bg-black border border-white/20 rounded-3xl shadow-2xl max-w-3xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Grain texture */}
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-soft-light pointer-events-none rounded-3xl"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          }}
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-full transition-colors z-10"
        >
          <X size={24} className="text-white/60" />
        </button>

        {/* Success Icon */}
        <div className="pt-10 pb-6 flex justify-center relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="relative"
          >
            {/* Pulsing rings */}
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 bg-green-500 rounded-full blur-xl"
            />

            {/* Icon */}
            <div className="relative w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="px-8 md:px-12 pb-8 relative z-10">
          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Course Created!
            </h2>
            <p className="text-base text-white/70">
              Your personalized course package for{' '}
              <span className="font-semibold text-accent-300">
                {courseData.title}
              </span>{' '}
              is ready to share.
            </p>
          </motion.div>

          {/* Shareable Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-6"
          >
            <label className="block text-sm font-medium text-white/60 mb-3">
              Shareable Link
            </label>
            <div className="flex gap-3">
              <div className="flex-1 px-5 py-4 bg-white/5 border border-white/20 rounded-xl text-sm text-white/80 font-mono backdrop-blur-xl">
                {shareableLink}
              </div>
              <motion.button
                onClick={handleCopyLink}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-4 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                  copied
                    ? 'bg-green-500/20 text-green-300 border-2 border-green-500/30'
                    : 'bg-accent-600 text-white hover:bg-accent-700'
                }`}
              >
                {copied ? (
                  <>
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>Copy</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 bg-black text-xs text-white/40">
                Want to build this for your business?
              </span>
            </div>
          </div>

          {/* Partnership Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-accent-500/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-accent-400" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">
                Beta Partner Program
              </h3>
            </div>

            <p className="text-white/70 mb-4 text-sm leading-relaxed">
              Get early access to the full platform with exclusive benefits for founding partners:
            </p>

            <div className="space-y-2 mb-5">
              {[
                {
                  title: 'Unlimited Course Creation',
                  description: 'Create as many courses as you need for all your clients',
                },
                {
                  title: 'Custom Branding & White-label',
                  description: 'Your logo, colors, and domain on all courses',
                },
                {
                  title: 'Advanced Analytics & Insights',
                  description: 'Track client progress and engagement metrics',
                },
                {
                  title: 'Beta Pricing Lock-in',
                  description: 'Exclusive founding member rates for life',
                },
              ].map((benefit, i) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex items-start gap-2"
                >
                  <div className="flex-shrink-0 w-5 h-5 bg-accent-500/20 rounded-full flex items-center justify-center mt-0.5">
                    <svg className="w-2.5 h-2.5 text-accent-400" fill="currentColor" viewBox="0 0 20 20" strokeWidth="3">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm">
                      {benefit.title}
                    </p>
                    <p className="text-xs text-white/50">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              onClick={handleJoinBeta}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group w-full py-3 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-xl font-bold text-base hover:shadow-2xl transition-all flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Join Beta Partner Program</span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </motion.button>

            <p className="text-center text-xs text-white/40 mt-2">
              Limited spots available • No credit card required
            </p>
          </motion.div>

          {/* Alternative Action */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-5 text-center"
          >
            <button
              onClick={onClose}
              className="text-white/50 hover:text-white text-sm font-medium transition-colors"
            >
              Return to Builder
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
