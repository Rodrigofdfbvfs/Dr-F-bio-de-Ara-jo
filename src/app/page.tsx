import Hero from "@/app/hero";
import Explanation from "@/components/explanation";
import Benefits from "@/components/benefits";
import About from "@/components/about";
import Testimonials from "@/components/testimonials";
import Faq from "@/components/faq";
import Location from "@/components/location";
import Footer from "@/components/footer";
import Certificates from "@/components/certificates";
import ClinicPresentation from "@/components/clinic-presentation";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <Hero />
        <Explanation />
        <Benefits />
        <About />
        <ClinicPresentation />
        <Testimonials />
        <Certificates />
        <Faq />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
