"use client"
import React, { useState } from 'react';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full flex justify-between items-center p-4 shadow-md bg-white">
      <div className="flex items-center gap-4">
        <img src="/logo-donation.png" alt="Logo" className="h-20" />
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-5xl font-bold text-yellow-500">恒发超市</h1>
          <span className="text-sm text-yellow-500 ">Hung Vuong Food Market</span>
        </div>
      </div>
      {/* Desktop Nav */}
      <nav className="space-x-6 text-sm text-gray-600 px-16 hidden md:flex">
        <a href="#">Home</a>
        <a href="#">Weekly Ad</a>
        <a href="#">Leasing</a>
        <a href="#">Career</a>
        <a href="#">Contact</a>
      </nav>
      {/* Hamburger Icon */}
      <button
        className="md:hidden flex flex-col justify-center items-center"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className="block w-6 h-0.5 bg-gray-600 mb-1"></span>
        <span className="block w-6 h-0.5 bg-gray-600 mb-1"></span>
        <span className="block w-6 h-0.5 bg-gray-600"></span>
      </button>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col items-start justify-center md:hidden">
          {/* Close Icon */}
          <button
            className="absolute top-4 right-4 text-3xl text-gray-600"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <div className='flex justify-end'>
              &times;
            </div>
            <div className="flex items-center gap-4">
              <img src="/logo-donation.png" alt="Logo" className="h-20" />
              <div className="flex flex-col items-center gap-2">
                <h1 className="text-5xl font-bold text-yellow-500">恒发超市</h1>
                <span className="text-sm text-yellow-500 ">Hung Vuong Food Market</span>
              </div>
            </div>
          </button>
          {/* Menu Links */}

          <a href="#" className="py-4 px-6 text-xl w-full text-start">Home</a>
          <a href="#" className="py-4 px-6 text-xl w-full text-start">Weekly Ad</a>
          <a href="#" className="py-4 px-6 text-xl w-full text-start">Leasing</a>
          <a href="#" className="py-4 px-6 text-xl w-full text-start">Career</a>
          <a href="#" className="py-4 px-6 text-xl w-full text-start">Contact</a>
        </div>
      )}
    </header>
  );
};

export default Header;
