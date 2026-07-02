import React from 'react';
import type { PortfolioData } from '../types';

export default function Moderna({ data }: { data: PortfolioData }) {
  return (
    <div className="min-h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-white p-4 md:p-8 font-sans text-slate-900 overflow-x-hidden relative">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-20 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <main className="max-w-5xl mx-auto relative z-10">
        <header className="py-20 text-center md:text-left flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="inline-block px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-semibold text-sm mb-6 shadow-sm">
              ✨ Disponible para nuevas oportunidades
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 mb-6 tracking-tight">
              {data.personalInfo.name || 'Tu Nombre'}
            </h1>
            <p className="text-2xl md:text-3xl text-slate-700 mb-8 font-medium">
              {data.personalInfo.role}
            </p>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto md:mx-0">
              {data.aboutMe}
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
              {data.personalInfo.github && (
                <a href={`https://github.com/${data.personalInfo.github}`} target="_blank" rel="noreferrer" className="px-6 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                  GitHub
                </a>
              )}
              {data.personalInfo.linkedin && (
                <a href={`https://linkedin.com/in/${data.personalInfo.linkedin}`} target="_blank" rel="noreferrer" className="px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl font-medium hover:bg-slate-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
                  LinkedIn
                </a>
              )}
              {data.personalInfo.email && (
                <a href={`mailto:${data.personalInfo.email}`} className="px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl font-medium hover:bg-slate-50 transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
                  Contacto
                </a>
              )}
            </div>
          </div>
        </header>

        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Stack Tecnológico</h2>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
          <div className="flex flex-wrap gap-3">
            {data.skills.technical.map((skill, i) => (
              skill.trim() && (
                <span key={i} className="glass px-5 py-2.5 rounded-xl text-slate-800 font-semibold hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-default">
                  {skill.trim()}
                </span>
              )
            ))}
          </div>
        </section>

        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Proyectos Destacados</h2>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {data.projects.map(p => (
              <div key={p.id} className="glass rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 group border border-white/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
                <h3 className="text-2xl font-bold mb-3 text-slate-800 group-hover:text-indigo-600 transition-colors">{p.name || 'Proyecto'}</h3>
                <p className="text-slate-600 mb-6 line-clamp-3 leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.technologies.map((t, i) => t.trim() && (
                    <span key={i} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold tracking-wide">
                      {t.trim()}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-indigo-600 font-bold text-sm hover:text-indigo-800 group/link">
                    Ver Proyecto 
                    <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Experiencia</h2>
            <div className="h-px bg-slate-200 flex-1"></div>
          </div>
          <div className="space-y-6">
            {data.experience.map(exp => (
              <div key={exp.id} className="glass rounded-3xl p-8 border border-white/50 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <h3 className="text-xl font-bold text-slate-800">{exp.role}</h3>
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <div className="text-indigo-600 font-semibold mb-4">
                  {exp.company}
                </div>
                <p className="text-slate-600 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
