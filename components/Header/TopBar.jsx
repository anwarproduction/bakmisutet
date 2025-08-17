import { MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function TopBar() {
  return (
    <div className="bg-[#C48C63] border-b border-[#C48C63]">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-8">
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <a href="https://api.whatsapp.com/send?phone=+6282299768740&text=Hello%21%20." className="flex items-center space-x-2" target="_blank">
              <Phone className="w-4 h-4" />
              <span>+6282299768740</span>
            </a>
            <Link href='/contact' className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Location</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
