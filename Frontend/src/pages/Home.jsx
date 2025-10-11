import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Ingredients from '../components/Ingredients'
import Featured from '../components/Featured'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <Ingredients/>
      <Featured/>
      <Footer/>
    </div>
  )
}

export default Home
