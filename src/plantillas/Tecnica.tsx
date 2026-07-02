import React from 'react';
import type { PortfolioData } from '../types';

export default function Tecnica({ data }: { data: PortfolioData }) {
  return (
    <div className="bg-[#0D1117] text-[#58A6FF] font-mono min-h-full p-6 md:p-12 max-w-4xl mx-auto selection:bg-[#58A6FF] selection:text-[#0D1117]">
      <div className="flex items-center justify-between border-b border-[#30363D] pb-4 mb-8">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
        </div>
        <div className="text-[#8B949E] text-sm">~/portafolio</div>
      </div>

      <div className="mb-12">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-[#C9D1D9]">
          <span className="text-[#238636]">$</span> whoami
        </h1>
        <div className="mt-4 text-[#8B949E] pl-4 border-l-2 border-[#30363D] space-y-2">
          <p><span className="text-[#79C0FF]">name:</span> <span className="text-[#C9D1D9]">{data.personalInfo.name || 'user'}</span></p>
          <p><span className="text-[#79C0FF]">role:</span> <span className="text-[#C9D1D9]">{data.personalInfo.role}</span></p>
          {data.personalInfo.location && <p><span className="text-[#79C0FF]">location:</span> <span className="text-[#C9D1D9]">{data.personalInfo.location}</span></p>}
          {data.personalInfo.github && <p><span className="text-[#79C0FF]">github:</span> <a href={`https://github.com/${data.personalInfo.github}`} target="_blank" rel="noreferrer" className="text-[#58A6FF] hover:underline">{data.personalInfo.github}</a></p>}
        </div>
        <div className="mt-6">
          <p className="text-[#238636] mb-2">$ cat about.md</p>
          <p className="text-[#C9D1D9] pl-4">{data.aboutMe}</p>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl text-[#C9D1D9] mb-4"><span className="text-[#238636]">$</span> ls -l ./skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 pl-4">
          {data.skills.technical.map((skill, i) => (
            skill.trim() && <span key={i} className="text-[#D2A8FF]">drwxr-xr-x  {skill.trim()}</span>
          ))}
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl text-[#C9D1D9] mb-6"><span className="text-[#238636]">$</span> ./show_projects.sh</h2>
        <div className="pl-4 space-y-8">
          {data.projects.map(p => (
            <div key={p.id} className="border border-[#30363D] bg-[#161B22] p-6 rounded-lg hover:border-[#8B949E] transition-colors">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl text-[#58A6FF] font-bold">{p.name || 'project'}</h3>
                {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-[#8B949E] hover:text-[#C9D1D9] text-sm flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>}
              </div>
              <p className="text-[#C9D1D9] mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.technologies.map((t, i) => t.trim() && <span key={i} className="px-2 py-1 bg-[#0D1117] border border-[#30363D] rounded text-xs text-[#79C0FF]">{t.trim()}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl text-[#C9D1D9] mb-6"><span className="text-[#238636]">$</span> tail -f experience.log</h2>
        <div className="pl-4 space-y-6 font-mono text-sm">
          {data.experience.map(exp => (
            <div key={exp.id} className="text-[#8B949E]">
              <span className="text-[#FF7B72]">[{exp.period}]</span> <span className="text-[#A5D6FF] font-bold">{exp.role}</span> @ <span className="text-[#C9D1D9]">{exp.company}</span>
              <p className="text-[#C9D1D9] mt-2 ml-4">» {exp.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-[#238636] animate-pulse">_</div>
    </div>
  );
}
