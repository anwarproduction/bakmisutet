"use client";

import { VscChromeClose } from "react-icons/vsc";
import { Noto_Serif } from 'next/font/google';
import { usePathname } from "next/navigation";
import Image from "next/image";
import Logo from "@/public/assets/img/logo.png";
import Link from "next/link";

const serif = Noto_Serif({
  subsets: ["latin"],
  weight: ['400', '800'],
  style: ['italic', 'normal']
});



export default function NavbarMobile({ toggle, onToggle }) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={`${toggle ? "h-screen w-full bg-slate-950 bg-opacity-40 absolute md:hidden top-0 right-0 z-[9999999999] transition-all" : ""}`}
        onClick={() => onToggle(false)}
      ></div>
      <nav className={`absolute md:hidden h-screen w-[20rem] bg-[#F5E1C8] z-[99999999999] top-0 left-0 p-6 transition-all ${toggle ? "left-0" : "left-[-999px]"}`}>
        <section className="flex justify-between items-center">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Image
                src={Logo}
                alt="Logo Bakmi Sutet"
                className="h-10 w-10"
              />
              <h1 className={`text-[#215C3D] font-bold text-[1.2rem] ${serif.className}`}>BAKMI SUTET</h1>
            </Link>
          </div>

          <button
            className="text-xl h-8 w-8 flex items-center justify-center rounded-full hover:bg-opacity-60 text-black"
            onClick={() => onToggle(false)}
          >
            <VscChromeClose />
          </button>
        </section>

        <section className="mt-12">
          <div className="flex flex-col gap-3 mt-4 text-[#5C3B2E] text-[1.2rem]">
            <Link href="/menu" className={`${pathname === '/menu' ? 'text-[#215C3D]' : ''} hover:text-[#215C3D]`} onClick={() => onToggle(false)}>Menu</Link>
            <Link href="/about-us" className={`${pathname === '/about-us' ? 'text-[#215C3D]' : ''} hover:text-[#215C3D]`} onClick={() => onToggle(false)}>Tentang Kami</Link>
            <Link href="/contact-us" className={`${pathname === '/contact-us' ? 'text-[#215C3D]' : ''} hover:text-[#215C3D]`} onClick={() => onToggle(false)}>Kontak</Link>
          </div>
        </section>
      </nav>
    </>
  )
}
