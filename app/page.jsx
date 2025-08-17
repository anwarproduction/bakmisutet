import AboutUs from "@/components/AboutUs/AboutUs";
import BestSeller from "@/components/BestSeller/BestSeller";
import Carousel from "@/components/Carousel";
import FindUs from "@/components/FindUs/FindUs";

export const metadata = {
  // metadataBase: new URL('https://www.sidiqyanuar.vercel.app'),
  keywords: ['bakmi sutet'],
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

export default function HomePage() {
  return (
    <div className="bg-[#F5E1C8] text-[#1E1E1E]">
      <Carousel />
      <AboutUs />
      <BestSeller />
      <FindUs />
    </div>
  );
}
