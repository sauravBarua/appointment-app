import { DepartmentsSection } from "@/components/layout/departments-section";
import {
  HeroSection,
  HowItWorksSection,
  ServicesSection,
  MobileAppSection,
} from "@/components/layout";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorksSection />
      <ServicesSection />
      <DepartmentsSection />
      <MobileAppSection />
      {/* <DoctorsSection /> */}
    </main>
  );
}
