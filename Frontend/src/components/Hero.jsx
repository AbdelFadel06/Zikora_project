import React from 'react'
import girl2 from '../assets/girl2.jpg'
import {Link} from 'react-router-dom'
const Hero = () => {
    return (
        <section className="min-h-screen h-full  flex">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className='w-4/9'>
                    <img src={girl2} alt="" className='' />
                </div>
                <div className='w-1/2 '>
                    <h1 className='text-4xl font-medium mb-6 text-green-900'>Perfect Beauty</h1>
                    <p className='text-green-950'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis
                        aliquam optio commodi sapiente enim officiis doloremque recusandae ratione?
                        Debitis a modi sit reprehenderit, hic molestias rerum saepe obcaecati
                        excepturi aut.
                    </p>
                    <p className='text-green-950 mt-2 mb-10'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae
                        nesciunt, quasi necessitatibus dolorem nemo explicabo?
                    </p>

                    <Link to='/shop' className='bg-green-700 hover:bg-green-800 px-4 py-3 mt-6  rounded text-white '> Shop Now</Link>
                </div>
            </div>
        </section>
    )
}

export default Hero
