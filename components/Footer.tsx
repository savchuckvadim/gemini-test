import React from 'react';
import { Instagram, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-2">
            <span className="font-display font-bold text-xl text-white">
              LUMINARIA<span className="text-brand-green">VERDE</span>
            </span>
            <p className="mt-4 text-gray-400 text-sm max-w-sm">
              Especialistas en iluminación LED para horticultura técnica en España. 
              Tecnología punta para maximizar tu cosecha con el mínimo consumo.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-brand-green cursor-pointer">Sobre Nosotros</li>
              <li className="hover:text-brand-green cursor-pointer">Envíos y Devoluciones</li>
              <li className="hover:text-brand-green cursor-pointer">Garantía</li>
              <li className="hover:text-brand-green cursor-pointer">Dropshipping B2B</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contacto</h3>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-400 hover:text-white"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Mail className="h-5 w-5" /></a>
            </div>
            <p className="text-sm text-gray-500">Madrid, España</p>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} Luminaria Verde. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};