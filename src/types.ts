export type ClassLevel = '10' | '11' | '12';

export interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  duration: string;
  videoUrl: string; // YouTube embed ID or full embed URL
  isFree: boolean;
  notesContent: string; // Markdown text or plain text summary representing a PDF
  assignmentQuestion: string;
}

export interface Season {
  id: string;
  title: string;
  subject: 'History' | 'Geography' | 'Civics' | 'Economics';
  episodes: Episode[];
}

export interface Curriculum {
  [key: string]: Season[];
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  category: 'History' | 'Civics' | 'Geography';
}

export interface MapPin {
  id: string;
  state: string;
  x: number; // Percent positioning inside the SVG map box
  y: number; // Percent positioning inside the SVG map box
  resourceType: string;
  description: string;
  details: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed option
  explanation: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  score: number;
  avatarUrl?: string;
  badge?: string;
}

export interface VaultItem {
  id: string;
  title: string;
  subject: string;
  type: 'PDF Guide' | 'Map Cheat-Sheet' | 'Board Blueprint';
  size: string;
  locked: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}
