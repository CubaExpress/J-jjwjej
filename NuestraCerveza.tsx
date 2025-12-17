import React from 'react';
import { useCart } from '../context/CartContext';
import { Product } from '../types';
import { ShoppingCart, Plus } from 'lucide-react';

const products: Product[] = [
  {
    id: 1,
    name: "Cristal Lager",
    description: "La clásica. Refrescante y equilibrada, perfecta para cualquier momento.",
    price: 4990,
    image: "https://images.unsplash.com/photo-1618183479302-1e0aa382c36b?q=80&w=1974&auto=format&fit=crop",
    category: "Lager"
  },
  {
    id: 2,
    name: "Cristal Cero",
    description: "Todo el sabor de Cristal, pero con 0.0% alcohol. Disfruta sin restricciones.",
    price: 4590,
    image: "https://images.unsplash.com/photo-1606758661706-53856b3b0d2d?q=80&w=1974&auto=format&fit=crop",
    category: "Sin Alcohol"
  },
  {
    id: 3,
    name: "Cristal Orígenes",
    description: "Una receta especial con toques de miel del sur de Chile.",
    price: 5990,
    image: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?q=80&w=2070&auto=format&fit=crop",
    category: "Premium"
  },
  {
    id: 4,
    name: "Cristal Light",
    description: "Menos calorías, misma frescura. Ideal para disfrutar ligero.",
    price: 4990,
    image: "https://images.unsplash.com/photo-1575494328203-3162788e89f5?q=80&w=1974&auto=format&fit=crop",
    category: "Light"
  },
  {
    id: 5,
    name: "Pack Fiesta (24u)",
    description: "Pack de 24 latas Cristal Lager 350cc. Para compartir con todos.",
    price: 18990,
    image: "https://images.unsplash.com/photo-1623592862088-750f58d042f9?q=80&w=2070&auto=format&fit=crop",
    category: "Packs"
  },
  {
    id: 6,
    name: "Edición Aniversario",
    description: "Botella de colección celebrando nuestra historia.",
    price: 2990,
    image: "https://images.unsplash.com/photo-1571505676774-63305ee8a867?q=80&w=2070&auto=format&fit=crop",
    category: "Edición Limitada"
  }
];

export const NuestraCerveza: React.FC = () => {
  const { addToCart } = useCart();

  return (
    <div className="pt-20 min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-cristal-green text-white py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold uppercase italic tracking-tighter mb-4">
          Nuestra Cerveza
        </h1>
        <p className="text-xl max-w-2xl mx-auto opacity-90">
          Descubre la variedad perfecta para cada momento. Calidad y frescura garantizada.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-cristal-yellow text-cristal-darkGreen font-bold px-3 py-1 rounded-full text-xs uppercase">
                  {product.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4 h-12 text-sm leading-relaxed overflow-hidden">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between mt-4">
                  <span className="text-2xl font-bold text-cristal-green">
                    ${product.price.toLocaleString('es-CL')}
                  </span>
                  
                  <button 
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-2 bg-cristal-green text-white px-4 py-2 rounded-full font-bold hover:bg-cristal-darkGreen hover:text-cristal-yellow transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Agregar</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};