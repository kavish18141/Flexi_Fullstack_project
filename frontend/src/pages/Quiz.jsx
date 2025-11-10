import React, { useState, useMemo } from 'react';
import { useQuiz } from '../context/QuizContext';
import Button from '../components/Button';

const QuizPage = ({ quizId, onFinish }) => {
  const { questions: allQuestions, quizzes } = useQuiz();
  
  const quizDetails = useMemo(() => {
    return quizzes.find(q => q.id === quizId);
  }, [quizId, quizzes]);

  const questions = useMemo(() => allQuestions.filter(q => q.quizId === quizId), [quizId, allQuestions]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const handleAnswerSelect = (option) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: option
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (!isFinished) {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.answer) {
        correctCount++;
      }
    });
    setIsFinished(true);
    onFinish({ score: correctCount, total: totalQuestions });
  };

  if (!quizDetails || questions.length === 0) return <div>Quiz not found or empty.</div>;

  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const isAnswered = !!selectedAnswers[currentQuestion.id];

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8">
      <div className="max-w-3xl mx-auto bg-white p-6 md:p-10 rounded-3xl shadow-2xl">
        <div className="mb-6 pb-4 border-b border-gray-200">
          <h1 className="text-3xl font-bold text-indigo-600">{quizDetails.title}</h1>
          <div className="text-gray-600 mt-1">Question {currentQuestionIndex + 1} of {totalQuestions}</div>
        </div>
        <div className="mb-6">
          <div className="h-2 bg-gray-200 rounded-full">
            <div
              className="h-2 bg-indigo-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
        <div className="mb-8">
          <p className="text-xl font-semibold text-gray-800 mb-6">{currentQuestion.question}</p>
          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                className={`w-full p-4 text-left border rounded-xl transition-all duration-200 ${
                  selectedAnswers[currentQuestion.id] === option
                    ? 'bg-indigo-50 border-indigo-600 ring-2 ring-indigo-500 text-indigo-800 font-medium'
                    : 'bg-white border-gray-300 hover:bg-gray-50 text-gray-700'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <Button
            primary={false}
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            Previous
          </Button>
          <div className="text-sm text-gray-500">
            {isAnswered ? 'Answer selected.' : 'Please select an answer.'}
          </div>
          <Button
            onClick={handleNext}
            disabled={!isAnswered}
            className={currentQuestionIndex === totalQuestions - 1 ? 'bg-green-600 hover:bg-green-700' : ''}
          >
            {currentQuestionIndex === totalQuestions - 1 ? 'Submit & View Results' : 'Next Question'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
