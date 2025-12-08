import CallToAction from "@/components/CallToAction";
import GlobalReach from "@/components/GlobalReach";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Portfolio from "@/components/Portfolio";
import ServicesPreview from "@/components/ServicesPreview";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#000814] min-h-screen">
      <HeroSection />
      <ServicesPreview />
      <WhyChooseUs />
      <Portfolio />
      <GlobalReach />
      <Testimonials />
      <CallToAction />
    </div>
  );
}
