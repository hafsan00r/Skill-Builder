import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { doc, getDoc, updateDoc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Roadmap, Step, PracticalTask, INITIAL_COURSES, TRACKS } from '../types';
import { adjustRoadmapForJobReady, generateQuiz } from '../lib/gemini';
import { Layout } from './Layout';
import { 
  ExternalLink, 
  Play, 
  BookOpen, 
  Layers, 
  CheckCircle2, 
  Lock, 
  Trophy, 
  Sparkles, 
  Camera, 
  Bot, 
  FileText, 
  Video, 
  Briefcase, 
  ArrowRight,
  Target,
  Award,
  Terminal,
  Shield,
  Palette,
  Server,
  Code2,
  BarChart3,
  Search,
  Check,
  CheckCircle,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import Quiz from './Quiz';
import { FlappyGame } from './FlappyGame';
import { PracticalTaskModal } from './PracticalTaskModal';
import confetti from 'canvas-confetti';

// Icon mapping for tracks
const TRACK_ICONS: { [key: string]: React.ReactNode } = {
  "Python Mastery": <Terminal className="w-5 h-5 text-indigo-600" />,
  "Graphic Design": <Palette className="w-5 h-5 text-pink-600" />,
  "SEO Specialist": <Search className="w-5 h-5 text-emerald-600" />,
  "Entrepreneurship": <Briefcase className="w-5 h-5 text-amber-600" />,
  "Linux Admin": <Server className="w-5 h-5 text-cyan-600" />,
  "Digital Marketing": <BarChart3 className="w-5 h-5 text-blue-600" />,
  "C++ Developer": <Code2 className="w-5 h-5 text-violet-600" />,
  "Cyber Security": <Shield className="w-5 h-5 text-rose-600" />
};

export default function AppContent() {
  const { profile, user } = useAuth();
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<{ stepIdx: number, topicTitle: string, questions: any[] } | null>(null);
  const [activePracticalTask, setActivePracticalTask] = useState<{ stepIdx: number, stepTitle: string, task: PracticalTask } | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'courses' | 'profile' | 'arcade'>('dashboard');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isGameOpen, setIsGameOpen] = useState(false);

  // Game cost: 10 XP deducted per session
  const handleGameStart = async () => {
    if (!user || !profile) return;
    const currentPoints = profile.totalPoints || 0;
    
    if (currentPoints < 10) {
      alert("Not enough XP! Go and study to earn more points.");
      setIsGameOpen(false);
      return;
    }
    
    await updateDoc(doc(db, 'users', user.uid), {
      totalPoints: currentPoints - 10
    });
  };

  const handleGameCrash = async () => {
    console.log("Simulator session ended.");
  };

  useEffect(() => {
    if (profile) {
      setEditName(profile.displayName || user?.displayName || '');
    }
  }, [profile, user]);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (file.size > 1024 * 540) {
      alert("File is too large. Please select an image under 500KB.");
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      await updateDoc(doc(db, 'users', user.uid), {
        photoURL: base64String
      });
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  // Ensure steps have practical tasks attached from INITIAL_COURSES
  const enrichRoadmapSteps = (roadmapData: Roadmap): Roadmap => {
    const courseSteps = (INITIAL_COURSES as any)[roadmapData.track]?.steps || [];
    let updated = false;

    const enrichedSteps: Step[] = roadmapData.steps.map((s, idx) => {
      const match = courseSteps.find((cs: any) => cs.id === s.id || cs.title === s.title) || courseSteps[idx];
      const defaultTask: PracticalTask = {
        title: `Practical Task: ${s.title}`,
        description: `Apply the core concepts of ${s.title} to create a functional deliverable.`,
        instructions: '1. Review the resource material.\n2. Implement the required workflow or code script.\n3. Test thoroughly and prepare your deliverable submission.',
        deliverable: 'Submit your solution code snippet, output execution log, or project documentation.',
        isCompleted: s.isCompleted || false
      };

      const practicalTask: PracticalTask = s.practicalTask || match?.practicalTask || defaultTask;
      const quizPassed = s.quizPassed !== undefined ? s.quizPassed : s.isCompleted;

      if (!s.practicalTask || s.quizPassed === undefined) {
        updated = true;
      }

      return {
        ...s,
        quizPassed,
        practicalTask
      };
    });

    if (updated) {
      updateDoc(doc(db, 'roadmaps', roadmapData.id), { steps: enrichedSteps });
    }

    return {
      ...roadmapData,
      steps: enrichedSteps
    };
  };

  useEffect(() => {
    if (profile?.currentRoadmapId) {
      const fetchRoadmap = async () => {
        const rDoc = await getDoc(doc(db, 'roadmaps', profile.currentRoadmapId!));
        if (rDoc.exists()) {
          const rawRoadmap = rDoc.data() as Roadmap;
          const enriched = enrichRoadmapSteps(rawRoadmap);
          setRoadmap(enriched);
          if (!activeTab) setActiveTab('dashboard');
        }
      };
      fetchRoadmap();
    } else {
      setActiveTab('courses');
    }
  }, [profile]);

  const handleJoinTrack = async (track: string) => {
    if (!user) return;
    setLoading(true);
    const initialSteps = (INITIAL_COURSES as any)[track]?.steps || [];
    const roadmapId = `${user.uid}_${track.replace(/\s+/g, '_')}`;
    const newRoadmap: Roadmap = {
      id: roadmapId,
      userId: user.uid,
      track,
      isJobReadyMode: false,
      steps: initialSteps.map((s: any) => ({ 
        ...s, 
        isCompleted: false,
        quizPassed: false,
        practicalTask: s.practicalTask || {
          title: `Practical Task: ${s.title}`,
          description: `Apply the core concepts of ${s.title} to create a functional deliverable.`,
          instructions: '1. Review the resource material.\n2. Implement the required workflow.\n3. Test thoroughly and prepare your submission.',
          deliverable: 'Submit your solution code snippet or documentation.',
          isCompleted: false
        }
      })),
      updatedAt: new Date().toISOString(),
    };

    await setDoc(doc(db, 'roadmaps', roadmapId), newRoadmap);
    await updateDoc(doc(db, 'users', user.uid), {
      currentRoadmapId: roadmapId
    });
    setRoadmap(newRoadmap);
    setActiveTab('dashboard');
    setLoading(false);
  };

  // Job Ready Mode - Now managed from Course Resources page
  const toggleJobReady = async () => {
    if (!roadmap || !user) return;
    setLoading(true);
    const newMode = !roadmap.isJobReadyMode;
    
    let updatedSteps = roadmap.steps;
    if (newMode) {
      try {
        const adjusted = await adjustRoadmapForJobReady(roadmap.steps, roadmap.track);
        if (adjusted && adjusted.length > 0) {
          updatedSteps = adjusted.map((s: any, idx: number) => ({
            ...s,
            id: s.id || `jr_${idx}`,
            isCompleted: false,
            quizPassed: false,
            practicalTask: {
              title: `Portfolio Milestone: ${s.title}`,
              description: s.description || 'Deliver a production-ready portfolio component with GitHub repository documentation.',
              instructions: '1. Create a dedicated GitHub repository.\n2. Implement the component with clean commits.\n3. Write a comprehensive README with setup instructions and architectural rationale.',
              deliverable: 'Submit your public GitHub repository URL and release notes.',
              isCompleted: false
            }
          }));
        }
      } catch (error: any) {
        console.warn("Falling back to local job ready enrichment", error);
      }
    } else {
      const standardSteps = (INITIAL_COURSES as any)[roadmap.track]?.steps || [];
      updatedSteps = standardSteps.map((s: any) => ({ 
        ...s, 
        isCompleted: false,
        quizPassed: false
      }));
    }

    const updatedRoadmap = {
      ...roadmap,
      isJobReadyMode: newMode,
      steps: updatedSteps.map((s: any) => ({ 
        ...s, 
        isCompleted: false,
        quizPassed: false 
      })),
      updatedAt: new Date().toISOString()
    };

    await updateDoc(doc(db, 'roadmaps', roadmap.id), updatedRoadmap);
    setRoadmap(updatedRoadmap);
    setLoading(false);
  };

  // Start Topic Quiz
  const startQuiz = async (stepIdx: number) => {
    const step = roadmap!.steps[stepIdx];
    setLoading(true);
    try {
      const quizData = await generateQuiz(step.title, step.description);
      setActiveQuiz({ 
        stepIdx, 
        topicTitle: step.title,
        questions: quizData.questions 
      });
    } catch (error: any) {
      console.error("Quiz generation error:", error);
      alert("Failed to initiate topic assessment. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  // Open Practical Task
  const openPracticalTask = (stepIdx: number) => {
    if (!roadmap) return;
    const step = roadmap.steps[stepIdx];
    const task = step.practicalTask || {
      title: `Practical Task: ${step.title}`,
      description: `Hands-on practical exercise covering ${step.title}.`,
      instructions: '1. Complete the implementation based on course resources.\n2. Verify the output.\n3. Submit your work.',
      deliverable: 'Submit your code or output notes.',
      isCompleted: false
    };

    setActivePracticalTask({
      stepIdx,
      stepTitle: step.title,
      task
    });
  };

  // 1. Quiz Completion -> +5 XP
  const handleQuizComplete = async (passed: boolean, scorePercent: number) => {
    if (!activeQuiz || !roadmap || !user) return;
    const stepIdx = activeQuiz.stepIdx;
    const step = roadmap.steps[stepIdx];
    const stepId = step.id;
    const newQuizScores = { ...(profile?.quizScores || {}), [stepId]: scorePercent };
    
    const newSteps = [...roadmap.steps];
    if (passed) {
      newSteps[stepIdx].quizPassed = true;
      newSteps[stepIdx].quizScore = scorePercent;
      
      const updatedRoadmap = { ...roadmap, steps: newSteps, updatedAt: new Date().toISOString() };
      await updateDoc(doc(db, 'roadmaps', roadmap.id), updatedRoadmap);
      
      // Award 5 points for passing quiz
      const newTotal = (profile?.totalPoints || 0) + 5;
      await updateDoc(doc(db, 'users', user.uid), {
        totalPoints: newTotal,
        quizScores: newQuizScores
      });

      setRoadmap(updatedRoadmap);
      setActiveQuiz(null);

      // Transition immediately into the Practical Task
      const taskToOpen = newSteps[stepIdx].practicalTask || {
        title: `Practical Task: ${step.title}`,
        description: `Apply the core concepts of ${step.title} to create a functional deliverable.`,
        instructions: '1. Review the resource material.\n2. Implement the required workflow or code script.\n3. Test thoroughly and prepare your deliverable submission.',
        deliverable: 'Submit your solution code snippet, output execution log, or project documentation.',
        isCompleted: false
      };

      setActivePracticalTask({
        stepIdx,
        stepTitle: step.title,
        task: taskToOpen
      });
    } else {
      setActiveQuiz(null);
    }
  };

  // 2. Practical Task Completion -> +5 XP
  const handleCompletePracticalTask = async (submissionText: string) => {
    if (!activePracticalTask || !roadmap || !user) return;
    const stepIdx = activePracticalTask.stepIdx;

    const newSteps = [...roadmap.steps];
    const updatedTask: PracticalTask = {
      ...activePracticalTask.task,
      isCompleted: true,
      submissionText,
      completedAt: new Date().toISOString()
    };

    newSteps[stepIdx].practicalTask = updatedTask;
    newSteps[stepIdx].isCompleted = true; // Both quiz (5pts) and practical task (5pts) completed!

    const updatedRoadmap = { ...roadmap, steps: newSteps, updatedAt: new Date().toISOString() };
    await updateDoc(doc(db, 'roadmaps', roadmap.id), updatedRoadmap);

    // Award 5 points for practical task
    const newTotal = (profile?.totalPoints || 0) + 5;
    await updateDoc(doc(db, 'users', user.uid), {
      totalPoints: newTotal
    });

    setRoadmap(updatedRoadmap);
    setActivePracticalTask({
      stepIdx,
      stepTitle: activePracticalTask.stepTitle,
      task: updatedTask
    });
  };

  // Active Quiz View
  if (activeQuiz) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center p-4 sm:p-8">
          <Quiz 
            topicTitle={activeQuiz.topicTitle}
            questions={activeQuiz.questions} 
            onComplete={handleQuizComplete}
            onCancel={() => setActiveQuiz(null)}
          />
        </div>
      </Layout>
    );
  }

  const completedCount = roadmap?.steps.filter(s => s.isCompleted).length || 0;
  const totalCount = roadmap?.steps.length || 0;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <>
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      progress={progressPercent}
    >
      <div className="p-4 sm:p-8 max-w-7xl mx-auto w-full grid grid-cols-12 gap-8">
        {/* Main Content Area */}
        <section className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          
          {/* TAB 1: LEARNING PATH */}
          {activeTab === 'dashboard' && (
            <>
              {/* Active Track Header Banner */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[11px] font-semibold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                        Active Curriculum
                      </span>
                      {roadmap?.isJobReadyMode && (
                        <span className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                          Job-Ready Mode
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                      {roadmap?.track || "No Active Track Selected"}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                      {roadmap 
                        ? "Curriculum structured for dual mastery: 5 XP for Topic Quiz + 5 XP for Hands-on Practical Task."
                        : "Select a career track from the Course Resources catalog to begin."}
                    </p>
                  </div>

                  {roadmap && (
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div className="text-sm font-semibold text-slate-900">
                        {completedCount} of {totalCount} Modules Complete
                      </div>
                      <div className="text-xs text-slate-500">
                        {Math.round(progressPercent)}% Overall Progress
                      </div>
                    </div>
                  )}
                </div>

                {/* Progress bar inside banner */}
                {roadmap && (
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {!roadmap ? (
                <div className="p-16 text-center bg-white rounded-2xl border border-slate-200/80 shadow-xs">
                  <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">No Track Selected</h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
                    Choose from 8 curated technical career paths in Course Resources to start learning for free.
                  </p>
                  <button 
                    onClick={() => setActiveTab('courses')} 
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors shadow-xs"
                  >
                    <span>Browse Course Resources</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Focus Break Announcement (Available when XP >= 10) */}
                  {(profile?.totalPoints || 0) >= 10 && (
                    <div className="bg-slate-900 rounded-xl p-5 text-white shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-lg bg-indigo-600/30 text-indigo-300 flex items-center justify-center shrink-0 border border-indigo-500/20">
                          <Sparkles size={20} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-semibold text-white">Focus Simulator Available</h4>
                            <span className="text-[10px] font-semibold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded border border-indigo-400/20">
                              Costs 10 XP
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">
                            You've earned {profile?.totalPoints} XP from your coursework. Take a quick concentration break.
                          </p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setIsGameOpen(true)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-500 transition-colors shrink-0 shadow-xs"
                      >
                        <Play size={13} fill="currentColor" />
                        <span>Play Game (-10 XP)</span>
                      </button>
                    </div>
                  )}

                  {/* Modules Milestone Header */}
                  <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Curriculum Milestones ({roadmap.steps.length})
                    </span>
                    <span className="text-xs text-indigo-600 font-medium">
                      5 XP Quiz + 5 XP Practical Task = 10 XP Total
                    </span>
                  </div>

                  {/* Steps List */}
                  <div className="space-y-4">
                    {roadmap.steps.map((step, idx) => {
                      const isLocked = idx > 0 && !roadmap.steps[idx - 1].isCompleted;
                      return (
                        <StepCard 
                          key={step.id}
                          idx={idx + 1}
                          step={step}
                          isLocked={isLocked}
                          onQuiz={() => startQuiz(idx)}
                          onPracticalTask={() => openPracticalTask(idx)}
                          themeMode={roadmap.isJobReadyMode ? 'job' : 'learn'}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}

          {/* TAB 2: COURSE RESOURCES (Includes Career Tracks & Job-Ready Mode) */}
          {activeTab === 'courses' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
                <span className="text-[11px] font-semibold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                  Course Resources & Catalog
                </span>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-2">
                  Course Resources & Tracks
                </h2>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed max-w-2xl">
                  Access 100% free official documentation, video courses, and configure Job-Ready Career Mode for GitHub portfolio milestones.
                </p>
              </div>

              {/* MIGRATED JOB-READY MODE SECTION */}
              {roadmap && (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100 shrink-0">
                        <Briefcase size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-slate-900 text-base">Job-Ready Career Mode</h3>
                          <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            roadmap.isJobReadyMode 
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}>
                            {roadmap.isJobReadyMode ? 'Active (Portfolio Mode)' : 'Standard Learning Mode'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-xl">
                          Converts theoretical study tasks into production-ready project milestones with GitHub repository guidelines and portfolio case studies for: <strong>{roadmap.track}</strong>.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-semibold text-slate-600 hidden sm:inline">
                        {roadmap.isJobReadyMode ? 'Mode Enabled' : 'Enable Mode'}
                      </span>
                      <button 
                        onClick={toggleJobReady}
                        disabled={loading}
                        aria-label="Toggle Job-Ready Career Mode"
                        className={`w-12 h-7 rounded-full relative flex items-center px-1 transition-colors ${
                          roadmap.isJobReadyMode ? 'bg-indigo-600' : 'bg-slate-300'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-xs transition-transform ${
                          roadmap.isJobReadyMode ? 'translate-x-5' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                    <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                      !roadmap.isJobReadyMode 
                        ? 'bg-indigo-50/50 border-indigo-200 text-indigo-950 font-medium' 
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}>
                      <strong className="block text-slate-900 mb-1">Standard Mode:</strong>
                      Focuses on core documentation, foundational theories, syntax masterclasses, and conceptual topic quizzes.
                    </div>
                    <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                      roadmap.isJobReadyMode 
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950 font-medium' 
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}>
                      <strong className="block text-slate-900 mb-1">Job-Ready Mode:</strong>
                      Prioritizes hands-on practical tasks, GitHub repositories, README documentation, and portfolio deliverables to impress hiring managers.
                    </div>
                  </div>
                </div>
              )}

              {/* Career Tracks Grid */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 tracking-tight mb-4">
                  Available Career Tracks
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {TRACKS.map((track, i) => {
                    const isActive = roadmap?.track === track;
                    const stepCount = (INITIAL_COURSES as any)[track]?.steps?.length || 4;
                    return (
                      <motion.div
                        key={track}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03 }}
                        className={`p-6 bg-white border rounded-xl transition-all flex flex-col justify-between ${
                          isActive 
                            ? 'border-indigo-600 ring-1 ring-indigo-600/20 shadow-xs' 
                            : 'border-slate-200/80 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                              {TRACK_ICONS[track] || <Code2 className="w-5 h-5 text-indigo-600" />}
                            </div>
                            {isActive && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">
                                <Check size={12} /> Active Track
                              </span>
                            )}
                          </div>

                          <h3 className="font-bold text-slate-900 text-base mb-1">{track}</h3>
                          <p className="text-xs text-slate-500 leading-relaxed mb-4">
                            Curated open-courseware path with topic quizzes, hands-on deliverables, and 5+5 XP scoring.
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-xs text-slate-400 font-medium">{stepCount} Modules</span>
                          <button
                            onClick={() => handleJoinTrack(track)}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                              isActive 
                                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' 
                                : 'bg-slate-900 text-white hover:bg-slate-800'
                            }`}
                          >
                            {isActive ? 'Go to Active Track' : 'Enroll in Track'}
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PROFILE */}
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-8">
              <div>
                <span className="text-[11px] font-semibold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                  Student Account
                </span>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight mt-2">Profile & Analytics</h2>
              </div>

              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-slate-100">
                <div className="relative group shrink-0">
                  {profile?.photoURL ? (
                    <img 
                      src={profile.photoURL} 
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-2xl object-cover border border-slate-200 shadow-xs" 
                      alt="Profile Avatar"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold shadow-xs">
                      {(profile?.displayName || user?.displayName || 'U')[0]}
                    </div>
                  )}
                  <label 
                    className="absolute -bottom-1 -right-1 w-7 h-7 bg-white text-slate-700 rounded-lg flex items-center justify-center cursor-pointer hover:bg-slate-100 shadow-sm border border-slate-200 transition-colors"
                    title="Change Photo"
                  >
                    {isUploading ? (
                      <div className="w-3.5 h-3.5 border-2 border-slate-400 border-t-indigo-600 rounded-full animate-spin" />
                    ) : (
                      <Camera size={14} />
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
                  </label>
                </div>
                
                <div className="text-center sm:text-left flex-1 min-w-0">
                  {isEditingProfile ? (
                    <div className="space-y-3 max-w-md">
                      <div>
                        <label className="text-xs font-semibold text-slate-500 block mb-1">Display Name</label>
                        <input 
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full text-base font-semibold text-slate-900 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={async () => {
                            if (!user) return;
                            setLoading(true);
                            await updateDoc(doc(db, 'users', user.uid), {
                              displayName: editName
                            });
                            setIsEditingProfile(false);
                            setLoading(false);
                          }}
                          className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors"
                        >
                          Save Changes
                        </button>
                        <button 
                          onClick={() => setIsEditingProfile(false)}
                          className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-200 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-center sm:justify-start gap-3">
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                          {profile?.displayName || user?.displayName || 'Student'}
                        </h3>
                        <button 
                          onClick={() => setIsEditingProfile(true)}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 underline-offset-2 hover:underline"
                        >
                          Edit
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{user?.email}</p>
                      
                      <div className="flex flex-wrap gap-3 pt-4 justify-center sm:justify-start">
                        <div className="px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200/80">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">Enrolled Track</span>
                          <span className="text-xs font-bold text-slate-800">{roadmap?.track || 'None selected'}</span>
                        </div>
                        <div className="px-3 py-1.5 bg-amber-50 rounded-lg border border-amber-200/80">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-700 block">Experience Balance</span>
                          <span className="text-xs font-bold text-amber-900">{profile?.totalPoints || 0} XP</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Statistics Grid */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">Performance Summary</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 bg-slate-50/80 border border-slate-200/80 rounded-xl">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Curriculum Progress</span>
                    <p className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
                      {Math.round(progressPercent)}%
                    </p>
                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-600 rounded-full"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-5 bg-slate-50/80 border border-slate-200/80 rounded-xl">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Modules Finished</span>
                    <p className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
                      {completedCount} <span className="text-sm font-normal text-slate-500">/ {totalCount}</span>
                    </p>
                    <span className="text-xs text-slate-400">Total milestones completed</span>
                  </div>

                  <div className="p-5 bg-slate-50/80 border border-slate-200/80 rounded-xl">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">Quiz Accuracy</span>
                    <p className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
                      {profile?.quizScores && Object.keys(profile.quizScores).length > 0 
                        ? Math.round(Object.values(profile.quizScores).reduce((a, b) => a + b, 0) / Object.keys(profile.quizScores).length)
                        : 0}%
                    </p>
                    <span className="text-xs text-slate-400">Average assessment score</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ARCADE / FOCUS BREAK */}
          {activeTab === 'arcade' && (
            <div className="min-h-[600px] flex flex-col items-center justify-center">
              {(profile?.totalPoints || 0) >= 10 || isGameOpen ? (
                <div className="w-full bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">Cognitive Focus Simulator</h3>
                      <p className="text-xs text-slate-500">Test reflexes and concentration between study milestones (Costs 10 XP)</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab('dashboard')}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-semibold transition-colors"
                    >
                      Return to Learning Path
                    </button>
                  </div>
                  <FlappyGame 
                    isTab 
                    onClose={() => setActiveTab('dashboard')}
                    onCrash={handleGameCrash} 
                    onStartGame={handleGameStart}
                    xp={profile?.totalPoints || 0}
                  />
                </div>
              ) : (
                <div className="bg-white p-10 rounded-2xl shadow-xs border border-slate-200 text-center max-w-md w-full">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                    <Lock size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Insufficient Points</h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">
                    Each focus session requires 10 XP. You have {profile?.totalPoints || 0} XP. Go and study your coursework! Complete topic quizzes (+5 XP) and practical tasks (+5 XP) to earn points.
                  </p>
                  <button 
                    onClick={() => setActiveTab('dashboard')}
                    className="w-full py-2.5 bg-indigo-600 text-white rounded-lg font-semibold text-xs hover:bg-indigo-700 transition-colors shadow-xs"
                  >
                    Go and Study (Return to Coursework)
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Right Sidebar Widgets */}
        <aside className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          {/* Performance Overview Widget */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-5">
              Learning Metrics
            </h4>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs text-slate-500">XP Points</span>
                <span className="text-xs font-bold text-slate-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-amber-900">
                  {profile?.totalPoints || 0} XP
                </span>
              </div>
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs text-slate-500">Quiz Accuracy</span>
                <span className="text-xs font-bold text-slate-900">
                  {profile?.quizScores && Object.keys(profile.quizScores).length > 0 
                    ? Math.round(Object.values(profile.quizScores).reduce((a, b) => a + b, 0) / Object.keys(profile.quizScores).length)
                    : 0}%
                </span>
              </div>

              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs text-slate-500">Completed Modules</span>
                <span className="text-xs font-bold text-slate-900">
                  {completedCount} / {totalCount}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Curriculum Tier</span>
                <span className="text-xs font-semibold text-indigo-600">
                  {completedCount > 4 ? "Advanced" : completedCount > 1 ? "Intermediate" : "Foundational"}
                </span>
              </div>
            </div>
          </div>

          {/* Quick link to Course Resources & Job Mode */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
            <div className="flex items-center gap-2 mb-2">
              <Briefcase size={16} className="text-indigo-600" />
              <h4 className="font-bold text-slate-900 text-sm">Course Resources</h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Explore tracks, switch curriculum paths, and toggle Job-Ready Mode in the Course Resources section.
            </p>
            <button
              onClick={() => setActiveTab('courses')}
              className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold transition-colors flex items-center justify-between"
            >
              <span>Manage Track & Job Mode</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* AI Mentor Assistant Prompt Card */}
          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/30 flex items-center justify-center text-indigo-300 border border-indigo-400/20">
                <Bot size={18} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">AI Mentor Assistant</h4>
                <p className="text-[11px] text-slate-400">Available 24/7 for guidance</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Need help understanding a code concept or troubleshooting a practical task? Click below to start a consultation.
            </p>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('tutor-ask', { detail: 'How should I approach the practical task for this module?' }))}
              className="w-full py-2 px-3 bg-white/10 hover:bg-white/15 text-white rounded-lg text-xs font-semibold transition-colors flex items-center justify-between border border-white/10"
            >
              <span>Ask for Task Guidance</span>
              <ArrowRight size={14} className="text-slate-400" />
            </button>
          </div>
        </aside>
      </div>
    </Layout>

    {/* Fullscreen Simulator Modal */}
    {isGameOpen && (
      <FlappyGame 
        onClose={() => setIsGameOpen(false)} 
        onCrash={handleGameCrash}
        onStartGame={handleGameStart}
        xp={profile?.totalPoints || 0}
      />
    )}

    {/* Practical Task Modal */}
    {activePracticalTask && (
      <PracticalTaskModal
        stepTitle={activePracticalTask.stepTitle}
        task={activePracticalTask.task}
        onCompleteTask={handleCompletePracticalTask}
        onClose={() => setActivePracticalTask(null)}
      />
    )}
    </>
  );
}

function StepCard({ 
  idx, 
  step, 
  isLocked, 
  onQuiz, 
  onPracticalTask,
  themeMode 
}: { 
  idx: number; 
  step: Step; 
  isLocked: boolean; 
  onQuiz: () => void; 
  onPracticalTask: () => void;
  themeMode: 'job' | 'learn';
}) {
  const isQuizDone = step.quizPassed;
  const isTaskDone = step.practicalTask?.isCompleted;

  const getTypeBadge = () => {
    if (step.projectBased || themeMode === 'job') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-semibold rounded">
          <Briefcase size={10} /> Portfolio Milestone
        </span>
      );
    }
    if (step.type === 'video') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-100 text-[10px] font-semibold rounded">
          <Video size={10} /> Video Lecture
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-semibold rounded">
        <FileText size={10} /> Official Documentation
      </span>
    );
  };

  return (
    <div className={`bg-white border rounded-2xl p-5 sm:p-6 transition-all ${
      step.isCompleted 
        ? 'border-slate-200/80 bg-slate-50/30' 
        : 'border-slate-200/80 hover:border-slate-300 shadow-xs'
    } ${isLocked ? 'opacity-50 saturate-50' : ''}`}>
      
      <div className="flex items-start gap-4">
        {/* Index indicator */}
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
          step.isCompleted 
            ? 'bg-emerald-100 text-emerald-800' 
            : isLocked 
            ? 'bg-slate-100 text-slate-400' 
            : 'bg-slate-100 text-slate-700'
        }`}>
          {step.isCompleted ? <Check size={14} /> : isLocked ? <Lock size={12} /> : (idx < 10 ? `0${idx}` : idx)}
        </div>

        {/* Main step details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
            <h3 className="font-bold text-base text-slate-900 tracking-tight leading-snug">
              {step.title}
            </h3>
            {getTypeBadge()}
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
            {step.description}
          </p>
          
          {/* External Resource & Mentor actions */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {step.url && (
              <a 
                href={step.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
              >
                <span>Study Resource</span>
                <ExternalLink size={12} />
              </a>
            )}
            
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('tutor-ask', { detail: `Can you explain the key concepts and practical implementation details for: ${step.title}?` }))}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 hover:text-slate-900 rounded-md transition-colors"
            >
              <Bot size={13} className="text-slate-500" />
              <span>Consult Mentor</span>
            </button>
          </div>

          {/* TWO-PHASE COMPLETION PIPELINE: 1. QUIZ (5 XP) -> 2. PRACTICAL TASK (5 XP) */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Step Phase 1: Topic Quiz */}
            <div className={`p-3 rounded-xl border flex items-center justify-between ${
              isQuizDone 
                ? 'bg-emerald-50/50 border-emerald-200 text-emerald-900' 
                : isLocked 
                ? 'bg-slate-50 border-slate-200 text-slate-400' 
                : 'bg-indigo-50/40 border-indigo-100 text-slate-800'
            }`}>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider block text-slate-400">
                  Phase 1 · Knowledge
                </span>
                <span className="text-xs font-bold">
                  {isQuizDone ? 'Topic Quiz Passed (+5 XP)' : 'Topic Quiz (+5 XP)'}
                </span>
              </div>

              {!isLocked && (
                isQuizDone ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 size={15} />
                    <span>5 XP</span>
                  </span>
                ) : (
                  <button
                    onClick={onQuiz}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-colors shadow-xs"
                  >
                    Take Quiz
                  </button>
                )
              )}
            </div>

            {/* Step Phase 2: Practical Task */}
            <div className={`p-3 rounded-xl border flex items-center justify-between ${
              isTaskDone 
                ? 'bg-emerald-50/50 border-emerald-200 text-emerald-900' 
                : !isQuizDone 
                ? 'bg-slate-50 border-slate-200/80 text-slate-400' 
                : 'bg-indigo-50 border-indigo-200 text-indigo-900'
            }`}>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider block text-slate-400">
                  Phase 2 · Hands-on
                </span>
                <span className="text-xs font-bold">
                  {isTaskDone ? 'Practical Task Done (+5 XP)' : 'Practical Task (+5 XP)'}
                </span>
              </div>

              {isTaskDone ? (
                <button
                  onClick={onPracticalTask}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:underline"
                >
                  <CheckCircle2 size={15} />
                  <span>View Submission</span>
                </button>
              ) : isQuizDone ? (
                <button
                  onClick={onPracticalTask}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-xs flex items-center gap-1"
                >
                  <span>Do Task</span>
                  <ArrowRight size={12} />
                </button>
              ) : (
                <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <Lock size={11} /> Pass quiz first
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
