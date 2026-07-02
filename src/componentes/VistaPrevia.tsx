import React from 'react';
import { usePortfolioStore } from '../lib/store';
import Minimalista from '../plantillas/Minimalista';
import Tecnica from '../plantillas/Tecnica';
import Moderna from '../plantillas/Moderna';
import { Monitor, Smartphone } from 'lucide-react';
import { useState } from 'react';

export default function VistaPrevia() {
  const { data } = usePortfolioStore();
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');

  const renderTemplate = () => {
    switch (data.template) {
      case 'minimalist': return <Minimalista data={data} />;
      case 'technical': return <Tecnica data={data} />;
      case 'modern': return <Moderna data={data} />;
      default: return <Minimalista data={data} />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
      <div className="bg-white border-b px-4 py-3 flex justify-between items-center">
        <h2 className="font-semibold text-gray-700">Vista Previa en Vivo</h2>
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
          <button 
            onClick={() => setDevice('desktop')}
            className={`p-1.5 rounded-md ${device === 'desktop' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Monitor size={18}/>
          </button>
          <button 
            onClick={() => setDevice('mobile')}
            className={`p-1.5 rounded-md ${device === 'mobile' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Smartphone size={18}/>
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 flex justify-center items-start bg-gray-200/50">
        <div className={`bg-white shadow-2xl transition-all duration-300 origin-top overflow-y-auto overflow-x-hidden ${device === 'mobile' ? 'w-[375px] min-h-[812px] rounded-[2rem] border-8 border-gray-900 mt-4' : 'w-full h-full rounded-lg'}`}>
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
}
