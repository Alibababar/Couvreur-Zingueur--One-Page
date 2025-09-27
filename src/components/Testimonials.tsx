import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Marie Dubois",
      location: "Lyon",
      avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      rating: 5,
      comment: "Travail impeccable ! L'équipe est très professionnelle et respectueuse des délais. Ma toiture n'a jamais été aussi belle.",
      date: "Il y a 2 semaines",
      project: "Rénovation toiture"
    },
    {
      name: "Jean-Pierre Martin",
      location: "Villeurbanne",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg",
      rating: 5,
      comment: "Intervention d'urgence un dimanche soir pour une fuite. Efficacité remarquable, je recommande vivement !",
      date: "Il y a 1 mois",
      project: "Dépannage urgent"
    },
    {
      name: "Sophie Rousseau",
      location: "Caluire",
      avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg",
      rating: 5,
      comment: "Devis détaillé, prix honnête et finitions parfaites. L'installation des panneaux solaires s'est déroulée sans problème.",
      date: "Il y a 3 semaines",
      project: "Panneaux solaires"
    },
    {
      name: "Michel Blanc",
      location: "Bron",
      avatar: "https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg",
      rating: 5,
      comment: "Enfin des artisans fiables ! Travail soigné, chantier propre et conseils précieux pour l'entretien.",
      date: "Il y a 1 semaine",
      project: "Zinguerie"
    }
  ];

  return (
    <section id="avis" className="py-20 bg-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-['Poppins'] font-extrabold">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Avis Clients
            </span>
          </h2>
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
            La satisfaction de nos clients est notre priorité
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-600 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start space-x-4 mb-6">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-blue-500"
                  loading="lazy"
                />
                <div className="flex-1">
                  <h3 className="text-white font-['Poppins'] font-bold text-lg">
                    {testimonial.name}
                  </h3>
                  <p className="text-blue-500 text-sm">{testimonial.location}</p>
                  <div className="flex items-center mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <Quote className="w-8 h-8 text-blue-500/30" />
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-4">
                "{testimonial.comment}"
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-600">
                <span className="text-blue-500 text-sm font-medium">
                  {testimonial.project}
                </span>
                <span className="text-gray-400 text-sm">
                  {testimonial.date}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-slate-800/80 backdrop-blur-sm border border-slate-600 rounded-full px-8 py-4">
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-white font-bold text-lg">4.9/5</span>
              <span className="text-gray-400">sur Google Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}