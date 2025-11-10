import React from 'react';
import { CheckCircle, XCircle, Home } from 'lucide-react';
import Button from '../components/Button';

const ResultPage = ({ score, total, onRestart }) => {
  const percentage = Math.round((score / total) * 100);
  const passed = percentage >= 60;
  const statusText = passed ? "Congratulations, you passed!" : "Keep practicing, you did not pass this time.";
  const statusColor = passed ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100';
  const StatusIcon = passed ? CheckCircle : XCircle;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-lg bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 text-center">
        <StatusIcon className={`w-16 h-16 mx-auto mb-6 ${passed ? 'text-green-500' : 'text-red-500'}`} />
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Exam Results</h1>
        <p className={`text-lg font-semibold mb-6 px-4 py-2 rounded-xl w-fit mx-auto ${statusColor}`}>
          {statusText}
        </p>
        <div className="mb-8 space-y-3">
          <div className="text-4xl font-black text-indigo-600">{percentage}%</div>
          <div className="text-xl text-gray-700">
            Score: <span className="font-bold">{score} out of {total}</span>
          </div>
        </div>
        <Button onClick={onRestart} className="w-full max-w-xs mx-auto flex items-center justify-center">
          <Home className="w-4 h-4 mr-2" />
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default ResultPage;
