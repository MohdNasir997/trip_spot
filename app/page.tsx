import FooterComponent from "@/components/custom/Footer/Footer";
import HeroComponent from "@/components/custom/Hero/Hero";
import NavbarComponent from "@/components/custom/Navbar/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative">
      <div className="z-20 absolute w-full bg-transparent">
      <NavbarComponent />
      </div>
      <div className="z-10 relative">
      <HeroComponent />
      </div>
      <FooterComponent />
    </div>
  );
}
