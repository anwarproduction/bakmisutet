import LogoWhatsapp from "@/components/LogoWhatsapp";
import "./globals.css";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer/Footer";
import Navbar from "@/components/Header/Navbar";
import Theme from "@/theme-provider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['300', '400', '700', '800'],
  style: ['italic', 'normal']
});

export const metadata = {
  // metadataBase: new URL('https://www.sidiqyanuar.vercel.app'),
  keywords: ['bakmi sutet'],
  title: {
    default: 'Bakmi Sutet',
    template: "Bakmi Sutet | %s",
  },
  // verification: {
  //   google: "eDIgKm-oW2BlG5tUlvhB1JdX7RdJAiDyQXO3p4H2iqE"
  // },
  openGraph: {
    description: 'Lorem ipsum',
    images: [
      // {
      //   url: 'https://sidiqyanuar.vercel.app/opengraph-image.png',
      //   alt: 'My Website Open Graph Image',
      //   width: 1200,
      //   height: 630,
      // }
    ]
  },
  twitter: {
    // card: "summary_large_image",
    // title: "Arul's website portfolio",
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased`}
      >
        <Theme>
          <Navbar />
          <LogoWhatsapp />
          {children}
          <Footer />
        </Theme>
      </body>
    </html>
  );
}
