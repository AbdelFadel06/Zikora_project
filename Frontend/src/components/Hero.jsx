import React from 'react'
import girl2 from '../assets/girl2.jpg'
import { Link } from 'react-router-dom'

const Hero = () => {
    return (
        <section className="min-h-screen h-full flex items-center bg-gradient-to-br from-green-50 to-emerald-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
                    {/* Image - Maintenant en premier sur mobile */}
                    <div className='w-full lg:w-2/5 order-2 lg:order-1'>
                        <div className="relative">
                            <img
                                src={girl2}
                                alt="Femme avec une peau naturelle et saine"
                                className='w-full h-auto rounded-2xl lg:rounded-3xl shadow-2xl object-cover max-w-md mx-auto lg:max-w-none'
                            />
                            {/* Effet décoratif */}
                            <div className="absolute inset-0 rounded-2xl lg:rounded-3xl bg-gradient-to-t from-black/10 to-transparent opacity-60"></div>

                            {/* Badge sur l'image pour mobile */}
                            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-3 lg:hidden">
                                <p className="text-green-800 font-semibold text-sm">🌟 Produits 100% Naturels</p>
                            </div>
                        </div>
                    </div>

                    {/* Contenu texte */}
                    <div className='w-full lg:w-1/2 order-1 lg:order-2 text-center lg:text-left'>
                        <div className="space-y-4 lg:space-y-6 max-w-2xl mx-auto lg:mx-0">
                            {/* Titre */}
                            <h1 className='text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-green-900 leading-tight'>
                                Perfect{' '}
                                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                                    Beauty
                                </span>
                            </h1>

                            {/* Sous-titre */}
                            <p className='text-lg sm:text-xl lg:text-2xl text-green-800 font-light'>
                                Découvrez la beauté naturelle qui vous correspond
                            </p>

                            {/* Description */}
                            <div className="space-y-3 lg:space-y-4">
                                <p className='text-green-950 text-base lg:text-lg leading-relaxed'>
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis
                                    aliquam optio commodi sapiente enim officiis doloremque recusandae ratione?
                                    Debitis a modi sit reprehenderit, hic molestias rerum saepe obcaecati
                                    excepturi aut.
                                </p>
                                <p className='text-green-950 text-base lg:text-lg leading-relaxed'>
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae
                                    nesciunt, quasi necessitatibus dolorem nemo explicabo?
                                </p>
                            </div>

                            {/* Points clés - Visible seulement sur desktop */}
                            <div className="hidden lg:grid grid-cols-2 gap-4 pt-4">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                                    <span className="text-green-800 text-sm">100% Naturel</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                                    <span className="text-green-800 text-sm">Bio & Éthique</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                                    <span className="text-green-800 text-sm">Testé Dermatologiquement</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                                    <span className="text-green-800 text-sm">Made in France</span>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="pt-6 lg:pt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link
                                    to='/shop'
                                    className='bg-green-700 hover:bg-green-800 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-white font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg text-center'
                                >
                                    Découvrir la Boutique
                                </Link>
                                <Link
                                    to='/about'
                                    className='border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold transition-all duration-200 text-center'
                                >
                                    Notre Histoire
                                </Link>
                            </div>

                            {/* Statistiques - Mobile seulement */}
                            <div className="lg:hidden grid grid-cols-3 gap-4 pt-6 border-t border-green-200">
                                <div className="text-center">
                                    <div className="text-green-800 font-bold text-lg">98%</div>
                                    <div className="text-green-600 text-xs">Satisfaction</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-green-800 font-bold text-lg">100%</div>
                                    <div className="text-green-600 text-xs">Naturel</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-green-800 font-bold text-lg">5★</div>
                                    <div className="text-green-600 text-xs">Avis Clients</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section statistiques - Desktop seulement */}
                <div className="hidden lg:flex justify-center pt-12">
                    <div className="flex space-x-12 text-center">
                        <div>
                            <div className="text-green-800 font-bold text-2xl">98%</div>
                            <div className="text-green-600 text-sm">Taux de Satisfaction</div>
                        </div>
                        <div>
                            <div className="text-green-800 font-bold text-2xl">10K+</div>
                            <div className="text-green-600 text-sm">Clientes Heureuses</div>
                        </div>
                        <div>
                            <div className="text-green-800 font-bold text-2xl">100%</div>
                            <div className="text-green-600 text-sm">Ingrédients Naturels</div>
                        </div>
                        <div>
                            <div className="text-green-800 font-bold text-2xl">5★</div>
                            <div className="text-green-600 text-sm">Avis Moyen</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
