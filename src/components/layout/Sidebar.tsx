import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboardIcon, DatabaseIcon, WorkflowIcon, ActivityIcon, SearchIcon, SettingsIcon, ZapIcon } from 'lucide-react';
interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  path: string;
}
function NavItem({
  icon,
  label,
  path
}: NavItemProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const active = location.pathname === path;
  return <button onClick={() => navigate(path)} className="w-full relative">
      {active && <motion.div layoutId="activeNav" className="absolute inset-0 bg-emerald-500/10 rounded-lg" transition={{
      type: 'spring',
      stiffness: 380,
      damping: 30
    }} />}
      <div className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}>
        <span className="flex-shrink-0">{icon}</span>
        <span className="whitespace-nowrap">{label}</span>
      </div>
    </button>;
}
export function Sidebar() {
  return <aside className="w-64 h-screen bg-slate-900 border-r border-slate-800 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center">
            <ZapIcon className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-50">Alchemy</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <NavItem icon={<LayoutDashboardIcon className="w-5 h-5" />} label="Dashboard" path="/" />
        <NavItem icon={<DatabaseIcon className="w-5 h-5" />} label="Data Sources" path="/sources" />
        <NavItem icon={<WorkflowIcon className="w-5 h-5" />} label="Pipelines" path="/pipelines" />
        <NavItem icon={<SearchIcon className="w-5 h-5" />} label="Query" path="/query" />
        <NavItem icon={<ActivityIcon className="w-5 h-5" />} label="Monitoring" path="/monitoring" />
      </nav>

      {/* Bottom section */}
      <div className="p-4 border-t border-slate-800">
        <NavItem icon={<SettingsIcon className="w-5 h-5" />} label="Settings" path="/settings" />
      </div>
    </aside>;
}