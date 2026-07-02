import { create } from 'zustand';
import type { PortfolioData } from '../types';

interface PortfolioStore {
  data: PortfolioData;
  updateData: (newData: Partial<PortfolioData>) => void;
  updatePersonalInfo: (info: Partial<PortfolioData['personalInfo']>) => void;
  setTemplate: (template: PortfolioData['template']) => void;
}

const initialData: PortfolioData = {
  personalInfo: {
    name: 'Tu Nombre',
    role: 'Desarrollador Full Stack',
    location: 'Ciudad, País',
    email: 'correo@ejemplo.com',
    github: 'usuario',
    linkedin: 'usuario',
    website: 'https://tuweb.com',
  },
  aboutMe: 'Soy un desarrollador apasionado por crear soluciones escalables y aprender nuevas tecnologías.',
  skills: {
    technical: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    soft: ['Comunicación', 'Trabajo en equipo', 'Resolución de problemas'],
  },
  projects: [
    {
      id: '1',
      name: 'E-commerce App',
      description: 'Plataforma de comercio electrónico con carrito y pagos.',
      technologies: ['React', 'Node.js', 'Stripe'],
      role: 'Desarrollador Frontend',
      challenges: 'Manejo del estado complejo del carrito.',
      results: 'Aumento del 20% en ventas.',
      link: 'https://demo.com',
      repo: 'https://github.com/demo/repo'
    }
  ],
  experience: [
    {
      id: '1',
      role: 'Desarrollador Junior',
      company: 'Empresa Tech',
      period: 'Ene 2023 - Presente',
      description: 'Desarrollo de interfaces de usuario y consumo de APIs REST.'
    }
  ],
  education: [
    {
      id: '1',
      degree: 'Ingeniería en Sistemas',
      institution: 'Universidad Tecnológica',
      period: '2018 - 2022'
    }
  ],
  template: 'minimalist'
};

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  data: initialData,
  updateData: (newData) => set((state) => ({ data: { ...state.data, ...newData } })),
  updatePersonalInfo: (info) => set((state) => ({ 
    data: { 
      ...state.data, 
      personalInfo: { ...state.data.personalInfo, ...info } 
    } 
  })),
  setTemplate: (template) => set((state) => ({ data: { ...state.data, template } }))
}));
