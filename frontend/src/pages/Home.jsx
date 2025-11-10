import React from 'react';
import { useQuiz } from '../context/QuizContext';
import QuizCard from '../components/QuizCard';
import QuizGenerator from '../components/QuizGenerator';
import Header from '../components/Header';
import Footer from '../components/Footer';

const HomePage = ({ onStartQuiz }) => {
  const { quizzes } = useQuiz();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Available Exams & Quizzes</h2>
        <div className="mb-10">
          <QuizGenerator />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quizzes.map(quiz => (
            <QuizCard key={quiz.id} quiz={quiz} onStart={onStartQuiz} />
          ))}
        </div>
        <div className="mt-12 p-6 bg-indigo-50 border border-indigo-200 rounded-xl shadow-inner">
          <h3 className="text-xl font-bold text-indigo-800 mb-2">Instructions</h3>
          <ul className="list-disc list-inside text-indigo-700 space-y-1 text-sm">
            <li>Click "Start Exam" to begin the selected quiz.</li>
            <li>Quizzes marked "AI Generated" are dynamic and based on your custom input.</li>
            <li>You must finish the quiz once started.</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
