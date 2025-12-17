import React from 'react';
import { Play } from 'lucide-react';

export const Campanias: React.FC = () => {
  const videos = [
    { title: "Verano Cristal 2024", img: "https://images.unsplash.com/photo-1532635241-17e820acc59f?q=80&w=2015&auto=format&fit=crop" },
    { title: "La Roja y Cristal", img: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=1931&auto=format&fit=crop" },
    { title: "Juntémonos", img: "https://images.unsplash.com/photo-1523567353-71cfc5bf96c2?q=80&w=2072&auto=format&fit=crop" },
    { title: "Refrescate", img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=1980&auto=format&fit=crop" },
  ];

  return (
    <div className="pt-20 min-h-screen bg-white">
       <div className="bg-cristal-yellow/10 py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold uppercase italic tracking-tighter mb-4 text-cristal-green">
          Campañas
        </h1>
        <p className="text-xl max-w-2xl mx-auto text-gray-700">
          Momentos icónicos que han marcado la historia de la publicidad en Chile.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((vid, i) => (
            <div key={i} className="relative group overflow-hidden rounded-2xl aspect-video cursor-pointer shadow-xl">
              <img 
                src={vid.img} 
                alt={vid.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-75 group-hover:brightness-100"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full border-2 border-white group-hover:scale-125 transition-transform duration-300">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-bold text-2xl uppercase italic">{vid.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};