
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Question } from "./data/practiceQuestions";
import { exam, getQuestionScore } from "./data/examQuestions";

export interface ExamResult {
  id: string;
  timestamp: number;
  score: number;
  totalScore: number;
  pass: boolean;
  answers: Record<string, any>;
  wrongQuestions: string[];
  weakPoints: string[];
}

export interface User {
  name: string;
  email?: string;
}

interface AppState {
  // 用户状态
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  
  // 学习进度
  completedSections: string[];
  markSectionComplete: (sectionId: string) => void;
  
  // 练习状态
  currentChapter: number;
  currentQuestionIndex: number;
  practiceAnswers: Record<string, any>;
  setCurrentChapter: (chapterId: number) => void;
  setCurrentQuestionIndex: (index: number) => void;
  savePracticeAnswer: (questionId: string, answer: any) => void;
  clearPracticeAnswers: () => void;
  
  // 考试状态
  examInProgress: boolean;
  examStartTime: number | null;
  examAnswers: Record<string, any>;
  currentExamQuestionIndex: number;
  examResults: ExamResult[];
  startExam: () => void;
  saveExamAnswer: (questionId: string, answer: any) => void;
  setCurrentExamQuestionIndex: (index: number) => void;
  submitExam: () => ExamResult;
  clearExamState: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // 用户状态
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      
      // 学习进度
      completedSections: [],
      markSectionComplete: (sectionId) =>
        set((state) => {
          if (!state.completedSections.includes(sectionId)) {
            return { completedSections: [...state.completedSections, sectionId] };
          }
          return state;
        }),
      
      // 练习状态
      currentChapter: 1,
      currentQuestionIndex: 0,
      practiceAnswers: {},
      setCurrentChapter: (chapterId) =>
        set({ currentChapter: chapterId, currentQuestionIndex: 0 }),
      setCurrentQuestionIndex: (index) =>
        set({ currentQuestionIndex: index }),
      savePracticeAnswer: (questionId, answer) =>
        set((state) => ({
          practiceAnswers: { ...state.practiceAnswers, [questionId]: answer }
        })),
      clearPracticeAnswers: () => set({ practiceAnswers: {} }),
      
      // 考试状态
      examInProgress: false,
      examStartTime: null,
      examAnswers: {},
      currentExamQuestionIndex: 0,
      examResults: [],
      startExam: () =>
        set({
          examInProgress: true,
          examStartTime: Date.now(),
          examAnswers: {},
          currentExamQuestionIndex: 0
        }),
      saveExamAnswer: (questionId, answer) =>
        set((state) => ({
          examAnswers: { ...state.examAnswers, [questionId]: answer }
        })),
      setCurrentExamQuestionIndex: (index) =>
        set({ currentExamQuestionIndex: index }),
      submitExam: () => {
        const state = get();
        let score = 0;
        const wrongQuestions: string[] = [];
        const weakPointsMap: Record<string, number> = {};
        
        exam.questions.forEach((question) => {
          const userAnswer = state.examAnswers[question.id];
          const qScore = getQuestionScore(question);
          let correct = false;
          
          if (question.type === "multiple") {
            const userArr = Array.isArray(userAnswer) ? userAnswer : [];
            correct = userArr.length === question.answer.length && 
              userArr.every((a) => question.answer.includes(a));
          } else if (question.type === "judge") {
            correct = userAnswer === question.answer;
          } else if (question.type === "single") {
            correct = userAnswer === question.answer;
          } else {
            // 填空和编程简化处理
            correct = userAnswer === question.answer;
          }
          
          if (correct) {
            score += qScore;
          } else {
            wrongQuestions.push(question.id);
            const kp = question.knowledgePoint;
            weakPointsMap[kp] = (weakPointsMap[kp] || 0) + 1;
          }
        });
        
        const weakPoints = Object.entries(weakPointsMap)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([kp]) => kp);
        
        const result: ExamResult = {
          id: Date.now().toString(),
          timestamp: Date.now(),
          score,
          totalScore: exam.totalScore,
          pass: score >= exam.passScore,
          answers: { ...state.examAnswers },
          wrongQuestions,
          weakPoints
        };
        
        set((state) => ({
          examResults: [result, ...state.examResults],
          examInProgress: false,
          examStartTime: null
        }));
        
        return result;
      },
      clearExamState: () =>
        set({
          examInProgress: false,
          examStartTime: null,
          examAnswers: {},
          currentExamQuestionIndex: 0
        })
    }),
    {
      name: "python-learning-storage"
    }
  )
);
