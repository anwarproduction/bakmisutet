import AboutUs from "@/components/AboutUs/AboutUs";
import BestSeller from "@/components/BestSeller/BestSeller";
import Carousel from "@/components/Carousel";
import FindUs from "@/components/FindUs/FindUs";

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
