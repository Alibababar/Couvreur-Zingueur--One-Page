import { Phone, Award, Users, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen bg-slate-800 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
      
      {/* Geometric Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-4 h-4 bg-blue-500 rotate-45"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-yellow-500 rotate-12"></div>
        <div className="absolute bottom-40 left-20 w-5 h-5 bg-blue-600 rotate-45"></div>
        <div className="absolute bottom-20 right-10 w-3 h-3 bg-yellow-500 rotate-12"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-5rem)]">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-['Poppins'] font-extrabold leading-tight">
              <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                Toiture Expert
              </span>
              <br />
              <span className="text-white">
                Depuis 1995
              </span>
            </h1>
            
            <p className="mt-6 text-xl text-gray-300 max-w-2xl">
              Spécialiste en couverture, zinguerie et rénovation. 
              Intervention rapide, devis gratuit et garantie décennale.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href="tel:0123456789"
                className="bg-blue-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-600 transition-all transform hover:scale-105 shadow-2xl shadow-blue-500/25"
              >
                <Phone className="inline-block w-5 h-5 mr-2" />
                Appeler Maintenant
              </a>
              <a 
                href="#contact"
                className="border-2 border-blue-500 text-blue-500 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-500 hover:text-white transition-all"
              >
                Devis Gratuit
              </a>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="w-6 h-6 text-yellow-500 mr-2" />
                  <span className="text-2xl font-bold text-white">29</span>
                </div>
                <p className="text-gray-400 text-sm">Ans d'expérience</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="w-6 h-6 text-blue-500 mr-2" />
                  <span className="text-2xl font-bold text-white">2500+</span>
                </div>
                <p className="text-gray-400 text-sm">Clients satisfaits</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="w-6 h-6 text-yellow-500 mr-2" />
                  <span className="text-2xl font-bold text-white">24h</span>
                </div>
                <p className="text-gray-400 text-sm">Intervention urgence</p>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative">
            <div className="relative z-10 transform lg:translate-x-6 lg:-translate-y-6">
              <img 
                src="https://images.pexels.com/photos/8293650/pexels-photo-8293650.jpeg" 
                alt="Couvreur professionnel au travail"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl blur-2xl opacity-20 transform translate-x-4 translate-y-4"></div>
          </div>
        </div>
      </div>
    </section>
  );
}