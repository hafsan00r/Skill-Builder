import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, Award, ArrowRight, RotateCcw, ArrowLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

interface QuizProps {
  topicTitle?: string;
  questions: Question[];
  onComplete: (passed: boolean, scorePercent: number) => void;
  onCancel: () => void;
}

export default function Quiz({ topicTitle, questions, onComplete, onCancel }: QuizProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (index: number) => {
    const newAnswers = [...answers, index];
    setAnswers(newAnswers);
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const calculateScore = () => {
    let score = 0;
    answers.forEach((ans, i) => {
      if (ans === questions[i].correctAnswer) score++;
    });
    return score;
  };

  const score = calculateScore();
  const scorePercent = (score / questions.length) * 100;
  const passed = score >= 7; 

  const handleFinish = () => {
    if (passed) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
    onComplete(passed, scorePercent);
  };

  if (isFinished) {
    return (
      <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-slate-200/80 max-w-lg w-full text-center space-y-6">
        <div className="flex justify-center">
          {passed ? (
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
              <CheckCircle2 size={36} />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-200">
              <XCircle size={36} />
            </div>
          )}
        </div>

        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
            {topicTitle ? `Topic: ${topicTitle}` : 'Topic Assessment Outcome'}
          </span>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {passed ? 'Topic Knowledge Check Passed' : 'Assessment Incomplete'}
          </h2>
          <p className="text-sm font-semibold text-slate-600 mt-1">
            Final Score: {score} of {questions.length} ({Math.round(scorePercent)}%)
          </p>
        </div>

        {passed ? (
          <div className="p-4 bg-emerald-50/60 border border-emerald-200/80 rounded-xl text-left space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-800 font-semibold text-xs">
              <Award size={16} />
              <span>Topic Verified (+5 XP Earned)</span>
            </div>
            <p className="text-xs text-emerald-700 leading-relaxed">
              Congratulations! You demonstrated conceptual mastery for this topic. You have earned <strong>5 XP</strong> and the <strong>Hands-on Practical Task (+5 XP)</strong> is now unlocked on your curriculum roadmap!
            </p>
          </div>
        ) : (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-left space-y-1">
            <p className="text-xs text-slate-600 leading-relaxed">
              A minimum score of 70% (7/10) is required to earn the 5 XP and unlock the hands-on practical task. Review the topic resource and re-attempt.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-2.5 pt-2">
          <button 
            onClick={handleFinish}
            className={`w-full py-2.5 px-4 rounded-lg font-semibold text-xs transition-colors shadow-xs flex items-center justify-center gap-2 ${
              passed 
                ? 'bg-slate-900 text-white hover:bg-slate-800' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            <span>{passed ? 'Proceed to Practical Task' : 'Re-take Assessment'}</span>
            {passed ? <ArrowRight size={14} /> : <RotateCcw size={14} />}
          </button>
          
          <button 
            onClick={onCancel}
            className="w-full py-2 bg-transparent hover:bg-slate-50 text-slate-500 rounded-lg font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <ArrowLeft size={13} />
            <span>Return to Curriculum Roadmap</span>
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentStep];

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200/80 max-w-2xl w-full">
      {/* Quiz Header Bar */}
      <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
              Topic Quiz (+5 XP)
            </span>
            {topicTitle && (
              <span className="text-xs font-semibold text-slate-700 truncate max-w-[200px] sm:max-w-xs">
                {topicTitle}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Question {currentStep + 1} of {questions.length} (Strictly from this topic)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-28 sm:w-36 h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            />
          </div>
          <button 
            onClick={onCancel}
            className="text-xs text-slate-400 hover:text-slate-600 font-medium ml-2"
          >
            Exit
          </button>
        </div>
      </div>

      {/* Question */}
      <h3 className="text-lg font-bold text-slate-900 mb-6 leading-snug tracking-tight">
        {q.question}
      </h3>

      {/* Options List */}
      <div className="space-y-3">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(i)}
            className="w-full text-left p-4 rounded-xl border border-slate-200/80 hover:border-indigo-500 hover:bg-indigo-50/30 transition-all flex items-start gap-3.5 group"
          >
            <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-600 text-xs font-bold flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              {String.fromCharCode(65 + i)}
            </span>
            <span className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed pt-0.5">
              {opt}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

