'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

interface LandingProps {
  onStart: () => void;
}

export default function Landing({ onStart }: LandingProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tracking for parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  // Transform values for parallax layers
  const xLayer1 = useTransform(x, [-1, 1], [-30, 30]);
  const yLayer1 = useTransform(y, [-1, 1], [-30, 30]);
  const xLayer2 = useTransform(x, [-1, 1], [-15, 15]);
  const yLayer2 = useTransform(y, [-1, 1], [-15, 15]);
  const xLayer3 = useTransform(x, [-1, 1], [-50, 50]);
  const yLayer3 = useTransform(y, [-1, 1], [-50, 50]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const x = (e.clientX - centerX) / (rect.width / 2);
        const y = (e.clientY - centerY) / (rect.height / 2);

        mouseX.set(x);
        mouseY.set(y);
        setMousePosition({ x: e.clientX, y: e.clientY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -40, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-black"
    >
      {/* Dynamic gradient background that responds to mouse */}
      <motion.div
        className="absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(168, 85, 247, 0.15), transparent 40%)`,
        }}
      />

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-soft-light"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />


      {/* Subtle glowing tiles across background */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 60 }).map((_, i) => {
          const row = Math.floor(i / 10);
          const col = i % 10;
          const x = col * 10;
          const y = row * 16.66;
          const delay = (row * 0.1 + col * 0.05) % 3;
          const duration = 4 + (i % 4);

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 0.4, 0.8, 0.4, 0],
                scale: [0.8, 1, 1.1, 1, 0.8],
              }}
              transition={{
                duration,
                delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                left: `${x}%`,
                top: `${y}%`,
              }}
              className="w-12 h-12 rounded-lg border border-white/20 backdrop-blur-sm"
            >
              <div className={`w-full h-full rounded-lg ${
                i % 3 === 0
                  ? 'bg-blue-500/10'
                  : i % 3 === 1
                  ? 'bg-emerald-500/10'
                  : 'bg-white/5'
              }`} />
            </motion.div>
          );
        })}
      </div>

      {/* Asymmetric split layout */}
      <div className="relative z-10 min-h-screen grid lg:grid-cols-[55%_45%] items-center">
        {/* Left: Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="px-8 md:px-16 lg:px-24 py-12"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-4">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/20 backdrop-blur-xl bg-white/5">
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-green-400"
              />
              <span className="text-sm text-white/70 font-medium">
                AI Course Builder
              </span>
            </div>
          </motion.div>

          {/* Headline - left aligned, broken across lines creatively */}
          <motion.h1
            variants={itemVariants}
            className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.95] mb-6 text-white"
          >
            Turn coaching
            <br />
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="inline-block bg-gradient-to-r from-accent-300 via-white to-accent-300 bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 100%' }}
            >
              into courses
            </motion.span>
            <br />
            automatically
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/60 mb-8 max-w-xl leading-relaxed"
          >
            Upload a transcript. Watch AI analyze, map, and build a complete course in
            under 60 seconds. No templates. No guesswork.
          </motion.p>

          {/* CTA */}
          <motion.div variants={itemVariants} className="flex items-center gap-6">
            <motion.button
              onClick={onStart}
              onHoverStart={() => setIsHovering(true)}
              onHoverEnd={() => setIsHovering(false)}
              className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-base overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                animate={
                  isHovering
                    ? { x: ['-100%', '200%'] }
                    : { x: '-100%' }
                }
                transition={{
                  duration: 0.8,
                  repeat: isHovering ? Infinity : 0,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              />
              <span className="relative flex items-center gap-2">
                Watch Demo
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>

            <motion.div
              variants={itemVariants}
              className="text-sm text-white/40 flex items-center gap-2"
            >
              <span className="w-px h-6 bg-white/20" />
              2 min · No signup
            </motion.div>
          </motion.div>

          {/* Stats - creative positioning */}
          <motion.div
            variants={itemVariants}
            className="mt-8 grid grid-cols-3 gap-8 max-w-lg"
          >
            {[
              { value: '< 60s', label: 'Course creation' },
              { value: '100%', label: 'AI-powered' },
              { value: 'Zero', label: 'Manual work' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                className="border-l border-white/20 pl-4"
              >
                <div className="text-2xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-white/40 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: Visualization */}
        <div className="relative h-full min-h-[600px] lg:min-h-screen flex items-center justify-center px-8">
          <motion.div
            style={{ x: xLayer2, y: yLayer2 }}
            className="relative w-full max-w-[500px] aspect-square"
          >
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <defs>
                <linearGradient id="blobGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id="blobGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0.5" />
                </linearGradient>
                <linearGradient id="blobGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              {/* Morphing blobs flowing to center */}
              {[...Array(5)].map((_, i) => {
                const angle = (i * 72 * Math.PI) / 180;
                const radius = 140;
                const startX = 200 + Math.cos(angle) * radius;
                const startY = 200 + Math.sin(angle) * radius;

                return (
                  <g key={`blob-${i}`}>
                    <motion.ellipse
                      initial={{
                        cx: startX,
                        cy: startY,
                        rx: 25,
                        ry: 25,
                        opacity: 0,
                      }}
                      animate={{
                        cx: [startX, 200],
                        cy: [startY, 200],
                        rx: [25, 25, 35, 30],
                        ry: [25, 25, 35, 30],
                        opacity: [0, 0.5, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 3.5,
                        delay: i * 0.2,
                        repeat: Infinity,
                        repeatDelay: 2,
                        ease: [0.43, 0.13, 0.23, 0.96],
                      }}
                      fill={i % 3 === 0 ? 'url(#blobGrad1)' : i % 3 === 1 ? 'url(#blobGrad2)' : 'url(#blobGrad3)'}
                      style={{ filter: 'blur(8px)', mixBlendMode: 'screen' }}
                    />
                  </g>
                );
              })}

              {/* Particle streams */}
              {[...Array(30)].map((_, i) => {
                const angle = (i * 12 * Math.PI) / 180;
                const distance = 120 + (i % 3) * 20;
                const startX = 200 + Math.cos(angle) * distance;
                const startY = 200 + Math.sin(angle) * distance;
                const delay = i * 0.06;

                return (
                  <motion.circle
                    key={`particle-${i}`}
                    r="2"
                    fill="white"
                    fillOpacity="0.8"
                    initial={{ opacity: 0 }}
                    animate={{
                      cx: [startX, 200],
                      cy: [startY, 200],
                      opacity: [0, 0.8, 0.8, 0],
                      r: [2, 2, 3, 1],
                    }}
                    transition={{
                      duration: 2.5,
                      delay,
                      repeat: Infinity,
                      repeatDelay: 3,
                      ease: 'easeInOut',
                    }}
                  />
                );
              })}

              {/* Central glassmorphic square */}
              <motion.rect
                x="140"
                y="140"
                width="120"
                height="120"
                rx="12"
                fill="rgba(168, 85, 247, 0.15)"
                stroke="white"
                strokeWidth="2"
                strokeOpacity="0.4"
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0, 0, 1, 1.05, 1],
                  opacity: [0, 0, 0.8, 0.9, 0.85],
                }}
                transition={{
                  duration: 3.5,
                  delay: 2,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
                style={{
                  transformOrigin: '200px 200px',
                  filter: 'blur(0.5px)',
                }}
              />

              {/* Inner glow */}
              <motion.rect
                x="160"
                y="160"
                width="80"
                height="80"
                rx="8"
                fill="rgba(255, 255, 255, 0.2)"
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0, 0, 1, 1.1, 1],
                  opacity: [0, 0, 0.4, 0.5, 0.4],
                }}
                transition={{
                  duration: 3.5,
                  delay: 2.3,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
                style={{
                  transformOrigin: '200px 200px',
                  filter: 'blur(10px)',
                }}
              />

              {/* Success checkmark */}
              <motion.path
                d="M 170 200 L 190 220 L 235 175"
                fill="none"
                stroke="white"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: [0, 0, 1, 1],
                  opacity: [0, 0, 1, 0.9],
                }}
                transition={{
                  duration: 3.5,
                  delay: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
              />

              {/* Expanding square rings */}
              {[1, 2].map((ring) => (
                <motion.rect
                  key={`ring-${ring}`}
                  x={140 - ring * 20}
                  y={140 - ring * 20}
                  width={120 + ring * 40}
                  height={120 + ring * 40}
                  rx="12"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeOpacity="0.3"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{
                    scale: [0.9, 0.9, 1.15, 1.25],
                    opacity: [0, 0, 0.5, 0],
                  }}
                  transition={{
                    duration: 3.5,
                    delay: 2.5 + ring * 0.2,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  style={{ transformOrigin: '200px 200px' }}
                />
              ))}
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
