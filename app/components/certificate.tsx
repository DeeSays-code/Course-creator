'use client';

import { motion } from 'framer-motion';
import { Course } from '../lib/types';

interface CertificateProps {
  courseData: Course;
  studentName?: string;
  onClose: () => void;
}

export default function Certificate({ courseData, studentName = "Sarah Chen", onClose }: CertificateProps) {
  const coverStyle = courseData.settings.coverStyle;

  // Theme configuration for certificate
  const getTheme = () => {
    if (coverStyle === 'light') {
      return {
        bg: 'bg-white',
        border: 'border-slate-200',
        titleColor: 'text-slate-900',
        textColor: 'text-slate-700',
        accentColor: 'text-blue-600',
        accentBg: 'bg-blue-50',
        sealBg: 'from-blue-500 to-blue-600',
        patternColor: 'rgba(59, 130, 246, 0.05)',
      };
    } else if (coverStyle === 'professional') {
      return {
        bg: 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900',
        border: 'border-slate-700',
        titleColor: 'text-white',
        textColor: 'text-slate-300',
        accentColor: 'text-emerald-400',
        accentBg: 'bg-emerald-500/10',
        sealBg: 'from-emerald-500 to-blue-500',
        patternColor: 'rgba(16, 185, 129, 0.08)',
      };
    } else {
      // dark
      return {
        bg: 'bg-black',
        border: 'border-purple-900/30',
        titleColor: 'text-white',
        textColor: 'text-slate-300',
        accentColor: 'text-purple-400',
        accentBg: 'bg-purple-500/10',
        sealBg: 'from-purple-500 to-purple-600',
        patternColor: 'rgba(168, 85, 247, 0.08)',
      };
    }
  };

  const theme = getTheme();
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-full text-slate-900 hover:bg-slate-100 transition-all shadow-xl flex items-center justify-center z-10"
          title="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Certificate */}
        <div className={`${theme.bg} ${theme.border} border-8 p-12 md:p-16 relative overflow-hidden shadow-2xl`}>
          {/* Decorative pattern */}
          <div
            className="absolute inset-0 opacity-100 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, ${theme.patternColor} 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Corner decorations */}
          <div className={`absolute top-8 left-8 w-16 h-16 border-t-4 border-l-4 ${theme.border}`} />
          <div className={`absolute top-8 right-8 w-16 h-16 border-t-4 border-r-4 ${theme.border}`} />
          <div className={`absolute bottom-8 left-8 w-16 h-16 border-b-4 border-l-4 ${theme.border}`} />
          <div className={`absolute bottom-8 right-8 w-16 h-16 border-b-4 border-r-4 ${theme.border}`} />

          <div className="relative z-10 text-center">
            {/* Header */}
            <div className="mb-8">
              <div className={`inline-block px-6 py-2 ${theme.accentBg} rounded-full mb-4`}>
                <span className={`text-sm font-bold ${theme.accentColor} uppercase tracking-wider`}>
                  Certificate of Completion
                </span>
              </div>
              <div className={`w-24 h-1 bg-gradient-to-r ${theme.sealBg} mx-auto rounded-full`} />
            </div>

            {/* This certifies that */}
            <p className={`text-lg ${theme.textColor} mb-4 font-light tracking-wide`}>
              This certifies that
            </p>

            {/* Student Name */}
            <h1 className={`text-5xl md:text-6xl font-bold ${theme.titleColor} mb-6 tracking-tight`}>
              {studentName}
            </h1>

            {/* Has successfully completed */}
            <p className={`text-lg ${theme.textColor} mb-4 font-light`}>
              has successfully completed the course
            </p>

            {/* Course Title */}
            <h2 className={`text-3xl md:text-4xl font-bold ${theme.accentColor} mb-12 px-8`}>
              {courseData.title}
            </h2>

            {/* Course Details */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
              <div className={`px-6 py-3 ${theme.accentBg} rounded-lg`}>
                <p className={`text-xs ${theme.textColor} uppercase tracking-wider mb-1`}>Duration</p>
                <p className={`text-lg font-bold ${theme.accentColor}`}>
                  {courseData.settings.accessDuration === 'unlimited' ? 'Self-Paced' : `${courseData.settings.accessDuration} Days`}
                </p>
              </div>
              <div className={`px-6 py-3 ${theme.accentBg} rounded-lg`}>
                <p className={`text-xs ${theme.textColor} uppercase tracking-wider mb-1`}>Modules</p>
                <p className={`text-lg font-bold ${theme.accentColor}`}>{courseData.modules.length}</p>
              </div>
              <div className={`px-6 py-3 ${theme.accentBg} rounded-lg`}>
                <p className={`text-xs ${theme.textColor} uppercase tracking-wider mb-1`}>Date</p>
                <p className={`text-lg font-bold ${theme.accentColor}`}>{today}</p>
              </div>
            </div>

            {/* Bottom section with seal and signature */}
            <div className="flex items-end justify-between pt-8 border-t-2 border-dashed" style={{ borderColor: theme.patternColor }}>
              {/* Seal */}
              <div className="flex-1 text-left">
                <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br ${theme.sealBg} mb-4 shadow-lg`}>
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className={`text-xs ${theme.textColor} uppercase tracking-wider`}>Verified</div>
              </div>

              {/* Certificate ID and Signature */}
              <div className="flex-1 text-right">
                <div className={`inline-block mb-2`}>
                  <div className={`text-2xl font-bold ${theme.accentColor} mb-1`} style={{ fontFamily: 'cursive' }}>
                    Course Creator AI
                  </div>
                  <div className={`w-full h-px bg-gradient-to-r ${theme.sealBg}`} />
                </div>
                <p className={`text-xs ${theme.textColor} uppercase tracking-wider`}>Authorized Signature</p>
                <p className={`text-xs ${theme.textColor} mt-4 opacity-60`}>
                  Certificate ID: CC-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Download/Share buttons */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={() => window.print()}
            className="px-6 py-2.5 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-full font-medium hover:bg-white/20 transition-all flex items-center gap-2 text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download
          </button>
          <button
            onClick={() => {
              const linkedInUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(courseData.title)}&organizationName=Course%20Creator%20AI&issueYear=${new Date().getFullYear()}&issueMonth=${new Date().getMonth() + 1}`;
              window.open(linkedInUrl, '_blank');
            }}
            className="px-6 py-2.5 bg-[#0077b5] text-white rounded-full font-medium hover:bg-[#006399] transition-all flex items-center gap-2 text-sm shadow-lg"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            Add to LinkedIn
          </button>
        </div>
      </motion.div>
    </div>
  );
}
