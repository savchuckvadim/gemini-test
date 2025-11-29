import { Product } from '../types';

// This simulates the database connected to NestJS
const MOCK_DB: Product[] = [
  {
    id: '1',
    name: 'Jungle Predator 600W',
    price: 650,
    category: 'LED',
    wattage: 600,
    spectrum: 'Full Spectrum + UV + IR',
    coverage: '1.5m x 1.5m',
    image: 'https://picsum.photos/seed/grow1/600/600',
    manufacturer: 'GrowTheJungle',
    shortDescription: 'La bestia para floración explosiva.',
    fullDescription: 'El Jungle Predator 600W es la solución definitiva para cultivadores profesionales. Con diodos Samsung LM301H y un espectro optimizado, garantiza rendimientos masivos.'
  },
  {
    id: '2',
    name: 'Spider Farmer SE3000',
    price: 380,
    category: 'LED',
    wattage: 300,
    spectrum: 'Full Spectrum',
    coverage: '1m x 1m',
    image: 'https://picsum.photos/seed/grow2/600/600',
    manufacturer: 'Spider Farmer',
    shortDescription: 'Eficiencia y cobertura uniforme para espacios medios.',
    fullDescription: 'Diseñado para armarios de 1x1m, este panel ofrece una distribución de luz inigualable gracias a su diseño de barras. Ideal para ciclo completo.'
  },
  {
    id: '3',
    name: 'Quantum Board Pro 240W',
    price: 220,
    category: 'LED',
    wattage: 240,
    spectrum: '3500K + 660nm Red',
    coverage: '0.8m x 0.8m',
    image: 'https://picsum.photos/seed/grow3/600/600',
    manufacturer: 'Generic Premium',
    shortDescription: 'El estándar de oro para principiantes avanzados.',
    fullDescription: 'Placa Quantum de alta eficiencia. Silenciosa, sin ventiladores y extremadamente potente para su tamaño. Perfecta para vegetativo y floración.'
  },
  {
    id: '4',
    name: 'Lumatek Zeus 1000W Xtreme',
    price: 1200,
    category: 'LED',
    wattage: 1000,
    spectrum: 'Full Spectrum CO2',
    coverage: '2m x 2m',
    image: 'https://picsum.photos/seed/grow4/600/600',
    manufacturer: 'Lumatek',
    shortDescription: 'Potencia industrial para salas con CO2 suplementario.',
    fullDescription: 'Solo para expertos. Esta luminaria requiere suplementación de CO2 para aprovechar su inmenso flujo de fotones (PPF).'
  },
  {
    id: '5',
    name: 'Smart Controller V2',
    price: 150,
    category: 'Accessories',
    wattage: 0,
    spectrum: 'N/A',
    coverage: 'N/A',
    image: 'https://picsum.photos/seed/grow5/600/600',
    manufacturer: 'LuminariaTech',
    shortDescription: 'Control total de amanecer, atardecer y potencia.',
    fullDescription: 'Automatiza tus ciclos de luz con precisión digital. Compatible con todos nuestros modelos LED regulables.'
  },
   {
    id: '6',
    name: 'EcoBar 150W',
    price: 120,
    category: 'LED',
    wattage: 150,
    spectrum: 'Vegetative Blue',
    coverage: '0.6m x 1.2m',
    image: 'https://picsum.photos/seed/grow6/600/600',
    manufacturer: 'Spider Farmer',
    shortDescription: 'Especializada para esquejes y madres.',
    fullDescription: 'Barra LED de bajo consumo optimizada para el crecimiento vegetativo rápido y saludable.'
  }
];

// Abstracting API calls to prepare for NestJS
export const ProductApi = {
  getAll: async (): Promise<Product[]> => {
    // In real app: return axios.get('/api/products')
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_DB), 300));
  },
  getById: async (id: string): Promise<Product | undefined> => {
    // In real app: return axios.get(`/api/products/${id}`)
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_DB.find(p => p.id === id)), 200));
  }
};
