import React from 'react';

export const Historia: React.FC = () => {
  const events = [
    { year: 1850, title: "El Origen", desc: "Comienza la tradición cervecera en Valparaíso." },
    { year: 1978, title: "Nace un Icono", desc: "Lanzamiento oficial de la marca Cristal tal como la conocemos hoy." },
    { year: 1990, title: "Líder de Mercado", desc: "Cristal se consolida como la cerveza preferida de los chilenos." },
    { year: 2000, title: "Innovación", desc: "Se introducen nuevos formatos y variedades para los nuevos tiempos." },
    { year: 2024, title: "Única, Grande, Nuestra", desc: "Seguimos refrescando a Chile con la misma pasión de siempre." }
  ];

  return (
    <div className="pt-20 min-h-screen bg-white">
      <div className="relative h-96 w-full mb-20">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1595856452277-27b2c9305dfd?q=80&w=2070&auto=format&fit=crop" 
            alt="Historia Banner" 
            className="w-full h-full object-cover grayscale opacity-30"
          />
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white"></div>
        </div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-bold text-cristal-green uppercase italic tracking-tighter drop-shadow-xl">
            Nuestra Historia
          </h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-20">
        <div className="relative border-l-4 border-cristal-green/20 ml-6 md:ml-12 space-y-16">
          {events.map((event, i) => (
            <div key={i} className="relative pl-12 md:pl-16 group">
              {/* Dot */}
              <div className="absolute -left-[10px] top-2 w-5 h-5 bg-white border-4 border-cristal-green rounded-full group-hover:bg-cristal-yellow group-hover:border-cristal-yellow transition-colors duration-300"></div>
              
              <div className="flex flex-col md:flex-row md:items-baseline gap-4">
                <span className="text-5xl font-bold text-cristal-green/40 group-hover:text-cristal-green transition-colors font-mono">
                  {event.year}
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 uppercase mb-2">{event.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">{event.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};