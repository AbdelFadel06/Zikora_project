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

  return (
    <section className='min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        {/* En-tête */}
        <div className='text-center mb-8 sm:mb-12 lg:mb-16'>
          <h1 className='text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-green-900 mb-4 sm:mb-6 leading-tight'>
            Parce Que Votre Peu{' '}
            <span className='block text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-700'>
              Mérite Du Naturel
            </span>
          </h1>
          <p className='text-sm sm:text-base lg:text-lg text-green-700 max-w-2xl mx-auto px-2'>
            Découvrez les ingrédients 100% biologiques soigneusement sélectionnés
            pour leurs bienfaits exceptionnels sur votre peau.
          </p>
        </div>

        {/* Grille des ingrédients - Mobile: colonne, Desktop: 3 colonnes */}
        <div className='flex flex-col lg:grid lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 items-center'>
          {/* Colonne gauche - Ingrédients */}
          <div className='space-y-6 sm:space-y-8 order-2 lg:order-1'>
            {ingredients.slice(0, 2).map((ingredient) => (
              <IngredientCard key={ingredient.id} ingredient={ingredient} />
            ))}
          </div>

          {/* Colonne centrale - Image */}
          <div className='flex justify-center order-1 lg:order-none mb-6 sm:mb-8 lg:mb-0'>
            <div className='relative group w-full max-w-xs sm:max-w-sm lg:max-w-md'>
              <div className='absolute -inset-2 sm:-inset-3 lg:-inset-4 bg-gradient-to-r from-green-200 to-emerald-200 rounded-2xl sm:rounded-3xl transform rotate-2 sm:rotate-3 group-hover:rotate-3 sm:group-hover:rotate-6 transition-transform duration-500 opacity-60'></div>
              <div className='absolute -inset-1 sm:-inset-2 bg-white/50 rounded-xl sm:rounded-2xl backdrop-blur-sm'></div>
              <img
                src={savon1}
                alt="Savon bio naturel"
                className='relative z-10 rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl w-full transform group-hover:scale-105 transition-transform duration-500'
              />

              {/* Badge naturel */}
              <div className='absolute -top-2 -right-2 sm:-top-3 sm:-right-3 lg:-top-4 lg:-right-4 bg-green-500 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-full shadow-lg z-20'>
                <span className='text-xs sm:text-sm font-semibold'>100% Bio</span>
              </div>
            </div>
          </div>

          {/* Colonne droite - Ingrédients */}
          <div className='space-y-6 sm:space-y-8 order-3'>
            {ingredients.slice(2).map((ingredient) => (
              <IngredientCard key={ingredient.id} ingredient={ingredient} />
            ))}
          </div>
        </div>

        {/* Section engagement */}
        <div className='mt-8 sm:mt-12 lg:mt-16'>
          <div className='bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-green-200 shadow-lg'>
            <h2 className='text-xl sm:text-2xl font-bold text-green-900 mb-4 sm:mb-6 text-center'>
              Notre Engagement Qualité
            </h2>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-green-800'>
              <QualityItem
                icon="🌱"
                title="100% Naturel"
                description="Ingrédients d'origine naturelle certifiés"
              />
              <QualityItem
                icon="♻️"
                title="Éco-responsable"
                description="Emballages recyclables et processus durables"
              />
              <QualityItem
                icon="✨"
                title="Haute Tolérance"
                description="Convient aux peaux sensibles"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Composant carte ingrédient réutilisable
const IngredientCard = ({ ingredient }) => (
  <div className='bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 hover:border-green-200 group'>
    <div className='flex items-start space-x-3 sm:space-x-4'>
      <div className='flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-2xl group-hover:scale-110 transition-transform duration-300'>
        {ingredient.icon}
      </div>
      <div className='flex-1 min-w-0'>
        <h3 className='text-lg sm:text-xl font-bold text-green-900 mb-1 sm:mb-2 group-hover:text-emerald-800 transition-colors leading-tight'>
          {ingredient.name}
        </h3>
        <p className='text-green-700 text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3'>
          {ingredient.description}
        </p>
        <div className='flex flex-wrap gap-1 sm:gap-2'>
          {ingredient.benefits.map((benefit, index) => (
            <span
              key={index}
              className='px-2 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-200 whitespace-nowrap'
            >
              {benefit}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
)

// Composant item qualité réutilisable
const QualityItem = ({ icon, title, description }) => (
  <div className='flex flex-col items-center text-center p-3 sm:p-4'>
    <div className='w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2 sm:mb-3 text-lg sm:text-xl'>
      {icon}
    </div>
    <h3 className='font-semibold text-sm sm:text-base mb-1 sm:mb-2 text-green-900'>{title}</h3>
    <p className='text-green-700 text-xs sm:text-sm leading-tight'>{description}</p>
  </div>
)

export default Ingredients
