import Image from 'next/image';
import React from 'react';
import { FaInstagram } from "react-icons/fa";

export default function AboutUs() {
  return (
    <section className='max-w-[1080px] mx-auto mb-32 text-[#1E1E1E]'>
      <div className="flex flex-col lg:flex-row lg:items-center">
        {/* Left side - Images */}
        <div className="lg:w-1/2 max-lg:max-w-[40rem] max-lg:mx-auto relative animate-show-from-left">
          <div className="grid grid-cols-2 gap-4 p-6 h-[30rem]">
            {/* Top left image - Restaurant interior with chairs */}
            <div className="relative overflow-hidden rounded-lg">
              <Image 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Restaurant interior"
                className="w-full h-full object-cover"
                width={1920}
                height={1080}
              />
            </div>
            
            {/* Top right image - Kitchen/cooking area */}
            <div className="relative overflow-hidden rounded-lg bg-gray-800">
              <Image 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Kitchen area"
                className="w-full h-full object-cover"
                width={1920}
                height={1080}
              />
            </div>
          </div>
        </div>

        {/* Right side - Content */}
        <div className="lg:w-1/2 max-lg:max-w-[40rem] max-lg:mx-auto flex items-center justify-center p-8 lg:p-16 animate-show-from-right">
          <div className="">
            {/* About Us label */}
            <p className="text-sm text-gray-600 mb-4 italic font-light">Tentang Kami</p>
            
            {/* Main heading */}
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              Who we are
            </h2>
            
            {/* Description paragraphs */}
            <div className="mb-8 space-y-4 leading-relaxed">
              <p>✨ Bakmi Asli, No Air Abu – Pure Vibes Only! ✨</p>
              <p>
                Bro sis, lo pernah makan mie yang rasanya aneh gara-gara pake air abu? 😬. Santai aja, bakmi kita 0% air abu, 100% natural vibes. Teksturnya lembut, kenyalnya pas, dan rasanya authentic banget.
              </p>
              <p>
                🍜 Real deal, no fake – ini bakmi asli, fresh dibuat dengan kandungan protein tanpa bahan pengawet, bukan mie-mie abal yang bikin lo mikir dua kali.
              </p>
            </div>

            {/* Learn More button */}
            <a className="bg-[#215C3D] text-white rounded-full font-medium hover:bg-[#2e7951] transition-colors duration-200 text-[1rem] flex items-center justify-center gap-2 h-[3rem] w-[10rem]" href='https://www.instagram.com/bakmisutet/' target='_blank'>
              <FaInstagram />
              <span>Follow Kami</span>
            </a>
          </div>
        </div>
      </div>
    </section>
    
  );
}