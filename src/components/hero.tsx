import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  return (
    <section className="relative h-[80vh] min-h-[500px] w-full flex items-center justify-center text-white">
      <div className="absolute inset-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
      </div>
      
      <div className="absolute inset-0 bg-primary/30 md:bg-transparent md:bg-gradient-to-r from-primary/50 to-transparent"></div>

      <div className="relative container mx-auto px-4">
        <div className="max-w-xl text-center md:text-left">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-md">
            Cuidando da sua mente para você viver melhor.
          </h1>
          <p className="mt-4 font-body text-lg md:text-xl max-w-lg mx-auto md:mx-0 drop-shadow">
            A neuropsicanálise une conhecimento e acolhimento para ajudar você a superar desafios emocionais, transformar padrões e construir uma vida mais equilibrada.
          </p>
          <a href="#contact">
            <Button
              size="lg"
              className="mt-8 font-sans font-bold text-lg bg-primary text-primary-foreground transition-all duration-400 hover:bg-primary/90 hover:shadow-contact"
            >
              Entrar em contato
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
