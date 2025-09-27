import { Menu, X, Shield } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-800/80 backdrop-blur-md border-b border-blue-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Shield className="w-8 h-8 text-blue-500" />
            <span className="text-xl font-bold text-white font-['Poppins']">
              Toiture<span className="text-blue-500">Pro</span>
            </span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#accueil" className="text-gray-300 hover:text-blue-500 transition-colors font-medium">
              Accueil
            </a>
            <a href="#services" className="text-gray-300 hover:text-blue-500 transition-colors font-medium">
              Services
            </a>
            <a href="#galerie" className="text-gray-300 hover:text-blue-500 transition-colors font-medium">
              Galerie
            </a>
            <a href="#avis" className="text-gray-300 hover:text-blue-500 transition-colors font-medium">
              Avis
            </a>
            <a href="#contact" className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition-colors font-medium">
              Contact
            </a>
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden bg-slate-700/95 backdrop-blur-sm border-t border-blue-500/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#accueil" className="block px-3 py-2 text-gray-300 hover:text-blue-500">
                Accueil
              </a>
              <a href="#services" className="block px-3 py-2 text-gray-300 hover:text-blue-500">
                Services
              </a>
              <a href="#galerie" className="block px-3 py-2 text-gray-300 hover:text-blue-500">
                Galerie
              </a>
              <a href="#avis" className="block px-3 py-2 text-gray-300 hover:text-blue-500">
                Avis
              </a>
              <a href="#contact" className="block px-3 py-2 bg-blue-500 text-white rounded-lg mx-3 mt-2 text-center">
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}