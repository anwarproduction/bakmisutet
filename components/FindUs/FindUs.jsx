import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import GofoodLogo from "@/public/assets/img/gofood.png"
import GrabfoodLogo from "@/public/assets/img/grabfood.png"
import ShopeefoodLogo from "@/public/assets/img/shopefood.png"
import Image from "next/image";

export default function FindUs() {
  return (
    <section className="max-w-[1480px] mx-auto mb-32 text-[#1E1E1E] px-4">
      <h2 className="text-center text-4xl lg:text-5xl text-gray-900 mb-14 leading-tight animate-show-fade-in">Temukan Kami</h2>

      <div className="flex lg:flex-row flex-col gap-2">
        <div className="shadow-[1px_1px_4px_4px_rgba(0,_0,_0,_0.1)] rounded-md p-4 lg:w-1/2 animate-show-from-left">
          <h2 className="text-center mb-8 text-lg lg:text-xl text-gray-900 leading-tight">Outlet Kami</h2>

          <div className="flex gap-2 items-center mb-4">
            <MapPin />
            <span className="font-light">Jl. H. Saleh 1 No.1A RT07, RW.07, Pangkalan Jati, Kec. Cinere, Kota Depok, Jawa Barat 16513</span>
          </div>

          <div className="flex gap-2 items-center mb-4">
            <Calendar />
            <span className="font-light">Selasa - Minggu: 08.00 - 21.00 WIB</span>
          </div>

          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.5416785611897!2d106.7938574761108!3d-6.323766593665729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ef04135c1247%3A0x14e04dcd39721c36!2sBakmi%20Sutet!5e0!3m2!1sen!2sus!4v1755424442233!5m2!1sen!2sus" width="600" height="450" style={{ border: '0px' }} allowfullscreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="w-full"></iframe>
        </div>

        <div className="shadow-[1px_1px_4px_4px_rgba(0,_0,_0,_0.1)] rounded-md p-4 lg:w-1/2 animate-show-from-right">
          <h2 className="text-center mb-32 text-lg lg:text-xl text-gray-900 leading-tight">Layanan Online</h2>

          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex justify-center items-center flex-col">
              <Image
                src={ShopeefoodLogo}
                alt="Shopeefood Logo"
                className="w-72 object-cover"
              />
              <a href="/" className="mt-4 text-[#215C3D] group flex items-center">
                Pesan Sekarang 
                <ArrowUpRight className="group-hover:rotate-45 duration-300" />
              </a>
            </div>

            <div className="flex justify-center items-center flex-col">
              <Image
                src={GrabfoodLogo}
                alt="Grabfood Logo"
                className="w-72 object-cover"
              />
              <a href="https://food.grab.com/id/id/restaurant/bakmi-sutet-cinere-delivery/6-C63JLTNVT63DRJ" target="_blank" className="text-[#215C3D] group flex items-center">
                Pesan Sekarang 
                <ArrowUpRight className="group-hover:rotate-45 duration-300" />
              </a>
            </div>

            <div className="flex justify-center items-center flex-col">
              <Image
                src={GofoodLogo}
                alt="Gofood Logo"
                className="w-72 object-cover"
              />
              <a href="https://gofood.co.id/jakarta/restaurant/bakmi-sutet-cinere-0f71b156-df5d-409a-a472-e3e7d70d41e6" target="_blank" className="text-[#215C3D] group flex items-center mt-4">
                Pesan Sekarang 
                <ArrowUpRight className="group-hover:rotate-45 duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
