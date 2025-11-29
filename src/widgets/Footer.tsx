import React from 'react';
import { Instagram, Twitter, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-white/10 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-2">
            <span className="font-display font-bold text-xl text-white">
              LUMINARIA<span className="text-brand-green">VERDE</span>
            </span>
            <p className="mt-4 text-gray-400 text-sm max-w-sm leading-relaxed">
              Tu socio estratégico en iluminación LED para horticultura técnica en Europa. 
              Impulsamos tus cultivos con tecnología de vanguardia y análisis de datos.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Enlaces Rápidos</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="hover:text-brand-green cursor-pointer transition-colors">Sobre Nosotros</li>
              <li className="hover:text-brand-green cursor-pointer transition-colors">Envíos y Devoluciones</li>
              <li className="hover:text-brand-green cursor-pointer transition-colors">Garantía Europea</li>
              <li className="hover:text-brand-green cursor-pointer transition-colors">Programa Dropshipping B2B</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contacto</h3>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-brand-green hover:text-brand-black transition-all"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-brand-green hover:text-brand-black transition-all"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="bg-white/5 p-2 rounded-lg hover:bg-brand-green hover:text-brand-black transition-all"><Mail className="h-5 w-5" /></a>
            </div>
            <p className="text-sm text-gray-500 flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              Madrid • Berlin • Paris
            </p>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-600 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Luminaria Verde. Todos los derechos reservados.</p>
          <div className="mt-2 md:mt-0 space-x-4">
             <span>Privacidad</span>
             <span>Términos</span>
             <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
