import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-['Poppins'] font-extrabold">
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Contactez-nous
            </span>
          </h2>
          <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
            Devis gratuit sous 24h - Intervention rapide
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600 rounded-2xl p-6 hover:border-blue-500/50 transition-all">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-['Poppins'] font-bold">Téléphone</h3>
                  <p className="text-gray-400">01 23 45 67 89</p>
                  <p className="text-blue-500 text-sm">24h/24 - 7j/7</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600 rounded-2xl p-6 hover:border-blue-500/50 transition-all">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-slate-400 to-slate-600 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-['Poppins'] font-bold">Email</h3>
                  <p className="text-gray-400">contact@toiturepro.fr</p>
                  <p className="text-slate-400 text-sm">Réponse sous 2h</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600 rounded-2xl p-6 hover:border-blue-500/50 transition-all">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-['Poppins'] font-bold">Zone d'intervention</h3>
                  <p className="text-gray-400">Lyon et agglomération</p>
                  <p className="text-yellow-500 text-sm">Déplacement gratuit</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600 rounded-2xl p-6 hover:border-blue-500/50 transition-all">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-slate-500 to-slate-700 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-['Poppins'] font-bold">Horaires</h3>
                  <p className="text-gray-400">Lun-Ven: 8h-18h</p>
                  <p className="text-slate-400 text-sm">Urgences: 24h/24</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-slate-700/50 backdrop-blur-sm border border-slate-600 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-600 border border-slate-500 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-slate-600 border border-slate-500 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className="block text-white font-medium mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-slate-600 border border-slate-500 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 transition-colors"
                    placeholder="06 12 34 56 78"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-white font-medium mb-2">
                    Service demandé
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-slate-600 border border-slate-500 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">Sélectionnez un service</option>
                    <option value="couverture">Couverture</option>
                    <option value="zinguerie">Zinguerie</option>
                    <option value="etancheite">Étanchéité</option>
                    <option value="urgence">Dépannage urgent</option>
                    <option value="solaire">Panneaux solaires</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Décrivez votre projet *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-slate-600 border border-slate-500 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 transition-colors resize-none"
                  placeholder="Décrivez votre projet, vos besoins, l'urgence de l'intervention..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold py-4 px-8 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-[1.02] shadow-2xl shadow-blue-500/25"
              >
                <Send className="inline-block w-5 h-5 mr-2" />
                Envoyer ma demande
              </button>
              
              <p className="text-gray-400 text-sm mt-4 text-center">
                * Champs obligatoires - Réponse garantie sous 24h
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}