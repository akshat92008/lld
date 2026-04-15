'use client';

import { useState } from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  Workflow, 
  FileText, 
  Image as ImageIcon, 
  Settings2, 
  LineChart, 
  Headset, 
  Moon, 
  Settings, 
  Search, 
  Bell, 
  Bookmark, 
  Heart, 
  Play, 
  Sparkles, 
  ChevronRight,
  MessageSquare,
  Clock,
  Zap,
  MoreVertical,
  Plus
} from 'lucide-react';

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <div className="flex h-screen bg-brand-bg text-zinc-400 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[280px] border-r border-white/5 flex flex-col p-6 space-y-8">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-xl leading-none">L</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-semibold text-sm leading-tight">NeuroNest</span>
            <span className="text-[10px] text-emerald-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Available for work
            </span>
          </div>
        </div>

        <nav className="flex-1 space-y-8 overflow-y-auto">
          {/* General Section */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] px-2">General</h3>
            <div className="space-y-1">
              <NavItem icon={LayoutDashboard} label="Dashboards" active />
              <NavItem icon={Bot} label="AI Agents" />
              <NavItem icon={Workflow} label="Workflows" />
              <NavItem icon={FileText} label="Documents" />
            </div>
          </div>

          {/* Tools/Resources Section */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] px-2">Tools/Resources</h3>
            <div className="space-y-1">
              <NavItem icon={ImageIcon} label="Assets" />
              <NavItem icon={Settings2} label="Generator" />
              <NavItem icon={LineChart} label="Analytics" />
            </div>
          </div>

          {/* Settings Section */}
          <div className="space-y-3 pt-4 border-t border-white/5">
            <h3 className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] px-2">Settings</h3>
            <div className="space-y-1">
              <NavItem icon={Headset} label="Help Center" />
              <div className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="flex items-center gap-3">
                  <Moon className="w-5 h-5 text-zinc-500 group-hover:text-zinc-300" />
                  <span className="text-sm font-medium text-zinc-400 group-hover:text-zinc-200">Dark Mode</span>
                </div>
                <div 
                  className={`w-10 h-5 rounded-full p-1 transition-colors ${isDarkMode ? 'bg-emerald-500' : 'bg-zinc-700'}`}
                  onClick={() => setIsDarkMode(!isDarkMode)}
                >
                  <div className={`w-3 h-3 bg-white rounded-full transition-transform ${isDarkMode ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </div>
              </div>
              <NavItem icon={Settings} label="Settings" />
            </div>
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-3 bg-white/5 rounded-2xl border border-white/5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-zinc-800">
             <img src="https://picsum.photos/seed/user1/100/100" alt="User" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">Franklin Eugene</p>
            <p className="text-xs text-zinc-500 truncate">eug.frank01@lain.com</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden bg-brand-bg">
        {/* Header */}
        <header className="h-20 flex items-center justify-between px-10 shrink-0">
          <div className="relative group w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-white transition-colors" />
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="w-full bg-[#121214] border border-white/5 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/20 transition-all hover:bg-[#161618]"
            />
          </div>
          <div className="flex items-center gap-2">
            <HeaderAction icon={Heart} />
            <HeaderAction icon={Bookmark} />
            <button className="h-11 px-6 bg-[#161618] border border-white/10 rounded-2xl text-white text-sm font-semibold hover:bg-white hover:text-black transition-all">
              Get in touch
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-10 pb-10 space-y-10">
          {/* Hero Banner */}
          <section className="glass-banner rounded-[40px] p-12 min-h-[340px] flex items-center relative overflow-hidden group">
            <div className="max-w-xl space-y-6 relative z-10">
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Meet NeuroNest — Your Modular Command Center for Everything AI
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed font-light">
                Welcome to NeuroNest — a modular desktop dashboard built to amplify your creative and operational workflows with AI at the center.
              </p>
              <button className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3.5 text-white hover:bg-white/20 transition-all group-hover:translate-x-1 duration-500">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Play className="w-4 h-4 fill-white" />
                </div>
                <span className="font-medium text-sm">Getting Started: Watch Now</span>
              </button>
            </div>
            
            {/* Background Symbols/Decorations */}
            <div className="absolute right-12 top-1/2 -translate-y-1/2 flex items-center gap-6 opacity-40">
               <div className="grid grid-cols-2 gap-4">
                  <BrandIcon icon={Zap} color="white" />
                  <BrandIcon icon={Sparkles} color="white" />
                  <BrandIcon icon={MessageSquare} color="white" />
                  <BrandIcon icon={Bot} color="white" />
               </div>
            </div>
          </section>

          {/* Quick Stats */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-white px-2">Quick Stats</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <StatCard 
                label="Favorite Prompts" 
                value="150+" 
                icon={Sparkles} 
                bgColor="var(--color-accent-grey)" 
              />
              <StatCard 
                label="AI Agents" 
                value="12+" 
                icon={Bot} 
                bgColor="var(--color-accent-green)" 
              />
              <StatCard 
                label="Uploaded Docs" 
                value="89" 
                icon={FileText} 
                bgColor="var(--color-accent-yellow)" 
              />
              <StatCard 
                label="Flows Executed" 
                value="1.2K" 
                icon={Workflow} 
                bgColor="var(--color-accent-purple)" 
              />
            </div>
          </section>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Quick Launch Agents */}
            <section className="lg:col-span-3 space-y-6">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-xl font-bold text-white">Quick Launch Agents</h2>
                <button className="text-sm font-medium text-zinc-500 hover:text-white transition-colors">View all</button>
              </div>
              <div className="space-y-4">
                <AgentCard 
                  name="Smart Email Reply Assistant"
                  description="Automatically scans incoming emails, detects intent (e.g., meeting request, inquiry, complaint), and..."
                  tokens="156 Tokens"
                  status="Running"
                  date="May 25, 2025"
                />
                <AgentCard 
                  name="Copy Writing Mastermind"
                  description="Advanced copywriting agent focused on conversion optimization and brand voice consistency across all..."
                  tokens="2,410 Tokens"
                  status="Standby"
                  date="May 24, 2025"
                />
              </div>
            </section>

            {/* Recent Activity */}
            <section className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-xl font-bold text-white">Recent Activity</h2>
                <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                  <MoreVertical className="w-5 h-5 text-zinc-500" />
                </button>
              </div>
              <div className="space-y-4">
                <ActivityCard 
                  title="Marketing Trends 2025"
                  description="Hi NeuroNest, I've attached an article I'd like you to read. Can you give me a summary..."
                  tag="Deepseek 4.2"
                  tagColor="blue"
                  date="May 25, 2025"
                />
                <ActivityCard 
                  title="Workflow Architecture"
                  description="The architectural design for the multi-agent orchestration flow has been finalized and is..."
                  tag="Claude 3.5"
                  tagColor="purple"
                  date="May 24, 2025"
                />
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${active ? 'bg-[#18181B] border border-white/5 text-white' : 'hover:bg-white/5 group text-zinc-400 hover:text-zinc-200'}`}>
      <Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

