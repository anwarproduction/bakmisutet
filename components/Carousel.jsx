"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import LayerBackTransparent from './LayerBackTransparent';

  const slides = [
    {
      mainImage: "https://images.unsplash.com/photo-1631709497146-a239ef373cf1?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      mainImage: "https://images.unsplash.com/photo-1671522635775-020f43518663?q=80&w=1626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      mainImage: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    }
];

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const whatsappNumber = "6282299768740";
  const message = "Halo Saya ingin memesan bakmi sutet.";
  
  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => prevSlide < slides.length - 1 ? prevSlide + 1 : 0)
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-96 md:h-[500px] lg:h-[80vh] overflow-hidden animate-show-fade-in">
      <div className="relative w-full h-full">
        <div className="relative w-full h-full flex items-center">
          <LayerBackTransparent />
          <div className="absolute inset-0 flex">
            <div className="flex-1 slideshow">
              <div className='relative flex flex-col justify-center items-center h-full z-[99999999] text-white'>
                <p className='text-[1.2rem] sm:text-[2rem] lg:text-[4rem]'>MAKAN BAKMI TIAP HARI <span className='text-[#f39421]'>TANPA WORRY!</span></p>
                <p className='text-[1.2rem] sm:text-[2rem] lg:text-[4rem]'><span className='text-[#f39421]'>MIE ASLI</span> TANPA AIR ABU</p>
                <button className='bg-[#d69f5c] sm:p-2 p-1 rounded-lg mt-4 sm:text-[1.2rem] hover:bg-[#f39421] duration-200' onClick={handleWhatsAppClick}>Pesan Sekarang!</button>
                
              </div>
              {slides.map((slide, index) => (
                  <Image
                    key={index}
                    src={slide.mainImage}
                    className={index === currentSlide ? 'active' : ''}
                    alt='image slideshow'
                    fill
                  />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}