import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-16 pb-8 border-t-4 border-cristal-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold italic mb-4 text-cristal-green">CRISTAL</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Única, Grande, Nuestra. La cerveza preferida de los chilenos.
              Disfruta con responsabilidad.
            </p>
          </div>

          <div>
            <h4 className="text-cristal-yellow font-bold uppercase tracking-wider mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#/nuestra-cerveza" className="hover:text-white transition-colors">Nuestra Cerveza</a></li>
              <li><a href="#/campanias" className="hover:text-white transition-colors">Campañas</a></li>
              <li><a href="#/historia" className="hover:text-white transition-colors">Historia</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cristal-yellow font-bold uppercase tracking-wider mb-4">Legales</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><span className="cursor-pointer hover:text-white">Términos y Condiciones</span></li>
              <li><span className="cursor-pointer hover:text-white">Política de Privacidad</span></li>
              <li><span className="cursor-pointer hover:text-white">Consumo Responsable</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-cristal-yellow font-bold uppercase tracking-wider mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-cristal-green transition-colors"><Facebook className="w-6 h-6"/></a>
              <a href="#" className="text-gray-400 hover:text-cristal-green transition-colors"><Instagram className="w-6 h-6"/></a>
              <a href="#" className="text-gray-400 hover:text-cristal-green transition-colors"><Twitter className="w-6 h-6"/></a>
              <a href="#" className="text-gray-400 hover:text-cristal-green transition-colors"><Youtube className="w-6 h-6"/></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Cervecería Chile. Todos los derechos reservados.</p>
          <p className="mt-2">Bebe con moderación. Prohibida su venta a menores de 18 años.</p>
        </div>
      </div>
    </footer>
  );
};