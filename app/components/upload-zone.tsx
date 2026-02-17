'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';

interface UploadZoneProps {
  onUploadComplete: (file: File) => void;
}

export default function UploadZone({ onUploadComplete }: UploadZoneProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
  const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

  // Simulate upload progress
  useEffect(() => {
    if (isUploading && uploadProgress < 100) {
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          const newProgress = Math.min(prev + 2, 100);
          if (newProgress === 100) {
            setIsComplete(true);
            setIsUploading(false);
          }
          return newProgress;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isUploading, uploadProgress]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setUploadProgress(0);
    setIsComplete(false);
    setIsUploading(true);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setIsComplete(false);
    setIsUploading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    if (!isUploading && !isComplete) {
      fileInputRef.current?.click();
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-soft-light pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => {
          const shapes = ['rounded-full', 'rounded-lg', 'rounded-none'];
          const sizes = [40, 60, 80, 100];
          const shape = shapes[i % 3];
          const size = sizes[i % 4];
          return (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * 100 + '%',
                y: '120%',
                rotate: 0,
              }}
              animate={{
                y: '-20%',
                rotate: 360,
                opacity: [0, 0.3, 0.5, 0.3, 0],
              }}
              transition={{
                duration: 12 + (i % 4) * 3,
                delay: i * 0.8,
                repeat: Infinity,
                ease: 'linear',
              }}
              className={`absolute ${shape} border`}
              style={{
                width: size,
                height: size,
                borderColor: i % 3 === 0
                  ? 'rgba(168, 85, 247, 0.2)'
                  : i % 3 === 1
                  ? 'rgba(59, 130, 246, 0.2)'
                  : 'rgba(255, 255, 255, 0.1)',
                background: i % 2 === 0
                  ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.05), transparent)'
                  : 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), transparent)',
              }}
            />
          );
        })}
      </div>

      {/* Main content - asymmetric layout */}
      <div className="relative z-10 min-h-screen grid lg:grid-cols-[40%_60%] items-center gap-12 px-8 md:px-16 py-20">
        {/* Left: Copy */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-xl">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-accent-400"
            />
            <span className="text-xs text-white/70 font-medium">Step 1 of 7</span>
          </div>

          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.95] text-white">
            Drop your
            <br />
            <motion.span
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="inline-block bg-gradient-to-r from-accent-300 via-white to-accent-300 bg-clip-text text-transparent"
              style={{ backgroundSize: '200% 100%' }}
            >
              session file
            </motion.span>
          </h1>

          <p className="text-lg text-white/60 max-w-md leading-relaxed">
            Video, audio, or transcript. Our AI will handle the rest.
          </p>

          {/* Format badges */}
          <div className="flex flex-wrap gap-3 pt-4">
            {[
              { format: 'MP4', color: 'from-purple-500 to-purple-600' },
              { format: 'MP3', color: 'from-blue-500 to-blue-600' },
              { format: 'TXT', color: 'from-green-500 to-green-600' },
              { format: 'PDF', color: 'from-orange-500 to-orange-600' },
            ].map((item, i) => (
              <motion.div
                key={item.format}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className={`px-4 py-2 rounded-lg bg-gradient-to-r ${item.color} text-white text-sm font-bold backdrop-blur-xl`}
              >
                {item.format}
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-white/40 pt-4">
            Max 500MB · Supports 50+ languages
          </p>
        </motion.div>

        {/* Right: Interactive upload zone with 3D tilt */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center justify-center gap-6"
        >
          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".mp4,.mp3,.txt,.pdf,.doc,.docx,.m4a,.wav,.mov"
            onChange={handleFileInputChange}
            className="hidden"
          />

          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={handleClick}
            className="relative w-full max-w-[500px] aspect-square cursor-pointer"
          >
            {/* Main upload container */}
            <div className={`relative w-full h-full rounded-3xl bg-white/5 backdrop-blur-xl border-2 transition-all ${
              isDragging
                ? 'border-accent-400 bg-accent-500/10'
                : isComplete
                ? 'border-green-400 bg-green-500/10'
                : 'border-white/20'
            } overflow-hidden`}>
              {/* Progress overlay */}
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: isUploading ? uploadProgress / 100 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-t from-accent-500/20 to-transparent origin-bottom"
              />

              {/* Central icon/visualization */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
                {/* Initial state - upload icon and text */}
                {!isUploading && !isComplete && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center"
                  >
                    {/* Animated upload icon */}
                    <motion.div
                      animate={
                        isHovered
                          ? {
                              scale: [1, 1.1, 1],
                              rotate: [0, 5, -5, 0],
                            }
                          : { scale: 1, rotate: 0 }
                      }
                      transition={{ duration: 2, repeat: Infinity }}
                      className="relative w-32 h-32 mb-8"
                    >
                      {/* Pulsing rings */}
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            scale: [1, 2, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 0.8,
                          }}
                          className="absolute inset-0 rounded-full border-2 border-accent-400"
                        />
                      ))}

                      {/* Center icon */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg
                          viewBox="0 0 100 100"
                          className="w-16 h-16 text-white"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <motion.path
                            d="M50 70 L50 30 M35 45 L50 30 L65 45"
                            animate={
                              isHovered
                                ? { y: [-2, 2, -2], opacity: [1, 0.5, 1] }
                                : { y: 0, opacity: 1 }
                            }
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                          <rect x="20" y="70" width="60" height="10" rx="2" />
                        </svg>
                      </div>
                    </motion.div>

                    <h3 className="text-2xl font-bold text-white mb-2">
                      {isDragging ? 'Drop file here' : 'Drag & Drop'}
                    </h3>
                    <p className="text-white/60">or click to browse</p>
                  </motion.div>
                )}

                {/* Uploading/Complete state - progress text */}
                {(isUploading || isComplete) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      key={uploadProgress}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-6xl font-bold text-white mb-2"
                    >
                      {uploadProgress}%
                    </motion.div>
                    <p className="text-white/60 text-sm mb-3">
                      {uploadProgress < 100 ? 'Uploading...' : 'Upload complete'}
                    </p>
                    {selectedFile && (
                      <div className="flex flex-col items-center gap-1">
                        <motion.p
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-white/40 truncate max-w-full px-8"
                        >
                          {selectedFile.name}
                        </motion.p>
                        {isComplete && (
                          <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReset();
                            }}
                            className="text-xs text-white/30 hover:text-white/60 transition-colors underline"
                          >
                            change file
                          </motion.button>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </div>

              {/* Corner markers */}
              {[
                { position: 'top-6 left-6', rotate: '0deg' },
                { position: 'top-6 right-6', rotate: '90deg' },
                { position: 'bottom-6 right-6', rotate: '180deg' },
                { position: 'bottom-6 left-6', rotate: '270deg' },
              ].map((corner, i) => (
                <motion.div
                  key={i}
                  animate={{
                    opacity: isHovered ? 1 : 0.3,
                    scale: isHovered ? 1 : 0.8,
                  }}
                  className={`absolute ${corner.position}`}
                  style={{ rotate: corner.rotate }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" className="text-accent-400">
                    <path
                      d="M2 2 L8 2 M2 2 L2 8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </motion.div>
              ))}
            </div>

            {/* Floating particles */}
            {isHovered &&
              [...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{
                    x: 0,
                    y: 0,
                    opacity: 0,
                    scale: 0,
                  }}
                  animate={{
                    x: Math.cos((i * Math.PI * 2) / 12) * 100,
                    y: Math.sin((i * Math.PI * 2) / 12) * 100,
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                  className="absolute top-1/2 left-1/2 w-2 h-2 bg-accent-400 rounded-full"
                />
              ))}
          </motion.div>

          {/* Continue Button */}
          {isComplete && selectedFile && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => onUploadComplete(selectedFile)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all"
            >
              <span>Get Started</span>
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          )}
        </motion.div>
      </div>

      {/* Bottom hint */}
      {!isComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-0 right-0 text-center"
        >
          <p className="text-xs text-white/40">
            {selectedFile ? 'Uploading your file...' : 'Supports video, audio, and text files up to 500MB'}
          </p>
        </motion.div>
      )}
    </div>
  );
}
