import React, { useState } from 'react';
import Formulario from './Formulario/Formulario';
import VistaPrevia from './VistaPrevia';
import { usePortfolioStore } from '../lib/store';
import { generarZip } from '../lib/generador';
import { Download, LayoutTemplate } from 'lucide-react';

export default function GeneradorApp() {
  const { data, setTemplate } = usePortfolioStore();
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    setLoading(true);
    try {
      await generarZip(data);
    } catch (error) {
      console.error(error);
      alert('Error al generar el portafolio.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <header className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Generador de Portafolios</h1>
          <p className="text-gray-600">Completa tus datos y descarga tu proyecto Astro listo para desplegar.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border shadow-sm">
            <LayoutTemplate size={18} className="text-gray-500" />
            <select 
              className="bg-transparent border-none outline-none font-medium text-gray-700"
              value={data.template} 
              onChange={e => setTemplate(e.target.value as any)}
            >
              <option value="minimalist">Minimalista</option>
              <option value="technical">Técnica (Consola)</option>
              <option value="modern">Moderna (Creativa)</option>
            </select>
          </div>
          
          <button 
            onClick={handleExport}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold shadow-sm transition-colors disabled:opacity-50"
          >
            <Download size={18} />
            {loading ? 'Generando ZIP...' : 'Exportar Proyecto'}
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 h-[calc(100vh-140px)] min-h-[600px]">
        <Formulario />
        <VistaPrevia />
      </div>
    </div>
  );
}
