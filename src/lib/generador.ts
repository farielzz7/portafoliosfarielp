import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { PortfolioData } from '../types';

export async function generarZip(data: PortfolioData) {
  const zip = new JSZip();

  const packageJson = {
    name: "mi-portafolio",
    type: "module",
    version: "1.0.0",
    scripts: {
      dev: "astro dev",
      build: "astro check && astro build",
      preview: "astro preview",
      astro: "astro"
    },
    dependencies: {
      "@astrojs/check": "^0.7.0",
      "@astrojs/tailwind": "^5.1.0",
      "astro": "^4.11.3",
      "tailwindcss": "^3.4.4",
      "typescript": "^5.5.2"
    }
  };

  zip.file('package.json', JSON.stringify(packageJson, null, 2));

  const astroConfig = `import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
});`;
  zip.file('astro.config.mjs', astroConfig);

  const tailwindConfig = `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {},
  },
  plugins: [],
}`;
  zip.file('tailwind.config.mjs', tailwindConfig);

  const tsConfig = `{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}`;
  zip.file('tsconfig.json', tsConfig);

  zip.file('src/data.json', JSON.stringify(data, null, 2));

  const globalCss = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { scroll-behavior: smooth; }
  body { font-family: 'Inter', sans-serif; }
  h1, h2, h3, h4, h5, h6 { font-family: 'Outfit', sans-serif; }
}

.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}`;
  zip.file('src/styles/global.css', globalCss);

  let layoutAstro = '';
  let indexAstro = '';

  if (data.template === 'minimalist') {
    layoutAstro = `---
import '../styles/global.css';
interface Props { title: string; }
const { title } = Astro.props;
---
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{title}</title>
  </head>
  <body class="bg-white text-zinc-900 selection:bg-zinc-900 selection:text-white">
    <slot />
  </body>
</html>`;

    indexAstro = `---
