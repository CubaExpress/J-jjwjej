import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?q=80&w=2071&auto=format&fit=crop" 
            alt="Amigos tomando cerveza" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cristal-green/90 via-cristal-green/40 to-transparent"></div>
        </div>
        
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-8xl font-bold text-white uppercase italic tracking-tighter mb-4 drop-shadow-lg animate-fade-in-up">
            Única, Grande,<br/> <span className="text-cristal-yellow">Nuestra</span>
          </h1>
          <p className="text-xl md:text-2xl text-white font-light mb-8 max-w-2xl drop-shadow-md">
            El sabor que nos une desde siempre. Refrescante, auténtica y chilena.
          </p>
          <Link 
            to="/nuestra-cerveza"
            className="group bg-cristal-yellow text-cristal-darkGreen px-8 py-4 rounded-full font-bold text-lg uppercase tracking-wider hover:bg-white transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
          >
            Descubre nuestras cervezas
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Intro Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img 
              src="https://images.unsplash.com/photo-1608270586620-248524c67de9?q=80&w=2070&auto=format&fit=crop" 
              alt="Cerveza sirviendose" 
              className="rounded-lg shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-4xl font-bold text-cristal-green uppercase italic">La Frescura de Chile</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              En cada botella de Cristal hay una historia de tradición y calidad. Seleccionamos los mejores ingredientes naturales para entregarte esa frescura única que nos caracteriza.
            </p>
            <div className="flex gap-4">
              <div className="flex flex-col items-center p-4 bg-white rounded shadow-sm">
                <Star className="text-cristal-yellow w-8 h-8 mb-2" fill="currentColor"/>
                <span className="font-bold text-gray-800">Calidad</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white rounded shadow-sm">
                <span className="text-cristal-yellow font-bold text-2xl mb-1">100%</span>
                <span className="font-bold text-gray-800">Natural</span>
              </div>
            </div>
            <Link to="/proceso" className="inline-block text-cristal-green font-bold border-b-2 border-cristal-green hover:text-cristal-yellow hover:border-cristal-yellow transition-colors">
              Conoce nuestro proceso &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Campaign Banner */}
      <section className="relative py-32 bg-cristal-darkGreen">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white uppercase italic mb-8">
            Campañas <span className="text-cristal-yellow">Históricas</span>
          </h2>
          <p className="text-white text-xl mb-10 max-w-3xl mx-auto">
            Hemos estado presentes en los momentos más importantes de los chilenos. Revive nuestros mejores comerciales.
          </p>
          <Link to="/campanias" className="border-2 border-white text-white px-10 py-3 rounded-full font-bold uppercase hover:bg-white hover:text-cristal-green transition-all duration-300">
            Ver Campañas
          </Link>
        </div>
      </section>
    </div>
  );
};