'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Course, DemoStep } from './lib/types';
import { initialCourseStructure } from './lib/demo-data';

// Component imports (will be created in Phase 4)
import Landing from './components/landing';
import UploadZone from './components/upload-zone';
import Processing from './components/processing';
import AIAnalysis from './components/ai-analysis';
import ContentMapping from './components/content-mapping';
import CourseBuilder from './components/course-builder';
import FinalSettings from './components/final-settings';
import ClientPreview from './components/client-preview';
import SuccessModal from './components/success-modal';

export default function Home() {
  // State management
  const [currentStep, setCurrentStep] = useState<DemoStep>('landing');
  const [courseData, setCourseData] = useState<Course>(initialCourseStructure);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Navigation handlers
  const goToStep = (step: DemoStep) => {
    setCurrentStep(step);
  };

  const nextStep = () => {
    const stepOrder: DemoStep[] = [
      'landing',
      'upload',
      'processing',
      'analysis',
      'mapping',
      'builder',
      'settings',
      'preview',
      'success',
    ];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1]);
    }
  };

  const previousStep = () => {
    const stepOrder: DemoStep[] = [
      'landing',
      'upload',
      'processing',
      'analysis',
      'mapping',
      'builder',
      'settings',
      'preview',
      'success',
    ];
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  // Course data update handler
  const updateCourseData = (updates: Partial<Course>) => {
    setCourseData((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  // Animation variants for page transitions
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2,
        ease: 'easeIn',
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {currentStep === 'landing' && (
            <Landing onStart={() => goToStep('upload')} />
          )}

          {currentStep === 'upload' && (
            <UploadZone
              onUploadComplete={(file) => {
                setUploadedFile(file);
                goToStep('processing');
              }}
            />
          )}

          {currentStep === 'processing' && (
            <Processing onComplete={() => goToStep('analysis')} />
          )}

          {currentStep === 'analysis' && (
            <AIAnalysis onContinue={() => goToStep('mapping')} />
          )}

          {currentStep === 'mapping' && (
            <ContentMapping onComplete={() => goToStep('builder')} />
          )}

          {currentStep === 'builder' && (
            <CourseBuilder
              courseData={courseData}
              onUpdateCourse={updateCourseData}
              onContinue={() => goToStep('settings')}
              onBack={previousStep}
            />
          )}

          {currentStep === 'settings' && (
            <FinalSettings
              courseData={courseData}
              onUpdateCourse={updateCourseData}
              onContinue={() => goToStep('preview')}
              onBack={previousStep}
            />
          )}

          {currentStep === 'preview' && (
            <ClientPreview
              courseData={courseData}
              onContinue={() => goToStep('success')}
              onBack={previousStep}
            />
          )}

          {currentStep === 'success' && (
            <SuccessModal
              courseData={courseData}
              onClose={() => goToStep('builder')}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
