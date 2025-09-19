import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Send } from "lucide-react";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  return (
    <section className="relative overflow-hidden bg-white">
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
      <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/60 to-60% to-transparent z-10 pointer-events-none"></div>

      <div className="relative z-20 container mx-auto px-6 py-[72px] min-h-[60vh] grid md:grid-cols-[1.1fr,0.9fr] gap-8 items-center">
        <div className="max-w-xl text-center md:text-left">
            <h1 className="font-headline text-foreground font-bold leading-tight text-[clamp(40px,5.5vw,68px)] mb-3 text-center md:text-left">
                Cuidando da sua mente para você viver melhor.
            </h1>
            <div className="text-[#384049] text-center md:text-left leading-relaxed text-[clamp(16px,1.6vw,18px)] mb-5 max-w-lg mx-auto md:mx-0">
              <p className="mb-2">A neuropsicanálise une conhecimento e acolhimento para ajudar você a superar desafios emocionais e transformar padrões.</p>
              <p>Nosso objetivo é construir uma vida mais equilibrada e com mais sentido para você.</p>
            </div>
            <div className="text-center md:text-left">
                <a href="#contact">
                    <Button
                    size="lg"
                    className="font-sans font-bold text-sm bg-primary text-primary-foreground transition-all duration-400 hover:bg-primary/90 hover:shadow-contact w-full max-w-xs mx-auto md:mx-0 py-2 h-auto"
                    >
                    <Send className="mr-2 h-4 w-4"/>
                    Entrar em contato
                    </Button>
                </a>
            </div>
        </div>
        
        {/* This div is a placeholder for the right side of the grid, as in the user's example */}
        <div aria-hidden="true"></div>
      </div>
    </section>
  );
}
