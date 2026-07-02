import React, { useState } from 'react';
import { usePortfolioStore } from '../../lib/store';
import { consejos } from '../../lib/consejos';
import { User, Briefcase, Code, GraduationCap, Github } from 'lucide-react';
import { fetchGithubRepos } from '../../lib/github';

export default function Formulario() {
  const { data, updatePersonalInfo, updateData } = usePortfolioStore();
  const [activeTab, setActiveTab] = useState('personal');
  const [githubLoading, setGithubLoading] = useState(false);
  const [githubUsername, setGithubUsername] = useState('');

  const handleGithubImport = async () => {
    if (!githubUsername) return;
    setGithubLoading(true);
    const repos = await fetchGithubRepos(githubUsername);
    if (repos && repos.length > 0) {
      const newProjects = repos.map((r: any, idx: number) => ({
        id: Date.now().toString() + idx,
        name: r.name,
        description: r.description,
        technologies: r.language ? [r.language] : [],
        role: 'Desarrollador',
        challenges: '',
        results: '',
        link: r.url,
        repo: r.url
      }));
      updateData({ projects: [...data.projects, ...newProjects] });
      alert('Proyectos importados exitosamente.');
    } else {
      alert('No se encontraron repositorios o hubo un error.');
    }
    setGithubLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Contenido</h2>
      
      <div className="flex gap-2 mb-6 border-b pb-2 overflow-x-auto">
        <button onClick={() => setActiveTab('personal')} className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap ${activeTab === 'personal' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-500 hover:bg-gray-50'}`}><User size={18}/> Datos</button>
        <button onClick={() => setActiveTab('projects')} className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap ${activeTab === 'projects' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-500 hover:bg-gray-50'}`}><Code size={18}/> Proyectos</button>
        <button onClick={() => setActiveTab('experience')} className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap ${activeTab === 'experience' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-500 hover:bg-gray-50'}`}><Briefcase size={18}/> Experiencia</button>
      </div>

      <div className="space-y-6">
        {activeTab === 'personal' && (
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800 mb-6">
              <h4 className="font-semibold mb-2">💡 Consejos:</h4>
              <ul className="list-disc pl-5 space-y-1">
                {consejos.personalInfo.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
              <input type="text" className="w-full p-2 border rounded-md" value={data.personalInfo.name} onChange={e => updatePersonalInfo({ name: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rol Profesional</label>
              <input type="text" className="w-full p-2 border rounded-md" value={data.personalInfo.role} onChange={e => updatePersonalInfo({ role: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sobre Mí</label>
              <textarea className="w-full p-2 border rounded-md h-24" value={data.aboutMe} onChange={e => updateData({ aboutMe: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Habilidades (separadas por coma)</label>
              <input type="text" className="w-full p-2 border rounded-md" value={data.skills.technical.join(', ')} onChange={e => updateData({ skills: { ...data.skills, technical: e.target.value.split(',').map(s => s.trim()) } })} />
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800 mb-6">
              <h4 className="font-semibold mb-2">💡 Consejos para proyectos:</h4>
              <ul className="list-disc pl-5 space-y-1">
                {consejos.projects.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border">
              <h3 className="text-sm font-semibold mb-2 flex items-center gap-2"><Github size={16}/> Importar desde GitHub</h3>
              <div className="flex gap-2">
                <input type="text" placeholder="Usuario de GitHub" className="flex-1 p-2 border rounded-md" value={githubUsername} onChange={e => setGithubUsername(e.target.value)} />
                <button onClick={handleGithubImport} disabled={githubLoading} className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700 disabled:opacity-50">
                  {githubLoading ? 'Cargando...' : 'Importar'}
                </button>
              </div>
            </div>

            {data.projects.map((p, index) => (
              <div key={p.id} className="border p-4 rounded-lg space-y-3 relative">
                <button 
                  onClick={() => updateData({ projects: data.projects.filter(proj => proj.id !== p.id) })}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm"
                >Eliminar</button>
                <input type="text" className="w-full p-2 border rounded-md font-medium" value={p.name} placeholder="Nombre del proyecto" onChange={e => {
                  const newP = [...data.projects];
                  newP[index].name = e.target.value;
                  updateData({ projects: newP });
                }} />
                <textarea className="w-full p-2 border rounded-md text-sm" value={p.description} placeholder="Descripción" onChange={e => {
                  const newP = [...data.projects];
                  newP[index].description = e.target.value;
                  updateData({ projects: newP });
                }} />
                <input type="text" className="w-full p-2 border rounded-md text-sm" value={p.technologies.join(', ')} placeholder="Tecnologías (separadas por coma)" onChange={e => {
                  const newP = [...data.projects];
                  newP[index].technologies = e.target.value.split(',').map(s=>s.trim());
                  updateData({ projects: newP });
                }} />
                <input type="text" className="w-full p-2 border rounded-md text-sm" value={p.link} placeholder="Enlace al proyecto (URL)" onChange={e => {
                  const newP = [...data.projects];
                  newP[index].link = e.target.value;
                  updateData({ projects: newP });
                }} />
              </div>
            ))}
            <button 
              onClick={() => updateData({ projects: [...data.projects, { id: Date.now().toString(), name: 'Nuevo Proyecto', description: '', technologies: [], role: '', challenges: '', results: '', link: '', repo: '' }] })}
              className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 font-medium transition-colors"
            >
              + Agregar Proyecto
            </button>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-6">
            <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800 mb-6">
              <h4 className="font-semibold mb-2">💡 Consejos para experiencia:</h4>
              <ul className="list-disc pl-5 space-y-1">
                {consejos.experience.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>

            {data.experience.map((exp, index) => (
              <div key={exp.id} className="border p-4 rounded-lg space-y-3 relative">
                <button 
                  onClick={() => updateData({ experience: data.experience.filter(e => e.id !== exp.id) })}
                  className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm"
                >Eliminar</button>
                <input type="text" className="w-full p-2 border rounded-md font-medium" value={exp.role} placeholder="Rol (Ej. Frontend Developer)" onChange={e => {
                  const newE = [...data.experience];
                  newE[index].role = e.target.value;
                  updateData({ experience: newE });
                }} />
                <div className="flex gap-2">
                  <input type="text" className="flex-1 p-2 border rounded-md text-sm" value={exp.company} placeholder="Empresa" onChange={e => {
                    const newE = [...data.experience];
                    newE[index].company = e.target.value;
                    updateData({ experience: newE });
                  }} />
                  <input type="text" className="w-1/3 p-2 border rounded-md text-sm" value={exp.period} placeholder="Período" onChange={e => {
                    const newE = [...data.experience];
                    newE[index].period = e.target.value;
                    updateData({ experience: newE });
                  }} />
                </div>
                <textarea className="w-full p-2 border rounded-md text-sm" value={exp.description} placeholder="Descripción de tus responsabilidades y logros" onChange={e => {
                  const newE = [...data.experience];
                  newE[index].description = e.target.value;
                  updateData({ experience: newE });
                }} />
              </div>
            ))}
            <button 
              onClick={() => updateData({ experience: [...data.experience, { id: Date.now().toString(), role: '', company: '', period: '', description: '' }] })}
              className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 font-medium transition-colors"
            >
              + Agregar Experiencia
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
