export type ContentType = 'video' | 'document' | 'template' | 'tool';

export interface ContentItem {
  id: string;
  type: ContentType;
  title: string;
  duration?: string;  // e.g., "12 min" (only for videos)
  icon: string;       // lucide-react icon name
}

export interface Module {
  id: string;
  title: string;
  contentIds: string[];
}

export interface CourseSettings {
  coverStyle: 'dark' | 'light' | 'professional';
  accessDuration: '14' | '30' | 'unlimited';
  includeCertificate: boolean;
  endCTA: string;
}

export interface Course {
  title: string;
  welcomeMessage: string;
  modules: Module[];
  settings: CourseSettings;
}

export interface SessionInsights {
  clientName: string;
  profile: string;
  topics: string[];
  gaps: string[];
  recommendedPath: string;
}

export type DemoStep =
  | 'landing'
  | 'upload'
  | 'processing'
  | 'analysis'
  | 'mapping'
  | 'builder'
  | 'settings'
  | 'preview'
  | 'success';
