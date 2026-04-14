import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS, FULL_DOCS } from '../constants/content';
import { cn } from '../lib/utils';
import { FileText } from 'lucide-react';

export default function Sidebar({ onNavItemClick }: { onNavItemClick?: () => void }) {
  const NavGroup = ({ label, items }: { label: string; items: typeof NAV_ITEMS }) => (
    <div className="mb-10" role="group" aria-labelledby={`nav-group-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div 
        id={`nav-group-${label.toLowerCase().replace(/\s+/g, '-')}`}
        className="nav-group-label px-3"
      >
        {label}
      </div>
      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            onClick={onNavItemClick}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2 text-[13px] font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent/20",
                isActive 
                  ? "text-accent bg-brand-50 shadow-sm shadow-brand-100" 
                  : "text-text-muted hover:text-text-main hover:bg-bg-secondary"
              )
            }
            aria-current={({ isActive }: { isActive: boolean }) => isActive ? 'page' : undefined}
          >
            <item.icon className="w-4 h-4" aria-hidden="true" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );

  return (
    <aside className="w-[260px] h-full border-r border-border bg-white p-6 flex flex-col overflow-y-auto shrink-0">
      <NavGroup label="Main Navigation" items={NAV_ITEMS.slice(0, 1)} />
      <NavGroup label="Project Chapters" items={NAV_ITEMS.slice(1, -1)} />
      <NavGroup label="Contributors" items={NAV_ITEMS.slice(-1)} />

      <div className="mt-auto pt-8 border-t border-border">
        <div className="p-4 bg-bg-secondary rounded-2xl border border-border">
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">Current Version</p>
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-text-main">v1.0.4-stable</span>
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
          </div>
        </div>
      </div>
    </aside>
  );
}
