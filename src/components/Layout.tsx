import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { signInWithGoogle, logout } from '../lib/firebase';
import { 
  LogOut, 
  LayoutDashboard, 
  BookOpen, 
  User as UserIcon, 
  Gamepad2, 
  Trophy, 
  Layers, 
  Bot, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import TutorSidebar from './TutorSidebar';
import { motion } from 'motion/react';

export const Layout: React.FC<{ 
  children: React.ReactNode, 
  activeTab?: string, 
  setActiveTab?: (tab: 'dashboard' | 'courses' | 'profile' | 'arcade') => void,
  progress?: number
}> = ({ children, activeTab = 'dashboard', setActiveTab, progress = 0 }) => {
  const { user, profile, loading } = useAuth();
  const [signingIn, setSigningIn] = React.useState(false);

  const handleLogin = async () => {
    if (signingIn) return;
    try {
      setSigningIn(true);
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-500 selection:text-white">
      {/* Sidebar Navigation for Authenticated User */}
      {user && (
        <aside className="w-64 bg-white border-r border-slate-200/80 flex flex-col sticky top-0 h-screen z-40 hidden md:flex">
          {/* Brand Logo */}
          <div className="h-16 px-6 border-b border-slate-100 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white shadow-xs">
              <Layers className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-slate-900 tracking-tight text-base">SKILL</span>
              <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/80 uppercase tracking-wider">
                Builder
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="p-4 flex-1 flex flex-col gap-1.5 overflow-y-auto">
            <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Platform
            </div>
            <SidebarNavButton 
              icon={<LayoutDashboard size={18} />} 
              label="Learning Path" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab?.('dashboard')}
            />
            <SidebarNavButton 
              icon={<BookOpen size={18} />} 
              label="Course Resources" 
              active={activeTab === 'courses'} 
              onClick={() => setActiveTab?.('courses')}
            />
            <SidebarNavButton 
              icon={<UserIcon size={18} />} 
              label="My Profile" 
              active={activeTab === 'profile'} 
              onClick={() => setActiveTab?.('profile')}
            />

            <div className="mt-4 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Activities
            </div>
            <SidebarNavButton 
              icon={<Gamepad2 size={18} />} 
              label="Focus Break" 
              badge={profile?.totalPoints && profile.totalPoints >= 10 ? `${profile.totalPoints} XP` : '10 XP req.'}
              active={activeTab === 'arcade'} 
              onClick={() => setActiveTab?.('arcade')}
            />
          </div>

          {/* User Account Footer */}
          <div className="p-4 border-t border-slate-100 bg-slate-50/50">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {profile?.photoURL ? (
                  <img 
                    src={profile.photoURL} 
                    alt="User Avatar" 
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0" 
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {(profile?.displayName || user.displayName || 'U')[0]}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    {profile?.displayName || user.displayName || 'Student'}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                </div>
              </div>
              <button 
                onClick={logout}
                title="Log out"
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/70 rounded-lg transition-colors shrink-0"
                id="logout-btn"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 px-4 sm:px-8 flex items-center justify-between bg-white border-b border-slate-200/80 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            {/* Mobile Brand indicator */}
            <div className="flex items-center gap-2 md:hidden">
              <div className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center text-white">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <span className="font-bold text-slate-900 text-base">SKILL.builder</span>
            </div>

            {/* Mobile Tab switcher */}
            {user && (
              <div className="flex items-center gap-1 md:hidden">
                <button
                  onClick={() => setActiveTab?.('dashboard')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md ${activeTab === 'dashboard' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
                >
                  Path
                </button>
                <button
                  onClick={() => setActiveTab?.('courses')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md ${activeTab === 'courses' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
                >
                  Tracks
                </button>
                <button
                  onClick={() => setActiveTab?.('profile')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md ${activeTab === 'profile' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
                >
                  Profile
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            {user ? (
              <>
                {/* Course Progress Indicator */}
                <div className="hidden sm:flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                      Curriculum Progress
                    </div>
                    <div className="text-xs font-semibold text-slate-900">
                      {Math.round(progress)}% Completed
                    </div>
                  </div>
                  <div className="w-28 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-indigo-600 rounded-full transition-all"
                    />
                  </div>
                </div>

                {/* XP Balance Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200/80 rounded-lg text-amber-900">
                  <Trophy size={14} className="text-amber-600" />
                  <span className="text-xs font-bold tracking-tight">{profile?.totalPoints || 0} XP</span>
                </div>

                {/* Mobile logout */}
                <button 
                  onClick={logout}
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg md:hidden"
                >
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <button 
                onClick={handleLogin}
                disabled={signingIn}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition-colors shadow-xs disabled:opacity-50"
                id="login-btn"
              >
                {signingIn ? 'Connecting...' : 'Sign in with Google'}
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        </header>

        {/* Dynamic Content Body */}
        <div className="flex-1">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-[70vh] gap-3 text-slate-400">
              <div className="w-8 h-8 border-2 border-slate-300 border-t-indigo-600 rounded-full animate-spin" />
              <span className="text-xs font-medium">Loading workspace...</span>
            </div>
          ) : !user ? (
            <HeroSection onLogin={handleLogin} signingIn={signingIn} />
          ) : (
            children
          )}
        </div>
      </div>

      {user && <TutorSidebar />}
    </div>
  );
};

function SidebarNavButton({ 
  icon, 
  label, 
  badge, 
  active = false, 
  onClick 
}: { 
  icon: React.ReactNode; 
  label: string; 
  badge?: string; 
  active?: boolean; 
  onClick?: () => void; 
}) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
        active 
          ? 'bg-slate-900 text-white shadow-xs' 
          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className={active ? 'text-indigo-400' : 'text-slate-400'}>{icon}</span>
        <span>{label}</span>
      </div>
      {badge && (
        <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
          active 
            ? 'bg-slate-800 text-slate-300' 
            : 'bg-slate-100 text-slate-500'
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}

function HeroSection({ onLogin, signingIn }: { onLogin: () => void, signingIn: boolean }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
      {/* Top Tagline */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-xs">
          <ShieldCheck size={14} className="text-indigo-600" />
          <span>Curated Open Curriculum · 100% Free Resources</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-slate-900 leading-[1.15]">
          Master industry-demand skills through structured career tracks.
        </h1>

        <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
          Follow battle-tested learning paths curated from official documentation and premier open education. Validate your mastery with AI assessments and build real-world project portfolios.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onLogin}
            disabled={signingIn}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm hover:shadow active:scale-[0.99] disabled:opacity-50"
          >
            {/* Google G icon */}
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>{signingIn ? 'Connecting...' : 'Sign in with Google'}</span>
          </button>
        </div>

        <p className="text-xs text-slate-400 font-medium">
          Zero tuition fees. No credit card required. Pure open knowledge.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-16 mt-16 border-t border-slate-200">
        <StatCard 
          label="Open Courseware" 
          value="100% Free" 
          description="Hand-picked official documentation and top tutorials"
        />
        <StatCard 
          label="Career Roadmaps" 
          value="8 Specialized Tracks" 
          description="Python, Cybersecurity, Linux, Design, and more"
        />
        <StatCard 
          label="Guided Learning" 
          value="AI Knowledge Checks" 
          description="Instant interactive quizzes and real-time mentor assistance"
        />
      </div>

      {/* Curriculum Preview Grid */}
      <div className="mt-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Available Career Tracks</h2>
            <p className="text-sm text-slate-500">Explore comprehensive curricula ready to start immediately</p>
          </div>
          <span className="text-xs font-semibold text-indigo-600">All modules self-paced</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <TrackPreviewCard 
            title="Python Mastery" 
            category="Software Engineering"
            modules={6}
            description="From basic syntax and control flow to object-oriented architecture."
          />
          <TrackPreviewCard 
            title="Cyber Security" 
            category="Security & Defense"
            modules={3}
            description="Defense strategies, security for managers, and vulnerability mitigation."
          />
          <TrackPreviewCard 
            title="Linux Administration" 
            category="DevOps & Infrastructure"
            modules={2}
            description="Official Linux Foundation intro and hands-on command-line labs."
          />
          <TrackPreviewCard 
            title="Graphic Design" 
            category="Digital Product & Brand"
            modules={8}
            description="Visual hierarchy, typography, grid layouts, and brand identity systems."
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, description }: { label: string; value: string; description: string }) {
  return (
    <div className="p-6 rounded-xl bg-white border border-slate-200/80 shadow-xs">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-2xl font-bold text-slate-900 tracking-tight mb-1">{value}</p>
      <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
    </div>
  );
}

function TrackPreviewCard({ title, category, modules, description }: { 
  title: string; 
  category: string; 
  modules: number; 
  description: string; 
}) {
  return (
    <div className="p-5 rounded-xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-colors">
      <div>
        <span className="text-[10px] font-semibold text-indigo-600 uppercase tracking-wider block mb-2">{category}</span>
        <h3 className="text-base font-bold text-slate-900 mb-1">{title}</h3>
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">{description}</p>
      </div>
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
        <span>{modules} core modules</span>
        <span className="text-emerald-600 font-semibold">Free Track</span>
      </div>
    </div>
  );
}

