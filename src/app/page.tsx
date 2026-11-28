import Academic from "@/components/Academic";
import Courses from "@/components/Courses";
import CtaSection from "@/components/CtaSection";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Courses />
      <Academic />
      <Portfolio />
      <Process />
      <Testimonials />
      <CtaSection />
    </>
  );
}
