import { Shield, Phone, Mail, MapPin, Award, Clock, Users } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Shield className="w-8 h-8 text-blue-500" />
              <span className="text-2xl font-bold text-white font-['Poppins']">
                Toiture<span className="text-blue-500">Pro</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Spécialiste en couverture et zinguerie depuis 1995. 
              Intervention rapide, devis gratuit et garantie décennale pour tous vos projets.
            </p>
            
            {/* Certifications */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center bg-slate-800 px-3 py-2 rounded-lg">
                <Award className="w-4 h-4 text-yellow-500 mr-2" />
                <span className="text-white text-sm">Qualibat RGE</span>
              </div>
              <div className="flex items-center bg-slate-800 px-3 py-2 rounded-lg">
                <Shield className="w-4 h-4 text-blue-500 mr-2" />
                <span className="text-white text-sm">Garantie décennale</span>
              </div>
              <div className="flex items-center bg-slate-800 px-3 py-2 rounded-lg">
                <Users className="w-4 h-4 text-blue-500 mr-2" />
                <span className="text-white text-sm">29 ans d'expérience</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-['Poppins'] font-bold text-lg mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Couverture traditionnelle
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Zinguerie
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Étanchéité
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Dépannage urgent
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-blue-500 transition-colors">
                  Panneaux solaires
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-['Poppins'] font-bold text-lg mb-6">
              Contact
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-white font-medium">01 23 45 67 89</p>
                  <p className="text-gray-400 text-sm">24h/24 - 7j/7</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-white">contact@toiturepro.fr</p>
                  <p className="text-gray-400 text-sm">Réponse sous 2h</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-white">Lyon et agglomération</p>
                  <p className="text-gray-400 text-sm">Déplacement gratuit</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 mt-12">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 ToiturePro. Tous droits réservés. | SIRET: 123 456 789 00010
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                Mentions légales
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}