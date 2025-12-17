import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { NavigationLink } from '../types';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { toggleCart, cart } = useCart();
  const location = useLocation();

  const links: NavigationLink[] = [
    { name: 'Home', path: '/' },
    { name: 'Nuestra Cerveza', path: '/nuestra-cerveza' },
    { name: 'Campañas', path: '/campanias' },
    { name: 'Proceso', path: '/proceso' },
    { name: 'Historia', path: '/historia' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-cristal-green shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <NavLink to="/" className="flex items-center gap-2">
               {/* Simulating Cristal Logo with pure CSS/SVG if image fails, but using a high quality placeholder representing the logo area */}
               <div className="bg-cristal-green border-2 border-white rounded-full p-2 h-12 w-12 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold italic text-xs">CRISTAL</span>
               </div>
               <span className={`font-bold text-2xl tracking-tighter uppercase ${scrolled ? 'text-white' : 'text-white'}`}>
                 Cerveza Cristal
               </span>
            </NavLink>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `uppercase text-sm font-bold tracking-wider transition-colors duration-200 ${
                    isActive 
                      ? 'text-cristal-yellow border-b-2 border-cristal-yellow' 
                      : 'text-white hover:text-cristal-yellow'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            
            {/* Cart Button Desktop */}
            <button 
              onClick={toggleCart}
              className="relative text-white hover:text-cristal-yellow transition-colors p-2"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-cristal-red text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <button 
              onClick={toggleCart}
              className="relative text-white hover:text-cristal-yellow transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-cristal-red text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-cristal-yellow focus:outline-none"
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute w-full bg-cristal-green shadow-xl transition-all duration-300 ease-in-out origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 h-0 overflow-hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `block px-3 py-4 rounded-md text-base font-bold uppercase tracking-wider w-full text-center ${
                  isActive
                    ? 'text-cristal-yellow bg-cristal-darkGreen'
                    : 'text-white hover:text-cristal-yellow hover:bg-cristal-darkGreen'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};