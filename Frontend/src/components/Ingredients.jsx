import React from 'react'
import savon1 from '../assets/bg2.png'

const Ingredients = () => {
  const ingredients = [
    {
      id: 1,
      name: "Huile d'Olive Bio",
      icon: "🫒",
      description: "Riche en antioxydants et vitamine E, nourrit en profondeur et protège la peau du vieillissement.",
      benefits: ["Nourrissant intense", "Antioxydant", "Anti-âge"]
    },
    {
      id: 2,
      name: "Beurre de Karité",
      icon: "🌰",
      description: "Adoucit, assouplit et régénère la peau grâce à ses acides gras essentiels et vitamines A et E.",
      benefits: ["Hydratant", "Cicatrisant", "Apaisant"]
    },
    {
      id: 3,
      name: "Huile de Coco Vierge",
      icon: "🥥",
      description: "Antibactérienne naturelle, nettoie en douceur tout en préservant le film hydrolipidique de la peau.",
      benefits: ["Antibactérien", "Nettoyant doux", "Préservateur naturel"]
    },
    {
      id: 4,
      name: "Huile Essentielle de Lavande",
      icon: "💜",
      description: "Calmante et purifiante, apaise les irritations et favorise la régénération cutanée.",
      benefits: ["Apaisant", "Purifiant", "Régénérant"]
    }
  ]

  const leftIngredients = ingredients.slice(0, 2)
  const rightIngredients = ingredients.slice(2)

  return (
    <section className='min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 py-16 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        {/* En-tête */}
        <div className='text-center mb-16'>
          <h1 className='text-4xl lg:text-5xl font-bold text-green-900 mb-6 leading-tight'>
            Parce Que Votre Peau <br />
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-700'>
              Mérite Du Naturel
            </span>
          </h1>
          <p className='text-lg text-green-700 max-w-2xl mx-auto'>
            Découvrez les ingrédients 100% biologiques soigneusement sélectionnés
            pour leurs bienfaits exceptionnels sur votre peau.
          </p>
        </div>

        {/* Grille des ingrédients */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center'>
          {/* Colonne gauche - Ingrédients */}
          <div className='space-y-8'>
            {leftIngredients.map((ingredient) => (
              <div
                key={ingredient.id}
                className='bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 hover:border-green-200 group'
              >
                <div className='flex items-start space-x-4'>
                  <div className='flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300'>
                    {ingredient.icon}
                  </div>
                  <div className='flex-1'>
                    <h3 className='text-xl font-bold text-green-900 mb-2 group-hover:text-emerald-800 transition-colors'>
                      {ingredient.name}
                    </h3>
                    <p className='text-green-700 text-sm leading-relaxed mb-3'>
                      {ingredient.description}
                    </p>
                    <div className='flex flex-wrap gap-2'>
                      {ingredient.benefits.map((benefit, index) => (
                        <span
                          key={index}
                          className='px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-200'
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Colonne centrale - Image */}
          <div className='flex justify-center order-first lg:order-none'>
            <div className='relative group'>
              <div className='absolute -inset-4 bg-gradient-to-r from-green-200 to-emerald-200 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500 opacity-60'></div>
              <div className='absolute -inset-2 bg-white/50 rounded-2xl backdrop-blur-sm'></div>
              <img
                src={savon1}
                alt="Savon bio naturel"
                className='relative z-10 rounded-2xl shadow-2xl w-full max-w-md transform group-hover:scale-105 transition-transform duration-500'
              />

              {/* Badge naturel */}
              <div className='absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg z-20'>
                <span className='text-sm font-semibold'>100% Bio</span>
              </div>
            </div>
          </div>

          {/* Colonne droite - Ingrédients */}
          <div className='space-y-8'>
            {rightIngredients.map((ingredient) => (
              <div
                key={ingredient.id}
                className='bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 hover:border-green-200 group'
              >
                <div className='flex items-start space-x-4'>
                  <div className='flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300'>
                    {ingredient.icon}
                  </div>
                  <div className='flex-1'>
                    <h3 className='text-xl font-bold text-green-900 mb-2 group-hover:text-emerald-800 transition-colors'>
                      {ingredient.name}
                    </h3>
                    <p className='text-green-700 text-sm leading-relaxed mb-3'>
                      {ingredient.description}
                    </p>
                    <div className='flex flex-wrap gap-2'>
                      {ingredient.benefits.map((benefit, index) => (
                        <span
                          key={index}
                          className='px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-200'
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section engagement */}
        <div className='mt-16 text-center'>
          <div className='bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-green-200 shadow-lg'>
            <h2 className='text-2xl font-bold text-green-900 mb-4'>
              Notre Engagement Qualité
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 text-green-800'>
              <div className='flex flex-col items-center'>
                <div className='w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-3'>
                  🌱
                </div>
                <h3 className='font-semibold mb-2'>100% Naturel</h3>
                <p className='text-sm'>Ingrédients d'origine naturelle certifiés</p>
              </div>
              <div className='flex flex-col items-center'>
                <div className='w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-3'>
                  ♻️
                </div>
                <h3 className='font-semibold mb-2'>Éco-responsable</h3>
                <p className='text-sm'>Emballages recyclables et processus durables</p>
              </div>
              <div className='flex flex-col items-center'>
                <div className='w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-3'>
                  ✨
                </div>
                <h3 className='font-semibold mb-2'>Haute Tolérance</h3>
                <p className='text-sm'>Convient aux peaux sensibles</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Ingredients
