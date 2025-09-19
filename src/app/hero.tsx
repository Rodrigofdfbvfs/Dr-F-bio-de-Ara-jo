import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Send } from "lucide-react";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  return (
    <section className="relative overflow-hidden bg-white min-h-[86vh]">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover object-center lg:object-[right_center]"
                priority
                data-ai-hint={heroImage.imageHint}
            />
        )}
      <div className="absolute inset-0 lg:w-[min(560px,52%)] 
                      bg-gradient-to-t from-white/0 via-white/70 to-white/90 
                      lg:bg-gradient-to-r lg:from-white/90 lg:via-white/80 lg:to-transparent 
                      z-10 pointer-events-none"></div>

      <div className="relative z-20 container mx-auto px-6 py-[72px] min-h-[86vh] grid lg:grid-cols-[1.1fr,0.9fr] gap-8 items-center">
        <div className="max-w-xl text-center lg:text-left flex flex-col items-center lg:items-start">
            <h1 className="font-headline text-foreground font-extrabold leading-tight text-[clamp(36px,4vw,52px)] max-w-[14ch] mb-3">
                Cuidando da sua mente para você <span className="text-primary">viver melhor.</span>
            </h1>
            <div className="font-headline text-[#384049] leading-relaxed text-[clamp(16px,1.4vw,18px)] mb-5 max-w-[40ch]">
              <p>A neuropsicanálise une conhecimento e acolhimento para ajudar você a superar desafios emocionais, transformar padrões e construir uma vida mais equilibrada.</p>
            </div>
            <div className="text-center lg:text-left mt-8">
                <a href="#contact">
                    <Button
                    size="lg"
                    className="font-sans font-bold text-base bg-primary text-primary-foreground transition-all duration-400 hover:bg-primary/90 hover:shadow-contact h-auto px-[22px] py-[14px] rounded-xl"
                    >
                    <Send className="mr-2 h-4 w-4"/>
                    Entrar em contato
                    </Button>
                </a>
            </div>
        </div>
        
        <div aria-hidden="true" className="hidden lg:block"></div>
      </div>
    </section>
  );
}
