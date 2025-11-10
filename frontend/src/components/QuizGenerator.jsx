import React, { useState } from 'react';
import { Feather, Loader2 } from 'lucide-react';
import Button from './Button';
import { useQuiz } from '../context/QuizContext';

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=";
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ""; // Add your API key in .env file

const QUIZ_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING", description: "Concise and engaging title for the new quiz, max 5 words." },
    difficulty: { type: "STRING", enum: ["Easy", "Medium", "Hard", "Mixed"], description: "Overall difficulty level of the quiz." },
    questions: {
      type: "ARRAY",
      description: "A list of 5 multiple-choice questions.",
      items: {
        type: "OBJECT",
        properties: {
          question: { type: "STRING", description: "The quiz question." },
          options: { type: "ARRAY", items: { type: "STRING" }, description: "Exactly 4 options for the question." },
          answer: { type: "STRING", description: "The correct option text, must exactly match one option." }
        },
        required: ["question", "options", "answer"]
      }
    }
  },
  required: ["title", "difficulty", "questions"]
};

const fetchWithBackoff = async (url, options, maxRetries = 5, delay = 1000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        if (response.status === 429 || (response.status >= 502 && response.status <= 504)) {
          await new Promise(resolve => setTimeout(resolve, delay));
          delay *= 2;
          continue;
        }
        throw new Error(`API call failed with status: ${response.status}`);
      }
      return response;
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2;
    }
  }
};

const QuizGenerator = () => {
  const { addQuiz } = useQuiz();
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError('');

    if (!topic.trim()) {
      setError('Please enter a topic to generate a quiz.');
      return;
    }

    setIsLoading(true);

    const systemPrompt = "You are an expert academic quiz generator. Your task is to create a quiz based on the user's requested topic. The quiz must have exactly 5 multiple-choice questions, and each question must have exactly 4 options. Return the output STRICTLY as a JSON object that adheres to the provided schema.";
    const userQuery = `Create a 5-question multiple-choice quiz about the following topic: ${topic}.`;

    const payload = {
      contents: [{ parts: [{ text: userQuery }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: QUIZ_SCHEMA
      }
    };

    try {
      const response = await fetchWithBackoff(GEMINI_API_URL + API_KEY, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      const jsonText = result.candidates?.[0]?.content?.parts?.[0]?.text;

      if (jsonText) {
        const newQuizData = JSON.parse(jsonText);
        addQuiz(newQuizData);
        setTopic('');
      } else {
        throw new Error("API did not return structured JSON content.");
      }
    } catch (err) {
      console.error("Gemini API Error:", err);
      setError(`Failed to generate quiz: ${err.message}. Please try a different topic.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-indigo-200">
      <h3 className="text-xl font-bold text-indigo-700 mb-3 flex items-center">
        <Feather className="w-5 h-5 mr-2 text-indigo-500" />
        ✨ Dynamic Quiz Generator
      </h3>
      <p className="text-gray-600 mb-4 text-sm">
        Enter any subject to instantly create a custom 5-question quiz.
      </p>
      <form onSubmit={handleGenerate} className="space-y-4">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
          placeholder="Enter quiz topic (e.g., Python Data Structures)"
          disabled={isLoading}
          required
        />
        <Button type="submit" primary={true} disabled={isLoading || !topic.trim()} className="w-full flex items-center justify-center bg-green-600 hover:bg-green-700">
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating Quiz...
            </>
          ) : (
            'Generate Custom Quiz'
          )}
        </Button>
      </form>
      {error && (
        <div className="mt-4 bg-red-100 text-red-700 p-3 rounded-xl text-sm border border-red-200">
          {error}
        </div>
      )}
    </div>
  );
};

export default QuizGenerator;
