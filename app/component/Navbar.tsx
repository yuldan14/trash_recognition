import React from 'react'
import { FaRecycle } from 'react-icons/fa'

const Navbar = () => {
  return (
    <div className="fixed top-0 w-full z-50 bg-gradient-to-r from-green-300/70 via-green-400/70 to-green-600/70 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-center">
        {/* Logo & Title */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="p-2 rounded-full bg-white/30 shadow-md transition-transform duration-300 group-hover:rotate-12">
            <FaRecycle className="text-green-900 text-2xl" />
          </div>
          <h1 className="text-xl md:text-2xl font-bold tracking-wide text-green-900 uppercase transition-colors duration-300 group-hover:text-green-800">
            Trash Recognition
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#home" className="text-green-900 hover:text-green-800 font-medium transition-colors duration-300">
            Home
          </a>
          <a href="#about" className="text-green-900 hover:text-green-800 font-medium transition-colors duration-300">
            About
          </a>
          <a href="#features" className="text-green-900 hover:text-green-800 font-medium transition-colors duration-300">
            Features
          </a>
          <a href="#contact" className="px-4 py-2 rounded-full bg-green-900 text-white font-medium shadow-md hover:bg-green-800 transition duration-300">
            Contact
          </a>
        </div>
      </div>
    </div>
  )
}

export default Navbar
