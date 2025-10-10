import React from 'react'
import girl1 from '../assets/girl1.jpg'

const Header = () => {
    const navlink = [
        { title: 'Home', href: '#' },
        { title: 'Shop', href: '/shop' },
        { title: 'About', href: '/about' },
        { title: 'Contact Us', href: '/contact' },
    ]
    return (
        <header className="min-h-screen bg-green-50">
            <div className="max-w-7xl mx-auto py-5">
                <nav className="flex justify-between items-center">
                    <h1 className="text-3xl text-green-700 font-bold">Zikora</h1>
                    <div className=" space-x-10 text-green-900">
                        {navlink.map(link => (
                            <a href={link.href} key={link.title}>
                                {' '}
                                {link.title}{' '}
                            </a>
                        ))}
                    </div>
                    <input
                        type="search"
                        name=""
                        placeholder="Search..."
                        className="bg-white px-4 py-2 rounded text-gray-800 decoration-gray-800"
                        id=""
                    />
                </nav>

                <div className="w-full h-1 bg-green-900 mt-5"></div>

                <div className="flex py-8">
                    <div className="w-2/5 mt-64 text-green-900">
                        <h1 className="text-7xl">Votre peau</h1>
                        <h1 className="absolute text-7xl ml-64">D'abord ...</h1>
                    </div>
                    <div className="w-3/5  ">
                        <img src={girl1} className="rounded w-full h-auto" alt="" />
                    </div>
                </div>
                <p className='text-xl text-green-900 text-center underline'>Parce que votre peau merite de rayonner</p>
            </div>
        </header>
    )
}

export default Header
