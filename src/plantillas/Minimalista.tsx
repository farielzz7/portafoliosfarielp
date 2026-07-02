import React from 'react';
import type { PortfolioData } from '../types';

export default function Minimalista({ data }: { data: PortfolioData }) {
  return (
    <div className="bg-white text-zinc-900 font-sans min-h-full p-6 md:p-16 max-w-4xl mx-auto selection:bg-zinc-900 selection:text-white">
      <header className="mb-20 pt-10">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{data.personalInfo.name || 'Tu Nombre'}</h1>
        <p className="text-xl md:text-2xl text-zinc-500 font-light tracking-wide mb-8">{data.personalInfo.role || 'Tu Rol'}</p>
        <p className="text-lg text-zinc-700 leading-relaxed max-w-2xl mb-8 font-light">{data.aboutMe}</p>
        
        <div className="flex flex-wrap gap-6 text-sm text-zinc-500 font-medium tracking-wide">
          {data.personalInfo.location && <span className="flex items-center gap-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg> {data.personalInfo.location}</span>}
          {data.personalInfo.email && <span className="flex items-center gap-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> {data.personalInfo.email}</span>}
          {data.personalInfo.github && <a href={`https://github.com/${data.personalInfo.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-zinc-900 transition-colors"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg> GitHub</a>}
        </div>
      </header>

      <section className="mb-20">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8">Stack</h2>
        <div className="flex flex-wrap gap-2">
          {data.skills.technical.map((skill, i) => (
            skill.trim() && <span key={i} className="bg-zinc-100/50 border border-zinc-200 px-4 py-1.5 rounded-md text-sm font-medium text-zinc-700">{skill.trim()}</span>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8">Proyectos</h2>
        <div className="grid gap-12">
          {data.projects.map(p => (
            <article key={p.id} className="group">
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-4 gap-2">
                <h3 className="text-2xl font-semibold text-zinc-900">{p.name || 'Proyecto'}</h3>
                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-900 text-sm font-medium transition-colors flex items-center gap-1">Ver Proyecto <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></a>}
              </div>
              <p className="text-zinc-600 mb-6 leading-relaxed font-light">{p.description}</p>
              <div className="flex gap-2 flex-wrap">
                {p.technologies.map((t, i) => t.trim() && <span key={i} className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{t.trim()}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8">Experiencia</h2>
        <div className="grid gap-12">
          {data.experience.map(exp => (
            <article key={exp.id} className="relative pl-6 border-l border-zinc-200">
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2 gap-2">
                <h3 className="text-xl font-semibold text-zinc-900">{exp.role || 'Rol'}</h3>
                <span className="text-sm font-medium tracking-wide text-zinc-400">{exp.period}</span>
              </div>
              <p className="text-md text-zinc-900 font-medium mb-4">{exp.company}</p>
              <p className="text-zinc-600 leading-relaxed font-light">{exp.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
