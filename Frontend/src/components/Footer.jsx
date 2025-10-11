import React from 'react'
import { Heart, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-green-800 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Section principale */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 mb-8">
                    {/* Brand & Description */}
                    <div className="lg:col-span-2 text-center lg:text-left">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-4">Zikora</h2>
                        <p className="text-green-100 mb-6 leading-relaxed max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base">
                            Découvrez l'essence de la beauté naturelle avec Zikora.
                            Nos produits cosmétiques bio sont soigneusement formulés
                            pour révéler la beauté naturelle de votre peau.
                        </p>
                        <div className="flex justify-center lg:justify-start space-x-4">
                            <a href="#" className="p-2 sm:p-3 bg-green-700 rounded-full hover:bg-green-600 transition-colors transform hover:scale-105">
                                <Facebook size={20} className="sm:w-5 sm:h-5" />
                            </a>
                            <a href="#" className="p-2 sm:p-3 bg-green-700 rounded-full hover:bg-green-600 transition-colors transform hover:scale-105">
                                <Instagram size={20} className="sm:w-5 sm:h-5" />
                            </a>
                            <a href="#" className="p-2 sm:p-3 bg-green-700 rounded-full hover:bg-green-600 transition-colors transform hover:scale-105">
                                <Twitter size={20} className="sm:w-5 sm:h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Liens rapides */}
                    <div className="text-center lg:text-left">
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 lg:mb-6">Navigation</h3>
                        <ul className="space-y-2 sm:space-y-3">
                            {[
                                { name: 'Accueil', href: '#' },
                                { name: 'Boutique', href: '/shop' },
                                { name: 'À propos', href: '/about' },
                                { name: 'Contact', href: '/contact' },
                                { name: 'Blog', href: '#' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <a
                                        href={item.href}
                                        className="text-green-100 hover:text-white transition-colors duration-200 inline-block text-sm sm:text-base"
                                    >
                                        {item.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="text-center lg:text-left">
                        <h3 className="text-lg sm:text-xl font-semibold mb-4 lg:mb-6">Contact</h3>
                        <div className="space-y-3 sm:space-y-4">
                            <div className="flex items-center justify-center lg:justify-start space-x-3">
                                <Phone size={18} className="text-green-200 flex-shrink-0" />
                                <span className="text-green-100 text-sm sm:text-base">+229 01 23 45 67 89</span>
                            </div>
                            <div className="flex items-center justify-center lg:justify-start space-x-3">
                                <Mail size={18} className="text-green-200 flex-shrink-0" />
                                <span className="text-green-100 text-sm sm:text-base">contact@zikora.com</span>
                            </div>
                            <div className="flex items-start justify-center lg:justify-start space-x-3">
                                <MapPin size={18} className="text-green-200 mt-1 flex-shrink-0" />
                                <span className="text-green-100 text-sm sm:text-base text-center lg:text-left">
                                    Quartier Nima<br /> Parakou, Benin
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="border-t border-green-700 pt-8 mb-8">
                    <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
                        <div className="text-center lg:text-left">
                            <h3 className="text-lg sm:text-xl font-semibold mb-2">Restez informé</h3>
                            <p className="text-green-100 text-sm sm:text-base max-w-md">
                                Recevez nos offres exclusives et conseils beauté
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
                            <input
                                type="email"
                                placeholder="Votre email"
                                className="px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 w-full sm:w-64 text-sm sm:text-base"
                            />
                            <button className="bg-green-600 hover:bg-green-500 px-6 py-3 rounded-lg font-medium transition-colors whitespace-nowrap text-sm sm:text-base transform hover:scale-105">
                                S'abonner
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-green-700 pt-8">
                    <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
                        <div className="flex items-center space-x-2 text-sm sm:text-base">
                            <span className="text-green-100">© 2024 Zikora. Fait avec</span>
                            <Heart size={16} className="text-red-400 fill-current" />
                            <span className="text-green-100">pour votre beauté</span>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm text-green-100">
                            {['Mentions légales', 'Politique de confidentialité', 'CGV'].map((item) => (
                                <a
                                    key={item}
                                    href="#"
                                    className="hover:text-white transition-colors duration-200 text-xs sm:text-sm"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
