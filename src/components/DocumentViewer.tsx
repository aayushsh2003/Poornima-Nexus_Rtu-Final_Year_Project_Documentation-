import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ArrowLeft, 
  Download, 
  Printer, 
  Share2, 
  ZoomIn, 
  ZoomOut, 
  ChevronLeft, 
  ChevronRight,
  Search,
  Menu,
  X
} from 'lucide-react';
import { PROJECT_DETAILS } from '../constants/content';
import { cn } from '../lib/utils';

export function Page({ children, pageNumber, totalPages }: { children: React.ReactNode; pageNumber?: number; totalPages?: number }) {
  return (
    <div className="Page w-full max-w-[850px] bg-white shadow-[0_0_30px_rgba(0,0,0,0.3)] rounded-sm min-h-[1100px] p-12 md:p-20 lg:p-24 relative mb-12 shrink-0 text-left">
      {/* Paper Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
      
      {/* Header / Watermark style */}
      <div className="absolute top-8 left-0 right-0 flex justify-between px-12 md:px-20 lg:px-24 pointer-events-none opacity-20">
        <span className="text-[10px] font-serif italic">Poornima Nexus Documentation</span>
        {pageNumber && totalPages && (
          <span className="text-[10px] font-serif italic">Page {pageNumber} of {totalPages}</span>
        )}
      </div>

      <div className="relative z-10">
        {children}
      </div>

      {/* Footer style */}
      <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none opacity-20">
        <span className="text-[10px] font-serif italic">© 2026 Poornima College of Engineering. All rights reserved.</span>
      </div>
    </div>
  );
}

export default function DocumentViewer({ 
  title, 
  children, 
  toc = [] 
}: { 
  title: string; 
  children: React.ReactNode;
  toc?: { id: string; label: string }[];
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [zoom, setZoom] = useState(100);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState(toc[0]?.id || '');

  const handleDownload = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${title} - Poornima Nexus`,
          text: `Check out this document: ${title}`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  // Simple scroll spy for TOC
  useEffect(() => {
    const handleScroll = () => {
      const sections = toc.map(t => document.getElementById(t.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(toc[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [toc]);

  return (
    <div className="fixed inset-0 z-50 bg-[#525659] flex flex-col overflow-hidden font-sans">
      {/* Viewer Header - Dark Mode Style like Chrome PDF Viewer */}
      <header className="h-12 bg-[#323639] flex items-center justify-between px-2 md:px-4 shrink-0 shadow-lg z-20">
        <div className="flex items-center gap-1 md:gap-3">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/80"
            title="Toggle Sidebar"
          >
            {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <div className="h-4 w-px bg-white/10 mx-1 hidden sm:block" />
          <button 
            onClick={() => navigate('/')}
            className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/80"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-white/90 text-[11px] md:text-[13px] font-medium truncate max-w-[100px] md:max-w-[400px] ml-1 md:ml-2">
            {title}.pdf
          </h1>
        </div>

        <div className="flex items-center gap-1 md:gap-4">
          <div className="hidden xl:flex items-center bg-black/20 rounded px-2 py-1 border border-white/5 mr-2">
            <Search className="w-3.5 h-3.5 text-white/40 mr-2" />
            <input 
              type="text" 
              placeholder="Search document..." 
              className="bg-transparent border-none outline-none text-[11px] text-white/80 w-32 placeholder:text-white/20"
            />
          </div>

          <div className="hidden sm:flex items-center bg-black/20 rounded px-1 py-0.5 border border-white/5">
            <button 
              onClick={() => setZoom(Math.max(50, zoom - 10))}
              className="p-1 hover:bg-white/10 rounded transition-all text-white/60"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 md:px-2 text-[10px] md:text-[11px] font-bold text-white/80 min-w-[35px] md:min-w-[45px] text-center">{zoom}%</span>
            <button 
              onClick={() => setZoom(Math.min(200, zoom + 10))}
              className="p-1 hover:bg-white/10 rounded transition-all text-white/60"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-4 w-px bg-white/10 mx-1 hidden md:block" />

          <div className="flex items-center gap-0.5 md:gap-1">
            <button 
              className="px-2 md:px-3 py-1 hover:bg-white/10 rounded transition-colors text-white/70 text-[10px] md:text-[11px] font-bold border border-white/10 hidden lg:block"
              onClick={() => {
                navigator.clipboard.writeText(`${title} - Poornima Nexus Documentation`);
                alert('Citation copied to clipboard!');
              }}
            >
              Cite
            </button>
            <button 
              className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/70" 
              title="Share"
              onClick={handleShare}
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button 
              className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/70 hidden sm:block" 
              title="Print"
              onClick={() => window.print()}
            >
              <Printer className="w-4 h-4" />
            </button>
            <button 
              className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/70" 
              title="Download"
              onClick={handleDownload}
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Document Sidebar / TOC */}
        <AnimatePresence initial={false}>
          {isSidebarOpen && (
            <motion.aside 
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-[260px] bg-[#323639] border-r border-black/20 overflow-y-auto shrink-0 z-10 absolute md:relative h-full shadow-2xl md:shadow-none"
            >
              <div className="p-6">
                <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-6">Document Outline</h3>
                <nav className="space-y-0.5">
                  {toc.map((item) => (
                    <a 
                      key={item.id} 
                      href={`#${item.id}`}
                      onClick={() => setActiveSection(item.id)}
                      className={cn(
                        "block px-3 py-2 text-[12px] font-medium rounded transition-all",
                        activeSection === item.id 
                          ? "text-white bg-white/10 border-l-2 border-accent" 
                          : "text-white/50 hover:text-white/80 hover:bg-white/5"
                      )}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="mt-12 pt-8 border-t border-white/5">
                  <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-4">Metadata</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-[10px] text-white/30 uppercase font-bold">Author</p>
                      <p className="text-[11px] text-white/70">Aayush Sharma et al.</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/30 uppercase font-bold">Supervisor</p>
                      <p className="text-[11px] text-white/70">{PROJECT_DETAILS.guide}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/30 uppercase font-bold">Project</p>
                      <p className="text-[11px] text-white/70">{PROJECT_DETAILS.title}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/30 uppercase font-bold">Status</p>
                      <p className="text-[11px] text-emerald-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                        Final Review
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Document Canvas */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 flex flex-col items-center scroll-smooth bg-[#525659]">
          <motion.div 
            style={{ 
              scale: zoom / 100, 
              transformOrigin: 'top center',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
