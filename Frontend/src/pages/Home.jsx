import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Ingredients from '../components/Ingredients'
import Featured from '../components/Featured'

const Home = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <Ingredients/>
      <Featured/>
    </div>
  )
}

export default Home
