import React from 'react';
import { Droplet, Thermometer, Wheat, Zap } from 'lucide-react';

export const Proceso: React.FC = () => {
  const steps = [
    {
      icon: <Wheat className="w-12 h-12 text-cristal-yellow" />,
      title: "Molienda",
      desc: "Seleccionamos la mejor cebada malteada y la molemos cuidadosamente para extraer todos sus azúcares fermentables.",
      img: "https://images.unsplash.com/photo-1588665780516-72439589d892?q=80&w=2066&auto=format&fit=crop"
    },
    {
      icon: <Droplet className="w-12 h-12 text-blue-400" />,
      title: "Maceración",
      desc: "Mezclamos la malta con agua pura y cristalina, controlando la temperatura para obtener el mosto perfecto.",
      img: "https://images.unsplash.com/photo-1629247656209-470b435fb349?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <Thermometer className="w-12 h-12 text-red-500" />,
      title: "Cocción",
      desc: "Hervimos el mosto y agregamos lúpulo, el cual le otorga el amargor y aroma característico de Cristal.",
      img: "https://images.unsplash.com/photo-1559818817-299f2b960fa0?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: <Zap className="w-12 h-12 text-green-400" />,
      title: "Fermentación",
      desc: "Agregamos nuestra levadura exclusiva, transformando los azúcares en alcohol y CO2 de manera natural.",
      img: "https://images.unsplash.com/photo-1596706782806-38374d82f7c0?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="bg-cristal-darkGreen py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold uppercase italic tracking-tighter mb-4 text-white">
          Proceso de <span className="text-cristal-yellow">Elaboración</span>
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="space-y-24">
          {steps.map((step, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1 w-full relative group">
                <div className="absolute inset-0 bg-cristal-green transform translate-x-4 translate-y-4 rounded-xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
                <img src={step.img} alt={step.title} className="w-full h-80 object-cover rounded-xl shadow-lg border-2 border-white" />
              </div>
              
              <div className="flex-1 space-y-6">
                <div className="bg-white p-4 rounded-full w-fit shadow-md border border-gray-100">
                  {step.icon}
                </div>
                <h2 className="text-4xl font-bold text-gray-800 uppercase italic">
                  <span className="text-cristal-green text-6xl mr-4 opacity-30">{idx + 1}.</span>
                  {step.title}
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};