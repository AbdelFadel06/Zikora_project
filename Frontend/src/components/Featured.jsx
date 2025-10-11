import React, { useState, useRef } from 'react'
import savon1 from '../assets/savon1.jpg'
import savon2 from '../assets/savon2.jpg'
import savon3 from '../assets/savon3.jpg'

const Featured = () => {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const handleMove = (event) => {
    if (!containerRef.current) return

    const container = containerRef.current
    const containerRect = container.getBoundingClientRect()
    let x

    if (event.type.includes('touch')) {
      x = event.touches[0].clientX - containerRect.left
    } else {
      x = event.clientX - containerRect.left
    }

    const percentage = (x / containerRect.width) * 100
    const clampedPercentage = Math.max(0, Math.min(100, percentage))

    setSliderPosition(clampedPercentage)
  }

  const handleMouseDown = () => {
    setIsDragging(true)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleClick = (event) => {
    if (!isDragging) {
      handleMove(event)
    }
  }

  return (
    <section className='min-h-screen bg-gradient-to-br from-green-50 to-white'>
              <div className='max-w-4xl w-full mx-auto h-1 bg-green-950  flex'></div>

      <div className='max-w-7xl mx-auto flex flex-col items-center py-16 px-4'>
        {/* En-tête */}
        <div className='flex flex-col items-center justify-center text-center max-w-2xl mb-16'>
          <h1 className='text-4xl font-bold text-green-900 mb-4'>Nos Produits Populaires</h1>
          <p className='text-lg text-green-700'>
            Profitez d'une gamme de produits bio adaptés et mettant en valeur votre peau
          </p>
        </div>

        {/* Section Before/After */}
        <div className='w-full max-w-4xl mb-20'>
          <div className='text-center mb-8'>
            <h2 className='text-2xl font-semibold text-green-800 mb-2'>Découvrez la Transformation</h2>
            <p className='text-green-600'>Glissez pour voir l'effet avant/après sur votre peau</p>
          </div>

          <div
            ref={containerRef}
            className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl cursor-col-resize"
            onMouseMove={isDragging ? handleMove : undefined}
            onMouseLeave={handleMouseUp}
            onMouseUp={handleMouseUp}
            onTouchMove={isDragging ? handleMove : undefined}
            onTouchEnd={handleMouseUp}
            onClick={handleClick}
          >
            {/* Image Avant */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src={savon1}
                alt="Avant utilisation"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Image Après */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={savon2}
                alt="Après utilisation"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Curseur */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
              style={{ left: `${sliderPosition}%` }}
            >
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center cursor-grab"
                onMouseDown={handleMouseDown}
                onTouchStart={handleMouseDown}
              >
                <div className="flex space-x-1">
                  <div className="w-1 h-3 bg-green-600 rounded-full"></div>
                  <div className="w-1 h-3 bg-green-600 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Labels */}
            <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
              Avant
            </div>
            <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
              Après
            </div>
          </div>
        </div>


        {/* Produits */}
        <div className='w-full'>
          <h2 className='text-3xl font-bold text-center text-green-900 mb-12'>Notre Collection</h2>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {/* Produit 1 */}
            <div className='bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300'>
              <div className='relative h-64 overflow-hidden'>
                <img
                  src={savon1}
                  className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
                  alt="Savon naturel"
                />
              </div>
              <div className='p-6'>
                <div className='flex justify-between items-start mb-4'>
                  <div>
                    <h3 className='text-xl font-semibold text-green-900'>Savon Purifiant</h3>
                    <p className='text-green-600 mt-1'>Nettoie en douceur</p>
                  </div>
                  <span className='text-2xl font-bold text-green-800'>12,99€</span>
                </div>
                <button className='w-full bg-green-700 hover:bg-green-800 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200'>
                  Ajouter au panier
                </button>
              </div>
            </div>

            {/* Produit 2 */}
            <div className='bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300'>
              <div className='relative h-64 overflow-hidden'>
                <img
                  src={savon2}
                  className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
                  alt="Savon hydratant"
                />
              </div>
              <div className='p-6'>
                <div className='flex justify-between items-start mb-4'>
                  <div>
                    <h3 className='text-xl font-semibold text-green-900'>Savon Hydratant</h3>
                    <p className='text-green-600 mt-1'>Nourrit la peau</p>
                  </div>
                  <span className='text-2xl font-bold text-green-800'>14,99€</span>
                </div>
                <button className='w-full bg-green-700 hover:bg-green-800 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200'>
                  Ajouter au panier
                </button>
              </div>
            </div>

            {/* Produit 3 */}
            <div className='bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300'>
              <div className='relative h-64 overflow-hidden'>
                <img
                  src={savon3}
                  className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
                  alt="Savon régénérant"
                />
              </div>
              <div className='p-6'>
                <div className='flex justify-between items-start mb-4'>
                  <div>
                    <h3 className='text-xl font-semibold text-green-900'>Savon Régénérant</h3>
                    <p className='text-green-600 mt-1'>Régénère la peau</p>
                  </div>
                  <span className='text-2xl font-bold text-green-800'>16,99€</span>
                </div>
                <button className='w-full bg-green-700 hover:bg-green-800 text-white py-3 px-6 rounded-lg font-medium transition-colors duration-200'>
                  Ajouter au panier
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bouton Voir Plus */}
        <div className='mt-16 text-center'>
          <button className='bg-transparent border-2 border-green-800 text-green-800 hover:bg-green-800 hover:text-white px-8 py-4 rounded-full font-semibold transition-all duration-200'>
            Voir toute la collection
          </button>
        </div>
      </div>
    </section>
  )
}

export default Featured
