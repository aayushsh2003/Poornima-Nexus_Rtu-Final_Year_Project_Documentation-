import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Search from './Search';
import ScrollToTop from './ScrollToTop';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { PROJECT_DETAILS } from '../constants/content';
import { Menu, X } from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-bg-primary">
      <header 
        className="h-16 border-b border-border flex items-center justify-between px-4 md:px-8 bg-bg-primary shrink-0 z-30"
        role="banner"
      >
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 hover:bg-bg-secondary rounded-lg md:hidden"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-sidebar"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-brand-200" aria-hidden="true">
            PN
          </div>
          <span className="font-bold text-sm md:text-lg tracking-tight truncate max-w-[150px] md:max-w-none">
            {PROJECT_DETAILS.title}
          </span>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <Search />
          <div className="h-4 w-px bg-border hidden md:block" aria-hidden="true" />
          <div className="hidden md:flex items-center gap-6">
            <div className="text-[9px] md:text-[11px] font-bold text-text-muted uppercase tracking-widest">
              Session {PROJECT_DETAILS.session}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" aria-hidden="true" />
              <span className="text-[9px] md:text-[11px] font-bold text-emerald-600 uppercase tracking-widest">Live Preview</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden bg-bg-secondary relative">
        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 md:hidden"
              aria-hidden="true"
            />
          )}
        </AnimatePresence>

        {/* Sidebar Container */}
        <div 
          id="mobile-sidebar"
          className={`
            fixed inset-y-0 left-0 z-20 transform transition-transform duration-300 md:relative md:translate-x-0 md:z-auto
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
          role="navigation"
          aria-label="Main navigation"
        >
          <Sidebar onNavItemClick={() => setIsMobileMenuOpen(false)} />
        </div>
        
        <main className="flex-1 overflow-y-auto relative flex flex-col" role="main">
          <div className="flex-1 max-w-[1000px] mx-auto w-full px-4 md:px-16 py-8 md:py-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>

          <ScrollToTop />

          <footer className="w-full border-t border-border bg-white p-6 md:p-8 mt-auto" role="contentinfo">
            <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
                <p className="text-[12px] md:text-[13px] font-bold text-text-main">{PROJECT_DETAILS.college}</p>
                <p className="text-[10px] md:text-[11px] text-text-muted uppercase tracking-wider">{PROJECT_DETAILS.department}</p>
              </div>
              
              <div className="flex flex-col items-center gap-1">
                <p className="text-[10px] md:text-[11px] text-text-muted uppercase tracking-widest font-bold">Project Supervisor</p>
                <p className="text-[12px] md:text-[13px] font-bold text-accent">{PROJECT_DETAILS.guide}</p>
              </div>

              <div className="flex flex-col items-center md:items-end gap-1 text-center md:text-right">
                <p className="text-[10px] md:text-[11px] text-text-muted">© 2026 Poornima Nexus. All rights reserved.</p>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-400 rounded-full" />
                  <p className="text-[9px] md:text-[10px] font-bold text-text-muted uppercase tracking-widest">Academic Excellence</p>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
