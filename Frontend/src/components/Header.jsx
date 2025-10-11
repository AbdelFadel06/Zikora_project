import React, { useState } from 'react'
import girl1 from '../assets/girl1.jpg'
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const navlink = [
        { title: 'Accueil', href: '#' },
        { title: 'Boutique', href: '/shop' },
        { title: 'À propos', href: '/about' },
        { title: 'Contact', href: '/contact' },
    ]

    return (
        <header className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
            <div className="max-w-7xl mx-auto px-4 py-6">
                {/* Navigation */}
                <nav className="flex items-center justify-between py-4">
                    {/* Logo */}
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-green-800 tracking-tight">
                            Zikora
                        </h1>
                        <p className="text-xs sm:text-sm text-green-600 mt-1">
                            Cosmétiques Naturels
                        </p>
                    </div>

                    {/* Liens de navigation - Desktop */}
                    <div className="hidden md:flex space-x-8">
                        {navlink.map(link => (
                            <a
                                href={link.href}
                                key={link.title}
                                className="text-green-800 font-medium hover:text-green-600 transition-colors duration-200 relative group"
                            >
                                {link.title}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
                            </a>
                        ))}
                    </div>

                    {/* Barre de recherche et icônes */}
                    <div className="flex items-center space-x-4 sm:space-x-6">
                        {/* Barre de recherche - Desktop */}
                        <div className="relative hidden md:block">
                            <Search
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-600"
                                size={20}
                            />
                            <input
                                type="search"
                                placeholder="Rechercher..."
                                className="pl-10 pr-4 py-2 rounded-full border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white text-green-900 placeholder-green-400 w-64"
                            />
                        </div>

                        {/* Icônes utilisateur et panier */}
                        <div className="flex items-center space-x-3 sm:space-x-4">
                            <button className="p-2 text-green-800 hover:text-green-600 transition-colors">
                                <User size={20} className="sm:w-6 sm:h-6" />
                            </button>
                            <button className="p-2 text-green-800 hover:text-green-600 transition-colors relative">
                                <ShoppingCart size={20} className="sm:w-6 sm:h-6" />
                                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center text-[10px] sm:text-xs">
                                    0
                                </span>
                            </button>
                        </div>

                        {/* Bouton menu burger - Mobile */}
                        <button
                            className="md:hidden p-2 text-green-800 hover:text-green-600 transition-colors"
                            onClick={() => setIsMenuOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </nav>

                {/* Menu latéral mobile */}
                <div
                    className={`fixed inset-0 z-50 transform ${
                        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    } transition-transform duration-300 ease-in-out`}
                >
                    {/* Overlay */}
                    <div
                        className="absolute inset-0 backdrop-blur-xs bg-opacity-50"
                        onClick={() => setIsMenuOpen(false)}
                    ></div>

                    {/* Menu */}
                    <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl">
                        {/* En-tête du menu */}
                        <div className="flex items-center justify-between p-6 border-b border-green-100">
                            <h2 className="text-xl font-bold text-green-900">Menu</h2>
                            <button
                                className="p-2 text-green-800 hover:text-green-600 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Liens de navigation */}
                        <div className="p-6">
                            <ul className="space-y-4">
                                {navlink.map(link => (
                                    <li key={link.title}>
                                        <a
                                            href={link.href}
                                            className="block py-3 text-green-900 font-medium hover:text-green-600 transition-colors duration-200 border-b border-green-50"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            {link.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Barre de recherche mobile */}
                        <div className="p-6 border-t border-green-100">
                            <div className="relative">
                                <Search
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-600"
                                    size={20}
                                />
                                <input
                                    type="search"
                                    placeholder="Rechercher..."
                                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-green-50 text-green-900 placeholder-green-400"
                                    onClick={() => setIsMenuOpen(false)}
                                />
                            </div>
                        </div>

                        {/* Informations supplémentaires */}
                        <div className="p-6 border-t border-green-100">
                            <div className="space-y-3">
                                <button className="w-full flex items-center justify-center space-x-2 py-3 text-green-900 font-medium hover:text-green-600 transition-colors">
                                    <User size={20} />
                                    <span>Mon compte</span>
                                </button>
                                <div className="flex items-center space-x-2 py-3 text-green-700">
                                    <ShoppingCart size={20} />
                                    <span>Panier (0)</span>
                                </div>
                            </div>
                        </div>

                        {/* Contact rapide */}
                        <div className="p-6 border-t border-green-100 mt-auto">
                            <p className="text-sm text-green-600 mb-2">Besoin d'aide ?</p>
                            <a
                                href="tel:+33123456789"
                                className="text-green-900 font-medium hover:text-green-600 transition-colors"
                            >
                                +33 1 23 45 67 89
                            </a>
                        </div>
                    </div>
                </div>

                {/* Ligne de séparation */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-green-300 to-transparent my-4"></div>

                {/* Hero Section */}
                <div className="flex flex-col lg:flex-row items-center py-8 lg:py-20">
                    {/* Texte */}
                    <div className="lg:w-2/5 mb-8 lg:mb-0 lg:pr-8 xl:pr-12">
                        <div className="text-green-900 space-y-4 lg:space-y-6">
                            <div className="space-y-2">
                                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight tracking-wide">
                                    Votre peau
                                </h1>
                                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                                    D'abord...
                                </h1>
                            </div>

                            <p className="text-lg sm:text-xl lg:text-2xl text-green-700 leading-relaxed font-light max-w-md">
                                Parce que votre peau mérite de rayonner de sa plus belle lumière
                            </p>

                            <div className="pt-4 lg:pt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
                                <button className="bg-green-700 hover:bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg text-sm sm:text-base">
                                    Découvrir
                                </button>
                                <button className="border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-all duration-200 text-sm sm:text-base">
                                    Notre histoire
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="lg:w-3/5 relative">
                        <div className="relative">
                            <img
                                src={girl1}
                                className="rounded-2xl lg:rounded-3xl shadow-2xl w-full h-auto"
                                alt="Femme rayonnante avec une peau naturelle et saine"
                            />
                            {/* Overlay décoratif */}
                            <div className="absolute inset-0 rounded-2xl lg:rounded-3xl bg-gradient-to-r from-transparent to-green-50 opacity-20"></div>
                        </div>

                        {/* Badge décoratif */}
                        <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 max-w-xs">
                            <p className="text-green-800 font-semibold text-sm sm:text-lg">
                                🌟 98% de nos clientes recommandent Zikora
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
