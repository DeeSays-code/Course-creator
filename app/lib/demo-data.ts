import { ContentItem, Course, SessionInsights } from './types';

export const sessionInsights: SessionInsights = {
  clientName: "Sarah Chen",
  profile: "Mid-level manager transitioning to senior leadership role, seeking to improve delegation and team management skills",
  topics: [
    "Delegation frameworks and decision-making",
    "Time management strategies for leaders",
    "Team communication best practices",
    "Building accountability systems"
  ],
  gaps: [
    "Implementing effective feedback loops",
    "Designing accountability systems that scale",
    "Handling difficult conversations with confidence",
    "Conflict resolution frameworks"
  ],
  recommendedPath: "Foundation (3 lessons) → Application (5 lessons) → Mastery (2 lessons)"
};

export const contentLibrary: ContentItem[] = [
  // Foundation content
  { id: "c1", type: "video", title: "The Delegation Mindset", duration: "12 min", icon: "PlayCircle" },
  { id: "c2", type: "document", title: "Delegation Decision Matrix", icon: "FileText" },
  { id: "c3", type: "video", title: "Common Delegation Mistakes", duration: "8 min", icon: "PlayCircle" },

  // Application content
  { id: "c4", type: "video", title: "Building Accountability Loops", duration: "15 min", icon: "PlayCircle" },
  { id: "c5", type: "template", title: "Weekly Check-in Template", icon: "FileCheck" },
  { id: "c6", type: "video", title: "Effective Feedback Techniques", duration: "18 min", icon: "PlayCircle" },
  { id: "c7", type: "document", title: "Feedback Framework Guide", icon: "FileText" },
  { id: "c8", type: "template", title: "1-on-1 Meeting Agenda", icon: "FileCheck" },
  { id: "c9", type: "video", title: "Handling Difficult Conversations", duration: "22 min", icon: "PlayCircle" },

  // Mastery content
  { id: "c10", type: "video", title: "Advanced Leadership Strategies", duration: "20 min", icon: "PlayCircle" },
  { id: "c11", type: "video", title: "Conflict Resolution Mastery", duration: "25 min", icon: "PlayCircle" },

  // Additional library content (for "Add Content" feature)
  { id: "c12", type: "video", title: "Time Blocking for Leaders", duration: "14 min", icon: "PlayCircle" },
  { id: "c13", type: "document", title: "Priority Matrix Worksheet", icon: "FileText" },
  { id: "c14", type: "video", title: "Saying No Gracefully", duration: "9 min", icon: "PlayCircle" },
  { id: "c15", type: "video", title: "Team Communication Best Practices", duration: "16 min", icon: "PlayCircle" },
  { id: "c16", type: "template", title: "Communication Preferences Survey", icon: "FileCheck" },
  { id: "c17", type: "document", title: "Active Listening Checklist", icon: "FileText" },
  { id: "c18", type: "video", title: "Leading Effective Meetings", duration: "13 min", icon: "PlayCircle" },
  { id: "c19", type: "template", title: "Meeting Outcomes Template", icon: "FileCheck" },
  { id: "c20", type: "video", title: "Building Trust with Your Team", duration: "17 min", icon: "PlayCircle" },
  { id: "c21", type: "document", title: "Leadership Values Exercise", icon: "FileText" },
  { id: "c22", type: "video", title: "Emotional Intelligence for Leaders", duration: "19 min", icon: "PlayCircle" },
  { id: "c23", type: "template", title: "Performance Review Template", icon: "FileCheck" },
  { id: "c24", type: "video", title: "Coaching vs Managing", duration: "11 min", icon: "PlayCircle" },
  { id: "c25", type: "document", title: "Team Development Roadmap", icon: "FileText" }
];

export const initialCourseStructure: Course = {
  title: "Delegation Mastery: Your Custom Path",
  welcomeMessage: `Hi Sarah,

Based on our session together, I've curated a personalized learning path specifically designed to address your delegation goals and leadership transition.

This course will guide you from foundational concepts through practical application, ensuring you build the confidence and systems needed to delegate effectively.

Let's get started!`,
  modules: [
    {
      id: "m1",
      title: "Foundation - Understanding Delegation",
      contentIds: ["c1", "c2", "c3"]
    },
    {
      id: "m2",
      title: "Application - Building Your System",
      contentIds: ["c4", "c5", "c6", "c7", "c8"]
    },
    {
      id: "m3",
      title: "Mastery - Advanced Techniques",
      contentIds: ["c10", "c11"]
    }
  ],
  settings: {
    coverStyle: "dark",
    accessDuration: "30",
    includeCertificate: true,
    endCTA: "Ready to go deeper? Book your next coaching session →"
  }
};
