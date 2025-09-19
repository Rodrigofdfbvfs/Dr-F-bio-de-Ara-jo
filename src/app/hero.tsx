import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Phone } from "lucide-react";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  return (
    <section className="relative overflow-hidden bg-white min-h-[86vh] flex items-center bg-cover bg-center md:bg-hero-gradient md:bg-none">
      {heroImage && (
          <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover object-center"
              priority
              data-ai-hint={heroImage.imageHint}
          />
      )}
      
      <div className="absolute inset-0 bg-primary/[.65] md:hidden z-10"></div>

      <div className="relative z-20 container mx-auto px-6 md:px-4 py-[72px] flex flex-col justify-center items-center md:items-start w-full md:w-auto">
        <div className="max-w-md md:max-w-xl text-center md:text-left">
            <h1 className="font-headline text-white font-bold leading-tight text-[clamp(40px,5vw,56px)] mb-4">
                Cuidando da sua mente para você<br /> <span className="text-foreground font-extrabold">viver melhor.</span>
            </h1>
            <p className="font-body text-gray-100 leading-relaxed text-[clamp(16px,2vw,20px)] mb-10 max-w-[55ch] mx-auto md:mx-0">
              A neuropsicanálise une conhecimento e acolhimento para ajudar você a superar desafios emocionais, transformar padrões e construir uma vida mais equilibrada.
            </p>
            <a href="https://wa.me/5511987654321" target="_blank" rel="noopener noreferrer">
                <Button
                    size="lg"
                    className="font-sans font-bold text-base bg-white text-foreground shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 h-auto px-7 py-4 rounded-lg"
                >
                    <Phone className="mr-2 h-5 w-5" />
                    Entrar em contato
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
