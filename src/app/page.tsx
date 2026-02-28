import AmeatecBanner from "@/components/AmeatecBanner/AmeatecBanner";
import BlogSection from "@/components/BlogSection/BlogSection";
import { Competencies } from "@/components/Competencies/Competencies";
import GradientBackend from "@/components/GradientBackend/GradientBackend";
import HeroSection from "@/components/HeroSection/HeroSelection";

import IndustrialSolutions from "@/components/IndustrialSolutions/IndustrialSolutions";
import ScrollingImageRows from "@/components/ScrollingRowsProps/ScrollingRowsProps";
import StaticCustomers from "@/components/StaticCustomers/StaticCustomers";

export default function Home() {
  return (
    <div>
      <GradientBackend>
        <HeroSection />
        <AmeatecBanner></AmeatecBanner>
        <ScrollingImageRows></ScrollingImageRows>
        <Competencies></Competencies>
        <IndustrialSolutions></IndustrialSolutions>
        <BlogSection></BlogSection>
        <StaticCustomers></StaticCustomers>
      </GradientBackend>
    </div>
  );
}
