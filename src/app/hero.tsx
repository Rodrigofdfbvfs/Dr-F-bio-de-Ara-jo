import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  return (
    <section className="relative overflow-hidden bg-white min-h-[86vh] flex items-center bg-cover bg-center">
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
      
      <div className="relative z-20 container mx-auto px-6 md:px-4 py-[72px] flex flex-col justify-center items-center md:items-start w-full">
        <div className="max-w-md md:max-w-xl text-center md:text-left">
            <h1 className="font-headline text-white font-bold leading-tight text-[clamp(40px,5vw,56px)] mb-4 drop-shadow-md">
                Cuidando da sua<br />mente para você<br /><span className="text-white font-extrabold">viver melhor.</span>
            </h1>
            <p className="font-body text-gray-100 leading-relaxed text-[clamp(16px,2vw,20px)] mb-10 max-w-[55ch] mx-auto md:mx-0 drop-shadow-md">
              A neuropsicanálise une conhecimento e acolhimento para ajudar você a superar desafios emocionais, transformar padrões e construir uma vida mais equilibrada.
            </p>
            <a href="https://wa.me/5511987654321" target="_blank" rel="noopener noreferrer">
                <Button
                    size="lg"
                    className="font-sans font-bold text-base bg-white text-primary shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 h-auto px-7 py-4 rounded-lg"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="mr-2" viewBox="0 0 16 16"><path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h6zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H5z"/><path d="M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/></svg>
                    Entrar em contato
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
