import { randomUUID } from 'crypto';

import {
  DashboardSummary,
  MiniTest,
  MiniTestQuestion,
  StudyPlan,
  Subject,
  TrialExam,
  User,
} from '../src/types';

const makeQuestions = (topicId: string): MiniTestQuestion[] => [
  {
    id: randomUUID(),
    question: `${topicId} konusu için temel kazanım sorusu`,
    options: ['A', 'B', 'C', 'D'],
    answerIndex: 1,
    difficulty: 'easy',
  },
  {
    id: randomUUID(),
    question: `${topicId} konusu için orta seviye soru`,
    options: ['A', 'B', 'C', 'D'],
    answerIndex: 2,
    difficulty: 'medium',
  },
  {
    id: randomUUID(),
    question: `${topicId} konusu için zor soru`,
    options: ['A', 'B', 'C', 'D'],
    answerIndex: 3,
    difficulty: 'hard',
  },
];

export const mockSubjects: Subject[] = [
  {
    id: 'math',
    title: 'Matematik',
    weeklyHoursRecommended: 12,
    topics: [
      {
        id: 'math-functions',
        title: 'Fonksiyonlar',
        description: 'Fonksiyon kavramı, grafikler, ters fonksiyon',
        mastery: 0.68,
        videos: [
          {
            id: randomUUID(),
            title: 'Fonksiyonlara giriş',
            url: 'https://youtube.com/watch?v=mock1',
            duration: 780,
            channel: 'YKS Akatem',
          },
          {
            id: randomUUID(),
            title: 'Grafik analizi taktikleri',
            url: 'https://youtube.com/watch?v=mock2',
            duration: 820,
            channel: 'Matematik Plus',
          },
        ],
        testId: 'test-math-functions',
      },
      {
        id: 'math-integral',
        title: 'Türev ve İntegral',
        description: 'TYT/AYT türev ve integral soru tipleri',
        mastery: 0.41,
        videos: [
          {
            id: randomUUID(),
            title: 'Türevde en çok çıkan sorular',
            url: 'https://youtube.com/watch?v=mock3',
            duration: 900,
            channel: 'AYT Pro',
          },
        ],
        testId: 'test-math-integral',
      },
    ],
  },
  {
    id: 'physics',
    title: 'Fizik',
    weeklyHoursRecommended: 6,
    topics: [
      {
        id: 'physics-motion',
        title: 'Hareket',
        description: 'TYT hareket ve ivme soruları',
        mastery: 0.55,
        videos: [
          {
            id: randomUUID(),
            title: 'Hareket - hızlı tekrar',
            url: 'https://youtube.com/watch?v=mock4',
            duration: 640,
            channel: 'Fizik B',
          },
        ],
        testId: 'test-physics-motion',
      },
    ],
  },
];

export const mockTests: MiniTest[] = mockSubjects.flatMap((subject) =>
  subject.topics.map((topic) => ({
    id: topic.testId,
    topicId: topic.id,
    title: `${topic.title} Mini Testi`,
    questions: makeQuestions(topic.id),
  })),
);

export const mockStudyPlan: StudyPlan = {
  id: randomUUID(),
  userId: 'user-1',
  weekStart: new Date().toISOString(),
  tasks: [
    {
      id: randomUUID(),
      topicId: 'math-functions',
      title: 'Fonksiyon grafik analizi',
      scheduledAt: new Date().toISOString(),
      durationMinutes: 45,
      status: 'pending',
    },
    {
      id: randomUUID(),
      topicId: 'physics-motion',
      title: 'Hareket soru çözümü',
      scheduledAt: new Date().toISOString(),
      durationMinutes: 30,
      status: 'completed',
    },
  ],
};

export const mockDashboardSummary: DashboardSummary = {
  tasksCompletedThisWeek: 9,
  totalStudyMinutes: 780,
  streakDays: 14,
  recommendedTopics: [
    {
      topicId: 'math-integral',
      title: 'Türev ve İntegral',
      reason: 'Son mini testte başarı %45',
    },
    {
      topicId: 'physics-motion',
      title: 'Hareket',
      reason: 'Son denemede en düşük net',
    },
  ],
  upcomingTasks: mockStudyPlan.tasks,
};

export const mockTrials: TrialExam[] = [
  {
    id: randomUUID(),
    name: 'Eylül TYT Denemesi',
    date: '2025-09-15',
    tytNet: 72,
    aytSayNet: 38,
    aytSozNet: 0,
    aytEaNet: 0,
  },
  {
    id: randomUUID(),
    name: 'Ekim Karma Denemesi',
    date: '2025-10-20',
    tytNet: 78,
    aytSayNet: 41,
    aytSozNet: 12,
    aytEaNet: 24,
  },
];

export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'student@yks360.com',
    fullName: 'Deneme Öğrencisi',
    hashedPassword:
      '$2b$10$Cg0GW2oDkaq8g9OX/DW6tel/cCgoZDn9B6eNwnxQ9ebtY7c2.No.W', // password: YKS360!
    role: 'student',
    goal: {
      track: 'TYT+AYT',
      targetScore: 520,
      dailyStudyMinutes: 300,
    },
  },
  {
    id: 'admin-1',
    email: 'admin@yks360.com',
    fullName: 'YKS360 Admin',
    hashedPassword:
      '$2b$10$Cg0GW2oDkaq8g9OX/DW6tel/cCgoZDn9B6eNwnxQ9ebtY7c2.No.W', // password: YKS360!
    role: 'admin',
    goal: {
      track: 'TYT',
      targetScore: 0,
      dailyStudyMinutes: 0,
    },
  },
];


