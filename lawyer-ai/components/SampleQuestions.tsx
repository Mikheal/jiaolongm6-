'use client';

import { SAMPLE_QUESTIONS } from '@/lib/legal-prompts';

interface SampleQuestionsProps {
  onSelectQuestion: (question: string) => void;
}

export default function SampleQuestions({ onSelectQuestion }: SampleQuestionsProps) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Common Questions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {SAMPLE_QUESTIONS.map((question, index) => (
          <button
            key={index}
            onClick={() => onSelectQuestion(question)}
            className="p-3 text-left text-sm bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition-all duration-200 text-gray-700"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
