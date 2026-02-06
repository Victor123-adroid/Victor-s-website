export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Technical' | 'Soft' | 'Creative';
  fullMark: number;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}