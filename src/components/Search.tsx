import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search as SearchIcon, X, FileText, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { NAV_ITEMS, FULL_DOCS } from '../constants/content';

export default function Search() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (query.trim().length === 0) {
      setResults([]);
      return;
    }

    const searchItems = [
      ...NAV_ITEMS.map(item => ({ ...item, type: 'page' })),
      ...FULL_DOCS.map(doc => ({ ...doc, type: 'document' }))
    ];

    const filtered = searchItems.filter(item => 
      item.label.toLowerCase().includes(query.toLowerCase())
    );

    setResults(filtered);
  }, [query]);

  const handleSelect = (path: string) => {
    navigate(path);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 bg-bg-secondary border border-border rounded-xl text-text-muted hover:text-text-main hover:border-accent/30 transition-all group"
        aria-label="Search documentation (Ctrl+K)"
      >
        <SearchIcon className="w-4 h-4 group-hover:text-accent transition-colors" />
        <span className="text-[13px] font-medium hidden sm:inline">Search...</span>
        <kbd className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 bg-white border border-border rounded text-[10px] font-bold text-text-muted ml-2">
          <span className="text-[8px]">CTRL</span> K
        </kbd>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl border border-border overflow-hidden"
            >
              <div className="p-6 border-b border-border flex items-center gap-4">
                <SearchIcon className="w-5 h-5 text-accent" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search documentation, chapters, and reports..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-lg font-medium text-text-main placeholder:text-text-muted"
                />
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-bg-secondary rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-text-muted" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-4">
                {results.length > 0 ? (
                  <div className="space-y-2">
                    {results.map((result, i) => (
                      <button
                        key={result.id}
                        onClick={() => handleSelect(result.path)}
                        className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-brand-50 group transition-all text-left"
                      >
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center",
                            result.type === 'page' ? "bg-accent/10 text-accent" : "bg-emerald-50 text-emerald-600"
                          )}>
                            {result.type === 'page' ? <result.icon className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                          </div>
                          <div>
                            <h4 className="font-bold text-text-main group-hover:text-accent transition-colors">{result.label}</h4>
                            <p className="text-xs text-text-muted font-medium uppercase tracking-widest">
                              {result.type === 'page' ? 'Documentation Chapter' : 'Formal Report'}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                ) : query.trim() ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 bg-bg-secondary rounded-full flex items-center justify-center mx-auto">
                      <SearchIcon className="w-8 h-8 text-text-muted" />
                    </div>
                    <p className="text-text-muted font-medium">No results found for "{query}"</p>
                  </div>
                ) : (
                  <div className="py-8 px-4">
                    <h5 className="text-[10px] font-black text-text-muted uppercase tracking-[0.2em] mb-6">Quick Links</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {NAV_ITEMS.slice(0, 4).map(item => (
                        <button
                          key={item.id}
                          onClick={() => handleSelect(item.path)}
                          className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-accent/30 hover:bg-brand-50 transition-all text-left"
                        >
                          <item.icon className="w-4 h-4 text-accent" />
                          <span className="text-sm font-bold text-text-main">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-bg-secondary border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <kbd className="px-1.5 py-0.5 bg-white border border-border rounded text-[10px] font-bold text-text-muted">ESC</kbd>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Close</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <kbd className="px-1.5 py-0.5 bg-white border border-border rounded text-[10px] font-bold text-text-muted">↵</kbd>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Select</span>
                  </div>
                </div>
                <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Poornima Nexus Search</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
