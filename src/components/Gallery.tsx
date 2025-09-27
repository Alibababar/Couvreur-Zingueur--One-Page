import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(0);
  
  const projects = [
    {
      image: "https://images.pexels.com/photos/323776/pexels-photo-323776.jpeg",
      title: "Rénovation Maison Bourgeoise",
      description: "Remplacement complet de la toiture en ardoises naturelles avec zinguerie sur mesure",
      category: "Rénovation"
    },
    {
      image: "https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg",
      title: "Villa Moderne",
      description: "Installation de panneaux solaires intégrés avec système d'évacuation optimisé",
      category: "Installation"
    },
    {
      image: "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg",
      title: "Immeuble Commercial",
      description: "Étanchéité terrasse accessible et mise aux normes complète",
      category: "Commercial"
    },
    {
      image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",
      title: "Maison Individuelle",
      description: "Couverture traditionnelle en tuiles mécaniques avec isolation renforcée",
      category: "Résidentiel"
    },
    {
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg",
      title: "Bâtiment Industriel",
      description: "Installation de système d'évacuation complexe sur toiture métallique",
      category: "Industriel"
    },
    {
      image: "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg",
      title: "Patrimoine Historique",
      description: "Restauration respectueuse avec matériaux d'époque certifiés",
      category: "Patrimoine"
    }
  ];

  return (
    <section id="galerie" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-['Poppins'] font-extrabold">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Nos Réalisations
            </span>
          </h2>
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez nos projets les plus récents
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-slate-700 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block px-3 py-1 bg-blue-500 text-white text-sm rounded-full mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-white font-['Poppins'] font-bold text-lg mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-200 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Modal would go here for larger view */}
      </div>
    </section>
  );
}