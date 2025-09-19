import Header from "@/components/header";
import Hero from "@/components/hero";
import Explanation from "@/components/explanation";
import Benefits from "@/components/benefits";
import AiSuggester from "@/components/ai-suggester";
import About from "@/components/about";
import Testimonials from "@/components/testimonials";
import Faq from "@/components/faq";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Explanation />
        <Benefits />
        <AiSuggester />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