function HeaderAction({ icon: Icon }: { icon: any }) {
  return (
    <button className="w-11 h-11 flex items-center justify-center bg-[#121214] border border-white/5 rounded-2xl text-zinc-500 hover:text-white hover:bg-[#161618] hover:border-white/10 transition-all">
      <Icon className="w-5 h-5" />
    </button>
  );
}

function BrandIcon({ icon: Icon, color }: { icon: any, color: string }) {
  return (
    <div className="w-16 h-16 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center p-4">
      <Icon className="w-full h-full text-white/40" />
    </div>
  );
}

function StatCard({ label, value, icon: Icon, bgColor }: { label: string, value: string, icon: any, bgColor: string }) {
  return (
    <div 
      className="p-8 rounded-[32px] flex flex-col justify-between h-56 transition-transform hover:-translate-y-1 cursor-pointer group"
      style={{ backgroundColor: bgColor }}
    >
      <div className="flex justify-between items-start">
        <Icon className="w-8 h-8 text-black" />
        <div className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Plus className="w-4 h-4 text-black" />
        </div>
      </div>
      <div>
        <p className="text-4xl font-bold text-black mb-1">{value}</p>
        <p className="text-sm font-medium text-black/60 uppercase tracking-tight">{label}</p>
      </div>
    </div>
  );
}

function AgentCard({ name, description, tokens, status, date }: any) {
  return (
    <div className="p-6 bg-[#121214] border border-white/5 rounded-[28px] space-y-4 hover:border-white/10 transition-all group">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-xs text-zinc-600 font-medium tracking-tight">{date}</p>
          <h4 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">{name}</h4>
        </div>
        <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
          <span className="text-[10px] font-bold text-emerald-500 uppercase">Active</span>
        </div>
      </div>
      <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
        {description}
      </p>
      <div className="flex items-center gap-4 pt-2">
        <div className="flex items-center gap-2">
           <Zap className="w-4 h-4 text-zinc-600" />
           <span className="text-xs text-zinc-400">{tokens}</span>
        </div>
        <div className="flex items-center gap-2">
           <span className={`w-2 h-2 rounded-full ${status === 'Running' ? 'bg-emerald-500' : 'bg-zinc-700'}`}></span>
           <span className="text-xs text-zinc-400">{status}</span>
        </div>
      </div>
    </div>
  );
}

function ActivityCard({ title, description, tag, tagColor, date }: any) {
  return (
    <div className="p-6 bg-white/5 border border-white/5 rounded-[28px] space-y-4 hover:bg-white/[0.08] transition-all relative group">
      <div className="flex justify-between items-start">
         <div className="space-y-1">
          <p className="text-xs text-zinc-600 font-medium tracking-tight">{date}</p>
          <h4 className="text-lg font-semibold text-white tracking-tight">{title}</h4>
        </div>
        <MessageSquare className="w-5 h-5 text-zinc-600" />
      </div>
      <p className="text-sm text-zinc-500 leading-relaxed">
        {description}
      </p>
      <div className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-tight
        ${tagColor === 'blue' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'}
      `}>
        {tag}
      </div>
    </div>
  );
}
