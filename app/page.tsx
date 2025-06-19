import ContactsComponent from "@/components/custom/Contacts/Contacts";
import CtaComponent from "@/components/custom/Cta/Cta";
import FooterComponent from "@/components/custom/Footer/Footer";
import GuideComponent from "@/components/custom/Guides/Guides";
import HeroComponent from "@/components/custom/Hero/Hero";
import NavbarComponent from "@/components/custom/Navbar/Navbar";
import PriceComponent from "@/components/custom/Prices/Prices";
import ReviewsComponent from "@/components/custom/Reviews/Reviews";
import ServicesComponent from "@/components/custom/Services/Services";
import StatsComponent from "@/components/custom/Stats/Stats";

export default function Home() {
  return (
    <div className="relative">
      <div className="z-20 absolute w-full bg-transparent">
      <NavbarComponent />
      </div>
      <div className="z-10 relative">
      <HeroComponent />
      </div>
      <CtaComponent/>
      <ServicesComponent />
      <StatsComponent />
      <GuideComponent />
      <PriceComponent />
      <ReviewsComponent />
      <ContactsComponent  />
      <FooterComponent />
    </div>
  );
}
