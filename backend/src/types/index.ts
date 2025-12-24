export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  email: string;
  fullName: string;
  hashedPassword: string;
  role: UserRole;
  goal: StudyGoal;
}

export interface StudyGoal {
  track: 'TYT' | 'AYT' | 'TYT+AYT';
  targetScore: number;
  dailyStudyMinutes: number;
}

export interface VideoResource {
  id: string;
  title: string;
  url: string;
  duration: number;
  channel: string;
}

export interface MiniTestQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MiniTest {
  id: string;
  topicId: string;
  title: string;
  questions: MiniTestQuestion[];
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  mastery: number;
  videos: VideoResource[];
  testId: string;
}

export interface Subject {
  id: string;
  title: string;
  weeklyHoursRecommended: number;
  topics: Topic[];
}

export interface StudyTask {
  id: string;
  topicId: string;
  title: string;
  scheduledAt: string;
  durationMinutes: number;
  status: 'pending' | 'completed' | 'skipped';
}

export interface StudyPlan {
  id: string;
  userId: string;
  weekStart: string;
  tasks: StudyTask[];
}

export interface TrialExam {
  id: string;
  name: string;
  date: string;
  tytNet: number;
  aytSayNet: number;
  aytSozNet: number;
  aytEaNet: number;
}

export interface DashboardSummary {
  tasksCompletedThisWeek: number;
  totalStudyMinutes: number;
  streakDays: number;
  recommendedTopics: Array<{
    topicId: string;
    title: string;
    reason: string;
  }>;
  upcomingTasks: StudyTask[];
}

export interface AdminMetricEntry {
  label: string;
  value: number;
  delta?: number;
}


