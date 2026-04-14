import React from 'react';
import { motion } from 'motion/react';
import { PROJECT_DETAILS } from '../constants/content';
import { Info, Target, Cpu, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 px-3 py-1 bg-brand-50 border border-brand-100 rounded-full w-fit"
        >
          <Info className="w-3 h-3 text-accent" />
          <span className="text-[10px] font-black text-accent uppercase tracking-[0.2em]">About The Project</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black text-text-main tracking-tight"
        >
          Poornima Nexus
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-text-muted max-w-3xl leading-relaxed font-medium"
        >
          {PROJECT_DETAILS.subtitle}. A comprehensive digital ecosystem designed to bridge the gap between academic learning and real-world software development.
        </motion.p>
      </section>

      {/* Goals Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white border border-border rounded-[2.5rem] p-8 space-y-6"
        >
          <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-text-main">Our Mission</h2>
          <p className="text-text-muted leading-relaxed font-medium">
            To empower students at Poornima College of Engineering by providing a structured platform for open-source contribution, fostering a culture of collaborative learning, and enhancing technical proficiency through practical project experience.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white border border-border rounded-[2.5rem] p-8 space-y-6"
        >
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-text-main">Key Objectives</h2>
          <ul className="space-y-3">
            {[
              'Facilitate student engagement in open-source software.',
              'Provide mentorship and structured project guidance.',
              'Bridge the gap between academia and industry standards.',
              'Build a sustainable community of student developers.'
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-text-muted font-medium">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* Tech Stack */}
      <section className="bg-text-main rounded-[3rem] p-12 md:p-16 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.15),transparent)]" />
        <div className="relative z-10 space-y-12">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-accent font-black text-[10px] uppercase tracking-[0.3em]">
              <Cpu className="w-4 h-4" />
              Technology Stack
            </div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">Built with Modern Technologies</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {PROJECT_DETAILS.techStack.map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center hover:bg-white/10 transition-colors"
              >
                <span className="text-sm font-bold tracking-wide">{tech}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* College Info */}
      <section className="text-center space-y-6 py-10">
        <h2 className="text-2xl font-black text-text-main">Academic Context</h2>
        <div className="max-w-2xl mx-auto p-8 bg-bg-secondary rounded-[2rem] border border-border">
          <p className="text-text-muted font-medium leading-relaxed">
            This project is developed as a part of the Final Year curriculum at <strong>{PROJECT_DETAILS.college}</strong>, under the <strong>{PROJECT_DETAILS.department}</strong>. It represents our commitment to academic excellence and innovation in the field of <strong>{PROJECT_DETAILS.focusArea}</strong>.
          </p>
        </div>
      </section>
    </div>
  );
}
