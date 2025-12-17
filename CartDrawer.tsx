import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { UserFormData } from '../types';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, toggleCart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState<UserFormData>({
    name: '',
    address: '',
    email: '',
    phone: '',
    paymentMethod: 'transferencia'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (cart.length === 0) return;

    const itemsList = cart.map(item => 
      `• ${item.name} x${item.quantity} - $${(item.price * item.quantity).toLocaleString('es-CL')}`
    ).join('\n');

    const message = `*¡Hola! Quiero realizar un pedido en Cerveza Cristal Web 🍺*\n\n` +
      `*Productos:*\n${itemsList}\n\n` +
      `*Total: $${cartTotal.toLocaleString('es-CL')}*\n\n` +
      `*Mis Datos:*\n` +
      `Nombre: ${formData.name}\n` +
      `Dirección: ${formData.address}\n` +
      `Teléfono: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Pago: ${formData.paymentMethod.toUpperCase()}`;

    const phoneNumber = "17302732033";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(url, '_blank');
    clearCart();
    toggleCart();
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onClick={toggleCart} />
      
      <div className="fixed inset-y-0 right-0 max-w-md w-full flex pl-10">
        <div className="w-screen max-w-md transform transition ease-in-out duration-500 sm:duration-700 bg-white shadow-xl flex flex-col h-full">
          
          {/* Header */}
          <div className="px-4 py-6 bg-cristal-green sm:px-6 flex items-center justify-between">
            <h2 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" /> Tu Carrito
            </h2>
            <button onClick={toggleCart} className="text-white hover:text-cristal-yellow transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Body */}
          <div className="relative flex-1 px-4 py-6 sm:px-6 overflow-y-auto">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                <ShoppingBag className="w-16 h-16 opacity-20" />
                <p>Tu carrito está vacío.</p>
                <button 
                  onClick={toggleCart}
                  className="text-cristal-green font-bold hover:underline"
                >
                  Volver a la tienda
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Items */}
                <ul className="space-y-4">
                  {cart.map((item) => (
                    <li key={item.id} className="flex py-2 border-b border-gray-100">
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center" />
                      </div>
                      <div className="ml-4 flex flex-1 flex-col">
                        <div>
                          <div className="flex justify-between text-base font-medium text-gray-900">
                            <h3>{item.name}</h3>
                            <p className="ml-4">${(item.price * item.quantity).toLocaleString('es-CL')}</p>
                          </div>
                          <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                        </div>
                        <div className="flex flex-1 items-end justify-between text-sm">
                          <div className="flex items-center border rounded-md">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 text-gray-600 hover:text-cristal-green"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-2 font-medium">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 text-gray-600 hover:text-cristal-green"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <button 
                            type="button" 
                            onClick={() => removeFromCart(item.id)}
                            className="font-medium text-red-600 hover:text-red-500 flex items-center gap-1"
                          >
                            <Trash2 className="w-4 h-4" /> Eliminar
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Checkout Form */}
                <div className="bg-gray-50 p-4 rounded-lg space-y-4 border border-gray-200">
                  <h3 className="font-bold text-gray-800 uppercase text-sm">Datos de Envío</h3>
                  <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3">
                    <input 
                      required name="name" placeholder="Nombre completo" 
                      value={formData.name} onChange={handleInputChange}
                      className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-cristal-green outline-none" 
                    />
                    <input 
                      required name="address" placeholder="Dirección de entrega" 
                      value={formData.address} onChange={handleInputChange}
                      className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-cristal-green outline-none" 
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input 
                        required type="tel" name="phone" placeholder="Teléfono" 
                        value={formData.phone} onChange={handleInputChange}
                        className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-cristal-green outline-none" 
                      />
                      <input 
                        required type="email" name="email" placeholder="Email" 
                        value={formData.email} onChange={handleInputChange}
                        className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-cristal-green outline-none" 
                      />
                    </div>
                    <select 
                      name="paymentMethod" 
                      value={formData.paymentMethod} onChange={handleInputChange}
                      className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-cristal-green outline-none bg-white"
                    >
                      <option value="transferencia">Transferencia Bancaria</option>
                      <option value="efectivo">Efectivo contra entrega</option>
                      <option value="tarjeta">Tarjeta de Crédito/Débito</option>
                    </select>
                  </form>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
              <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                <p>Subtotal</p>
                <p>${cartTotal.toLocaleString('es-CL')}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 mb-6">
                El envío se calculará al confirmar por WhatsApp.
              </p>
              <button
                type="submit"
                form="checkout-form"
                className="w-full flex items-center justify-center rounded-md border border-transparent bg-cristal-green px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-cristal-darkGreen transition-colors uppercase tracking-widest"
              >
                Comprar por WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};