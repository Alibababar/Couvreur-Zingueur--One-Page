import { Home, Wrench, Shield, Zap, Droplets, Sun } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Home,
      title: "Couverture Traditionnelle",
      description: "Installation et rénovation de toitures en tuiles, ardoises et zinc",
      gradient: "from-blue-400 to-blue-600"
    },
    {
      icon: Droplets,
      title: "Zinguerie",
      description: "Gouttières, chéneaux, évacuation des eaux pluviales",
      gradient: "from-slate-400 to-slate-600"
    },
    {
      icon: Shield,
      title: "Étanchéité",
      description: "Membrane d'étanchéité, terrasse accessible, isolation",
      gradient: "from-blue-500 to-blue-700"
    },
    {
      icon: Zap,
      title: "Dépannage Urgent",
      description: "Intervention rapide 24h/24 pour fuites et tempêtes",
      gradient: "from-yellow-400 to-yellow-600"
    },
    {
      icon: Sun,
      title: "Panneaux Solaires",
      description: "Installation et intégration de solutions photovoltaïques",
      gradient: "from-yellow-500 to-yellow-600"
    },
    {
      icon: Wrench,
      title: "Maintenance",
      description: "Entretien préventif et nettoyage de toitures",
      gradient: "from-slate-500 to-slate-700"
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-['Poppins'] font-extrabold">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Nos Services
            </span>
          </h2>
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
            Une expertise complète pour tous vos projets de toiture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-slate-800/50 backdrop-blur-sm border border-slate-600 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} p-4 mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-full h-full text-white" />
              </div>
              
              <h3 className="text-xl font-['Poppins'] font-bold text-white mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mt-6 pt-6 border-t border-slate-600">
                <a 
                  href="#contact" 
                  className="text-blue-500 hover:text-blue-400 font-medium transition-colors"
                >
                  En savoir plus →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}