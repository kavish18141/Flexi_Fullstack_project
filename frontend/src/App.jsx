import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { QuizProvider } from './context/QuizContext';
import AuthPage from './pages/Login';
import HomePage from './pages/Home';
import QuizPage from './pages/Quiz';
import ResultPage from './pages/Results';
import Loading from './components/Loading';
import ErrorBoundary from './components/ErrorBoundary';

const AppContent = () => {
  const { isAuthenticated, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [currentQuizId, setCurrentQuizId] = useState(null);
  const [results, setResults] = useState(null);
  const [authMode, setAuthMode] = useState('login');

  useEffect(() => {
    if (!loading && isAuthenticated) {
      setCurrentPage('home');
    } else if (!loading && !isAuthenticated) {
      setCurrentPage('auth');
    }
  }, [isAuthenticated, loading]);

  const handleStartQuiz = (id) => {
    setCurrentQuizId(id);
    setResults(null);
    setCurrentPage('quiz');
  };

  const handleFinishQuiz = (scoreData) => {
    setResults(scoreData);
    setCurrentPage('results');
  };

  const handleRestart = () => {
    setCurrentPage('home');
    setCurrentQuizId(null);
    setResults(null);
  };

  if (loading) {
    return <Loading message="Loading your dashboard..." />;
  }

  let Content;
  if (!isAuthenticated) {
    Content = <AuthPage type={authMode} onSwitch={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} />;
  } else {
    switch (currentPage) {
      case 'home':
        Content = <HomePage onStartQuiz={handleStartQuiz} />;
        break;
      case 'quiz':
        Content = currentQuizId ? <QuizPage quizId={currentQuizId} onFinish={handleFinishQuiz} /> : <HomePage onStartQuiz={handleStartQuiz} />;
        break;
      case 'results':
        Content = results ? <ResultPage score={results.score} total={results.total} onRestart={handleRestart} /> : <HomePage onStartQuiz={handleStartQuiz} />;
        break;
      default:
        Content = <HomePage onStartQuiz={handleStartQuiz} />;
    }
  }

  return <div className="App font-sans min-h-screen">{Content}</div>;
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <QuizProvider>
          <AppContent />
        </QuizProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
