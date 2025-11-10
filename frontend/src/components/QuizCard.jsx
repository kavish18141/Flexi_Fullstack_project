import React from 'react';
import { Zap } from 'lucide-react';
import Button from './Button';

const QuizCard = ({ quiz, onStart }) => {
  const Icon = quiz.icon;
  const colorClass = quiz.difficulty === 'Hard' ? 'text-red-600 bg-red-100' :
    quiz.difficulty === 'Medium' ? 'text-yellow-600 bg-yellow-100' :
    'text-green-600 bg-green-100';
  const isGenerated = quiz.generated;

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col transition-all duration-300 hover:shadow-2xl hover:scale-[1.01] border border-gray-100">
      <div className="flex items-center space-x-4 mb-4">
        <Icon className={`w-8 h-8 ${isGenerated ? 'text-green-600' : 'text-indigo-600'}`} />
        <h3 className="text-xl font-bold text-gray-800">{quiz.title}</h3>
      </div>
      {isGenerated && (
        <span className="text-xs font-medium px-3 py-1 rounded-full w-fit bg-green-50 text-green-700 mb-2 border border-green-200">
          ✨ AI Generated
        </span>
      )}
      <div className="flex justify-between text-sm text-gray-600 mb-4">
        <span className="flex items-center">
          <Zap className="w-4 h-4 mr-1 text-indigo-400" />
          {quiz.questions} Questions
        </span>
        <span className="flex items-center">
          <svg className="w-4 h-4 mr-1 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          {quiz.duration} Mins
        </span>
      </div>
      <div className={`text-xs font-medium px-3 py-1 rounded-full w-fit ${colorClass} mb-4`}>
        {quiz.difficulty}
      </div>
      <Button onClick={() => onStart(quiz.id)} className="w-full mt-auto">
        Start Exam
      </Button>
    </div>
  );
};

export default QuizCard;