import Layout from '../layouts/Layout.astro';
import data from '../data.json';
---
<Layout title={\`Portafolio de \${data.personalInfo.name}\`}>
  <main class="min-h-full p-6 md:p-16 max-w-4xl mx-auto">
    <header class="mb-20 pt-10">
      <h1 class="text-4xl md:text-6xl font-bold tracking-tight mb-6">{data.personalInfo.name || 'Tu Nombre'}</h1>
      <p class="text-xl md:text-2xl text-zinc-500 font-light tracking-wide mb-8">{data.personalInfo.role || 'Tu Rol'}</p>
      <p class="text-lg text-zinc-700 leading-relaxed max-w-2xl mb-8 font-light">{data.aboutMe}</p>
      <div class="flex flex-wrap gap-6 text-sm text-zinc-500 font-medium tracking-wide">
        {data.personalInfo.location && <span>📍 {data.personalInfo.location}</span>}
        {data.personalInfo.email && <span>✉️ {data.personalInfo.email}</span>}
        {data.personalInfo.github && <a href={\`https://github.com/\${data.personalInfo.github}\`} target="_blank" class="hover:text-zinc-900">🔗 GitHub</a>}
      </div>
    </header>

    <section class="mb-20">
      <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8">Stack</h2>
      <div class="flex flex-wrap gap-2">
        {data.skills.technical.map(skill => (
          skill.trim() && <span class="bg-zinc-100/50 border border-zinc-200 px-4 py-1.5 rounded-md text-sm font-medium text-zinc-700">{skill.trim()}</span>
        ))}
      </div>
    </section>

    <section class="mb-20">
      <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8">Proyectos</h2>
      <div class="grid gap-12">
        {data.projects.map(p => (
          <article class="group">
            <div class="flex flex-col md:flex-row md:justify-between md:items-baseline mb-4 gap-2">
              <h3 class="text-2xl font-semibold text-zinc-900">{p.name}</h3>
              {p.link && <a href={p.link} target="_blank" class="text-zinc-400 hover:text-zinc-900 text-sm font-medium">Ver Proyecto →</a>}
            </div>
            <p class="text-zinc-600 mb-6 leading-relaxed font-light">{p.description}</p>
            <div class="flex gap-2 flex-wrap">
              {p.technologies.map(t => t.trim() && <span class="text-xs font-medium text-zinc-500 uppercase tracking-wider">{t.trim()}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>

    <section class="mb-20">
      <h2 class="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8">Experiencia</h2>
      <div class="grid gap-12">
        {data.experience.map(exp => (
          <article class="relative pl-6 border-l border-zinc-200">
            <div class="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2 gap-2">
              <h3 class="text-xl font-semibold text-zinc-900">{exp.role}</h3>
              <span class="text-sm font-medium tracking-wide text-zinc-400">{exp.period}</span>
            </div>
            <p class="text-md text-zinc-900 font-medium mb-4">{exp.company}</p>
            <p class="text-zinc-600 leading-relaxed font-light">{exp.description}</p>
          </article>
        ))}
      </div>
    </section>
  </main>
</Layout>`;
  } else if (data.template === 'technical') {
    layoutAstro = `---
import '../styles/global.css';
interface Props { title: string; }
const { title } = Astro.props;
---
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{title}</title>
  </head>
  <body class="bg-[#0D1117] text-[#58A6FF] font-mono selection:bg-[#58A6FF] selection:text-[#0D1117]">
    <slot />
  </body>
</html>`;
    indexAstro = `---
import Layout from '../layouts/Layout.astro';
import data from '../data.json';
---
<Layout title={\`Portafolio de \${data.personalInfo.name}\`}>
  <main class="min-h-full p-6 md:p-12 max-w-4xl mx-auto">
    <div class="flex items-center justify-between border-b border-[#30363D] pb-4 mb-8">
      <div class="flex gap-2">
        <div class="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
        <div class="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
        <div class="w-3 h-3 rounded-full bg-[#27C93F]"></div>
      </div>
      <div class="text-[#8B949E] text-sm">~/portafolio</div>
    </div>

    <div class="mb-12">
      <h1 class="text-3xl md:text-5xl font-bold mb-4 text-[#C9D1D9]"><span class="text-[#238636]">$</span> whoami</h1>
      <div class="mt-4 text-[#8B949E] pl-4 border-l-2 border-[#30363D] space-y-2">
        <p><span class="text-[#79C0FF]">name:</span> <span class="text-[#C9D1D9]">{data.personalInfo.name || 'user'}</span></p>
        <p><span class="text-[#79C0FF]">role:</span> <span class="text-[#C9D1D9]">{data.personalInfo.role}</span></p>
        {data.personalInfo.location && <p><span class="text-[#79C0FF]">location:</span> <span class="text-[#C9D1D9]">{data.personalInfo.location}</span></p>}
      </div>
      <div class="mt-6">
        <p class="text-[#238636] mb-2">$ cat about.md</p>
        <p class="text-[#C9D1D9] pl-4">{data.aboutMe}</p>
      </div>
    </div>

    <div class="mb-12">
      <h2 class="text-2xl text-[#C9D1D9] mb-4"><span class="text-[#238636]">$</span> ls -l ./skills</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-2 pl-4">
        {data.skills.technical.map(skill => (
          skill.trim() && <span class="text-[#D2A8FF]">drwxr-xr-x  {skill.trim()}</span>
        ))}
      </div>
    </div>

    <div class="mb-12">
      <h2 class="text-2xl text-[#C9D1D9] mb-6"><span class="text-[#238636]">$</span> ./show_projects.sh</h2>
      <div class="pl-4 space-y-8">
        {data.projects.map(p => (
          <div class="border border-[#30363D] bg-[#161B22] p-6 rounded-lg hover:border-[#8B949E] transition-colors">
            <h3 class="text-xl text-[#58A6FF] font-bold mb-2">{p.name} {p.link && <a href={p.link} class="text-[#8B949E] text-sm hover:text-[#C9D1D9]">[Link]</a>}</h3>
            <p class="text-[#C9D1D9] mb-4">{p.description}</p>
            <div class="flex flex-wrap gap-2">
              {p.technologies.map(t => t.trim() && <span class="px-2 py-1 bg-[#0D1117] border border-[#30363D] rounded text-xs text-[#79C0FF]">{t.trim()}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>

    <div class="mb-12">
      <h2 class="text-2xl text-[#C9D1D9] mb-6"><span class="text-[#238636]">$</span> tail -f experience.log</h2>
      <div class="pl-4 space-y-6 font-mono text-sm">
        {data.experience.map(exp => (
          <div class="text-[#8B949E]">
            <span class="text-[#FF7B72]">[{exp.period}]</span> <span class="text-[#A5D6FF] font-bold">{exp.role}</span> @ <span class="text-[#C9D1D9]">{exp.company}</span>
            <p class="text-[#C9D1D9] mt-2 ml-4">» {exp.description}</p>
          </div>
        ))}
      </div>
    </div>
    <div class="text-[#238636] animate-pulse">_</div>
  </main>
</Layout>`;
  } else {
    // Modern
    layoutAstro = `---
import '../styles/global.css';
interface Props { title: string; }
const { title } = Astro.props;
---
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{title}</title>
  </head>
  <body class="bg-slate-50 text-slate-900">
    <slot />
  </body>
</html>`;
    indexAstro = `---
import Layout from '../layouts/Layout.astro';
import data from '../data.json';
---
<Layout title={\`Portafolio de \${data.personalInfo.name}\`}>
  <div class="min-h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-white p-4 md:p-8 font-sans overflow-x-hidden relative">
    <div class="absolute top-0 left-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
    <div class="absolute top-0 right-0 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
    <div class="absolute -bottom-32 left-20 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

    <main class="max-w-5xl mx-auto relative z-10">
      <header class="py-20 text-center md:text-left flex flex-col md:flex-row items-center gap-12">
        <div class="flex-1">
          <div class="inline-block px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 font-semibold text-sm mb-6 shadow-sm">
            ✨ Disponible para nuevas oportunidades
          </div>
          <h1 class="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 mb-6 tracking-tight">
            {data.personalInfo.name || 'Tu Nombre'}
          </h1>
          <p class="text-2xl md:text-3xl text-slate-700 mb-8 font-medium">{data.personalInfo.role}</p>
          <p class="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto md:mx-0">{data.aboutMe}</p>
        </div>
      </header>

      <section class="mb-24">
        <div class="flex items-center gap-4 mb-10">
          <h2 class="text-3xl font-bold text-slate-800 tracking-tight">Stack Tecnológico</h2>
          <div class="h-px bg-slate-200 flex-1"></div>
        </div>
        <div class="flex flex-wrap gap-3">
          {data.skills.technical.map(skill => skill.trim() && (
            <span class="glass px-5 py-2.5 rounded-xl text-slate-800 font-semibold hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              {skill.trim()}
            </span>
          ))}
        </div>
      </section>

      <section class="mb-24">
        <div class="flex items-center gap-4 mb-10">
          <h2 class="text-3xl font-bold text-slate-800 tracking-tight">Proyectos Destacados</h2>
          <div class="h-px bg-slate-200 flex-1"></div>
        </div>
        <div class="grid md:grid-cols-2 gap-8">
          {data.projects.map(p => (
            <div class="glass rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 group border border-white/50 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
              <h3 class="text-2xl font-bold mb-3 text-slate-800 group-hover:text-indigo-600 transition-colors">{p.name}</h3>
              <p class="text-slate-600 mb-6 line-clamp-3 leading-relaxed">{p.description}</p>
              <div class="flex flex-wrap gap-2 mb-6">
                {p.technologies.map(t => t.trim() && <span class="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-xs font-bold tracking-wide">{t.trim()}</span>)}
              </div>
              {p.link && <a href={p.link} target="_blank" class="text-indigo-600 font-bold text-sm hover:text-indigo-800">Ver Proyecto ↗</a>}
            </div>
          ))}
        </div>
      </section>

      <section class="mb-24">
        <div class="flex items-center gap-4 mb-10">
          <h2 class="text-3xl font-bold text-slate-800 tracking-tight">Experiencia</h2>
          <div class="h-px bg-slate-200 flex-1"></div>
        </div>
        <div class="space-y-6">
          {data.experience.map(exp => (
            <div class="glass rounded-3xl p-8 border border-white/50 hover:shadow-lg transition-shadow">
              <div class="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <h3 class="text-xl font-bold text-slate-800">{exp.role}</h3>
                <span class="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold whitespace-nowrap">{exp.period}</span>
              </div>
              <div class="text-indigo-600 font-semibold mb-4">{exp.company}</div>
              <p class="text-slate-600 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  </div>
</Layout>`;
  }

  zip.file('src/layouts/Layout.astro', layoutAstro);
  zip.file('src/pages/index.astro', indexAstro);

  const blob = await zip.generateAsync({ type: 'blob' });
  saveAs(blob, 'mi-portafolio-astro.zip');
}
