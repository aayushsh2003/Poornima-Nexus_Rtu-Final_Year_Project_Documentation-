import React from 'react';
import { motion } from 'motion/react';
import { PROJECT_DETAILS, FULL_DOCS } from '../constants/content';
import { ArrowRight, Github, Users, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function LandingPage() {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="flex flex-col items-start justify-center min-h-[50vh] pt-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 px-3 py-1 bg-brand-50 border border-brand-100 rounded-full">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-accent uppercase tracking-[0.2em]">Documentation Hub</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-8xl font-black text-text-main mb-8 tracking-tight leading-[0.9]"
        >
          {PROJECT_DETAILS.title.split(' ')[0]}<br/>
          <span className="text-accent">{PROJECT_DETAILS.title.split(' ')[1]}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-text-muted max-w-2xl mb-12 leading-relaxed font-medium"
        >
          {PROJECT_DETAILS.subtitle}. A comprehensive digital repository for our final year engineering project.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 md:gap-6"
        >
          <Link
            to="/abstract"
            className="group flex items-center gap-3 px-6 md:px-10 py-4 md:py-5 bg-text-main text-white rounded-2xl font-black text-xs md:text-sm hover:bg-accent transition-all shadow-2xl shadow-slate-200"
          >
            EXPLORE CHAPTERS
            <ArrowRight className="w-4 h-4 md:w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="https://github.com/aayushsh2003/Poornima-Nexus-Poornima-College-Of-Engineering"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 md:px-10 py-4 md:py-5 bg-white text-text-main border-2 border-border rounded-2xl font-black text-xs md:text-sm hover:border-accent hover:text-accent transition-all"
          >
            <Github className="w-4 h-4 md:w-5 h-5" />
            SOURCE CODE
          </a>
        </motion.div>
      </section>

      {/* Documents Grid */}
      <section className="space-y-12">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-text-main tracking-tight">Project Deliverables</h2>
            <p className="text-text-muted font-medium">Access all formal documentation and presentation materials.</p>
          </div>
          <div className="hidden md:block h-px flex-1 bg-border mx-12 mb-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FULL_DOCS.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white border border-border rounded-[2.5rem] p-8 hover:border-accent hover:shadow-2xl hover:shadow-brand-100 transition-all duration-500"
            >
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:rotate-3",
                doc.color === 'blue' && "bg-blue-50 text-blue-600",
                doc.color === 'purple' && "bg-purple-50 text-purple-600",
                doc.color === 'amber' && "bg-amber-50 text-amber-600",
                doc.color === 'rose' && "bg-rose-50 text-rose-600",
                doc.color === 'emerald' && "bg-emerald-50 text-emerald-600",
                doc.color === 'orange' && "bg-orange-50 text-orange-600",
              )}>
                <FileText className="w-7 h-7" />
              </div>
              
              <h3 className="text-xl font-black text-text-main mb-3">{doc.label}</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-8 font-medium">
                Formal {doc.label.toLowerCase()} detailing the technical aspects and research findings of Poornima Nexus.
              </p>

              <Link 
                to={doc.path}
                className="flex items-center justify-between w-full p-4 bg-bg-secondary rounded-xl group-hover:bg-accent group-hover:text-white transition-colors"
              >
                <span className="text-xs font-black uppercase tracking-widest">Open Document</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section Link */}
      <section className="relative overflow-hidden bg-text-main rounded-[3rem] p-12 md:p-20 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.2),transparent)]" />
        <div className="relative z-10 space-y-8">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">The Minds Behind The Project</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto font-medium">
            Meet the dedicated team of developers and researchers who brought Poornima Nexus to life.
          </p>
          <Link 
            to="/team"
            className="inline-flex items-center gap-3 px-12 py-6 bg-accent text-white rounded-2xl font-black text-sm hover:bg-brand-400 transition-all shadow-2xl shadow-brand-900/20"
          >
            VIEW TEAM PROFILES
            <Users className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
