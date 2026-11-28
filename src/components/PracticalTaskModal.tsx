import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  X, 
  Sparkles, 
  Award, 
  Terminal, 
  ArrowRight, 
  HelpCircle,
  Clock,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PracticalTask } from '../types';
import { getTutorResponse } from '../lib/gemini';

interface PracticalTaskModalProps {
  stepTitle: string;
  task: PracticalTask;
  onCompleteTask: (submissionText: string) => Promise<void>;
  onClose: () => void;
}

export const PracticalTaskModal: React.FC<PracticalTaskModalProps> = ({
  stepTitle,
  task,
  onCompleteTask,
  onClose,
}) => {
  const [submission, setSubmission] = useState(task.submissionText || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mentorQuestion, setMentorQuestion] = useState('');
  const [mentorAnswer, setMentorAnswer] = useState<string | null>(null);
  const [isAskingMentor, setIsAskingMentor] = useState(false);
  const [showMentorSection, setShowMentorSection] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submission.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      await onCompleteTask(submission.trim());
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error("Error completing practical task:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAskMentor = async () => {
    if (!mentorQuestion.trim() || isAskingMentor) return;
    try {
      setIsAskingMentor(true);
      const prompt = `Student question regarding practical task "${task.title}" for topic "${stepTitle}": ${mentorQuestion}. Provide clear, encouraging, practical guidance and hints without doing all the work for them.`;
      const reply = await getTutorResponse(prompt, `Topic: ${stepTitle}. Task: ${task.description}`);
      setMentorAnswer(reply || "Break the task into incremental steps and verify your inputs.");
    } catch (err) {
      console.error(err);
      setMentorAnswer("Ensure your solution strictly meets the deliverable requirements and tests edge cases.");
    } finally {
      setIsAskingMentor(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-white w-full max-w-3xl rounded-2xl shadow-xl border border-slate-200 overflow-hidden my-8"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 shrink-0">
              <Terminal size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                  Practical Task (+5 XP)
                </span>
                <span className="text-xs font-semibold text-slate-500 truncate max-w-xs">
                  {stepTitle}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight mt-0.5">
                {task.title}
              </h2>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Status Banner */}
          {task.isCompleted ? (
            <div className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={22} className="text-emerald-600" />
                <div>
                  <h4 className="text-xs font-bold text-emerald-900">Task Completed (+5 XP Awarded)</h4>
                  <p className="text-[11px] text-emerald-700">
                    Your deliverable was submitted and verified on {task.completedAt ? new Date(task.completedAt).toLocaleDateString() : 'recent completion'}.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100/70 text-emerald-800 text-xs font-bold">
                <Award size={13} />
                <span>5 XP</span>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles size={20} className="text-indigo-600" />
                <div>
                  <h4 className="text-xs font-bold text-indigo-900">Hands-on Execution Milestone</h4>
                  <p className="text-[11px] text-indigo-700">
                    Step 2 of 2 for this module. Follow instructions below and submit your work to earn the remaining <strong>5 points</strong>.
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-indigo-700 bg-white px-2.5 py-1 rounded-md border border-indigo-200 shadow-xs">
                Reward: +5 XP
              </span>
            </div>
          )}

          {/* Task Description & Overview */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Task Objective
            </h3>
            <p className="text-sm font-medium text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200/60">
              {task.description}
            </p>
          </div>

          {/* Instructions */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Implementation Instructions
            </h3>
            <div className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-xs leading-relaxed space-y-1 whitespace-pre-line border border-slate-800 shadow-inner">
              {task.instructions}
            </div>
          </div>

          {/* Expected Deliverable */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Required Deliverable
            </h3>
            <div className="p-3.5 bg-amber-50/60 border border-amber-200/70 rounded-xl text-xs text-amber-900 leading-relaxed font-medium">
              <strong>Deliverable:</strong> {task.deliverable}
            </div>
          </div>

          {/* Submission Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="task-submission" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Your Submission & Work Proof
              </label>
              <span className="text-[11px] text-slate-400 font-medium">
                {submission.length} characters
              </span>
            </div>

            <textarea
              id="task-submission"
              rows={5}
              disabled={task.isCompleted}
              value={submission}
              onChange={(e) => setSubmission(e.target.value)}
              placeholder="Paste your source code, CLI output log, configuration file, design rationale, or project link here..."
              className={`w-full p-4 rounded-xl border text-xs sm:text-sm font-mono transition-all outline-hidden ${
                task.isCompleted 
                  ? 'bg-slate-50 text-slate-600 border-slate-200' 
                  : 'bg-white text-slate-900 border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
              }`}
            />

            {!task.isCompleted && (
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setShowMentorSection(!showMentorSection)}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5"
                >
                  <HelpCircle size={14} />
                  <span>{showMentorSection ? 'Hide Mentor Assistance' : 'Need guidance on this task?'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!submission.trim() || isSubmitting}
                    className="px-5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg transition-all shadow-xs flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Saving & Awarding XP...</span>
                    ) : (
                      <>
                        <span>Submit & Claim 5 XP</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>

          {/* Optional Mentor Assistance */}
          {showMentorSection && !task.isCompleted && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                <Sparkles size={14} className="text-indigo-600" />
                <span>AI Technical Mentor Assistance</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={mentorQuestion}
                  onChange={(e) => setMentorQuestion(e.target.value)}
                  placeholder="Ask for a concept hint, code architecture tips, or clarification..."
                  className="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg outline-hidden focus:border-indigo-500"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAskMentor();
                    }
                  }}
                />
                <button
                  type="button"
                  disabled={!mentorQuestion.trim() || isAskingMentor}
                  onClick={handleAskMentor}
                  className="px-3 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 disabled:opacity-50 flex items-center gap-1"
                >
                  <Send size={12} />
                  <span>Ask</span>
                </button>
              </div>

              {mentorAnswer && (
                <div className="p-3 bg-white border border-slate-200/80 rounded-lg text-xs text-slate-700 leading-relaxed">
                  <p className="font-semibold text-slate-900 mb-1">Mentor Guidance:</p>
                  <p className="whitespace-pre-line">{mentorAnswer}</p>
                </div>
              )}
            </motion.div>
          )}

          {task.isCompleted && (
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors"
              >
                Close & Return to Roadmap
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
