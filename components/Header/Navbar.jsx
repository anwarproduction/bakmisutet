'use client'

import { Noto_Serif } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/assets/img/logo.png";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";
import { useEffect, useState } from "react";
import NavbarMobile from "./NavbarMobile";

const serif = Noto_Serif({
  subsets: ["latin"],
  weight: ['400', '800'],
  style: ['italic', 'normal']
});

export default function Navbar() {
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    if (!toggle) {
      document.body.classList.remove("overflow-y-hidden");
    } else {
      document.body.classList.add("overflow-y-hidden");
    }
  }, [toggle]);

  const pathname = usePathname();
  return (
    <>
      <header className="flex sticky top-0 left-0 right-0 z-[9999999999] justify-between items-center px-8 py-2 backdrop-blur-[10px] bg-opacity-90 bg-[#F5E1C8]">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={Logo}
              alt="Logo Bakmi Sutet"
              className="h-20 w-20"
            />
            <h1 className={`text-[#215C3D] font-bold text-[1.5rem] ${serif.className}`}>BAKMI SUTET</h1>
          </Link>
        </div>

        <div onClick={() => setToggle((prevToggle) => !prevToggle)}>
          <MenuIcon className="h-10 w-10 text-black md:hidden block cursor-pointer" />
        </div>

        <nav className="space-x-6 text-[#5C3B2E] font-medium text-[1.2rem] md:block hidden">
          <Link href="/menu" className={`${pathname === '/menu' ? 'active' : ''} hover:text-[#215C3D] nav-link`}>Menu</Link>
          <Link href="/about-us" className={`${pathname === '/about-us' ? 'active' : ''} hover:text-[#215C3D] nav-link`}>Tentang Kami</Link>
          <Link href="/contact-us" className={`${pathname === '/contact-us' ? 'active' : ''} hover:text-[#215C3D] nav-link`}>Kontak</Link>
        </nav>
      </header>
      <NavbarMobile toggle={toggle} onToggle={setToggle} />
    </>
  )
}
