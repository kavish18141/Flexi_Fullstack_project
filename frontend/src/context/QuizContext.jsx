import React, { createContext, useContext, useState } from 'react';
import { Zap, Feather } from 'lucide-react';

const INITIAL_MOCK_QUIZZES = [
  { id: 1, title: "React Fundamentals", duration: 30, questions: 5, difficulty: "Medium", icon: Zap, generated: false },
  { id: 2, title: "JavaScript Core Concepts", duration: 45, questions: 8, difficulty: "Hard", icon: Zap, generated: false },
  { id: 3, title: "HTML & CSS Basics", duration: 20, questions: 4, difficulty: "Easy", icon: Zap, generated: false },
];

const INITIAL_QUIZ_QUESTIONS = [
  { id: 1, quizId: 1, question: "What is the primary way to manage state in a React function component?", options: ["this.state", "useState Hook", "Redux only", "props"], answer: "useState Hook" },
  { id: 2, quizId: 1, question: "Which hook is used for side effects in functional components?", options: ["useContext", "useEffect", "useReducer", "useCallback"], answer: "useEffect" },
  { id: 3, quizId: 1, question: "JSX stands for:", options: ["JavaScript XML", "JSON Syntax Extension", "JavaScript Extension", "JavaX"], answer: "JavaScript XML" },
  { id: 4, quizId: 1, question: "What is a 'prop' in React?", options: ["A function parameter", "A state variable", "An external library", "A way to pass data to components"], answer: "A way to pass data to components" },
  { id: 5, quizId: 1, question: "The virtual DOM is used for:", options: ["Server-side rendering", "Optimizing performance", "Routing", "Styling components"], answer: "Optimizing performance" },
  { id: 6, quizId: 2, question: "What does 'const' keyword do?", options: ["Declares a variable that can be reassigned", "Declares a variable with block scope", "Declares a variable that is constant and cannot be reassigned", "Declares a global variable"], answer: "Declares a variable that is constant and cannot be reassigned" },
  { id: 7, quizId: 2, question: "What is a closure?", options: ["An object property", "A function having access to its parent scope even after the parent function has closed", "A type of loop", "A way to import modules"], answer: "A function having access to its parent scope even after the parent function has closed" },
];

const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [idCounter, setIdCounter] = useState(100);
  const [quizzes, setQuizzes] = useState(INITIAL_MOCK_QUIZZES);
  const [questions, setQuestions] = useState(INITIAL_QUIZ_QUESTIONS);

  const addQuiz = (newQuizData) => {
    const newQuizId = idCounter;
    setIdCounter(prev => prev + 1);

    const newQuestions = newQuizData.questions.map((q, index) => ({
      id: newQuizId * 100 + index,
      quizId: newQuizId,
      question: q.question,
      options: q.options,
      answer: q.answer
    }));

    const newQuiz = {
      id: newQuizId,
      title: newQuizData.title,
      duration: newQuestions.length * 5,
      questions: newQuestions.length,
      difficulty: newQuizData.difficulty || 'Mixed',
      icon: Feather,
      generated: true,
    };

    setQuizzes(prev => [newQuiz, ...prev]);
    setQuestions(prev => [...prev, ...newQuestions]);
  };

  const value = { quizzes, questions, addQuiz };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};

export const useQuiz = () => useContext(QuizContext);
