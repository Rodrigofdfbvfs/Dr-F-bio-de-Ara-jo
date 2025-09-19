import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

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
                    className="font-sans font-bold text-base bg-white text-foreground transition-all duration-300 hover:bg-white/90 hover:shadow-contact hover:-translate-y-0.5 h-auto px-6 py-3.5 rounded-xl"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 448 512" className="mr-2 h-5 w-5">
                      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 .5c54.3 0 105.8 21.2 144.8 59.8 38.9 38.9 59.7 90.5 59.7 144.8 0 110.2-89.5 199.8-199.8 199.8h-.1c-37.1 0-73.3-10.2-105.4-29.5L41.7 448l31.5-114.3c-18.2-34.5-27.9-72.3-27.9-111.4C45.3 192.6 134.8 97.6 223.9 97.6zm101.9 144.1c-4.4-2.2-26.2-12.9-30.3-14.4-4.1-1.5-7.1-2.2-10.1 2.2-3 4.4-11.4 14.4-14 17.3-2.6 3-5.2 3.3-9.7 1.1-19.4-9.9-32.2-18.4-44.5-35.1-9-12.3-1.4-10.9 2.2-14.4 3.3-3.2 7.1-8.2 10.1-11.1 3-3 4-5.2 6-8.6 2.2-3.7 1.1-6.7-0.5-9.2-1.6-2.5-10.1-24.3-13.8-33.2-3.7-8.9-7.4-7.6-10.1-7.7-2.7-.1-5.7-.1-8.7-.1-3 0-7.9 1.1-12.1 5.4-4.1 4.4-15.7 15.3-15.7 37.1 0 21.8 16.1 43.1 18.4 46.1 2.2 3 31.5 48.1 76.5 67.3 11.8 5 22.2 7.9 29.6 10.2 11.4 3.3 21.8 2.9 28.7 1.8 7.9-1.2 26.2-10.8 29.9-21.3 3.7-10.5 3.7-19.4 2.6-21.3-1.1-1.9-4.1-3-8.6-5.2z"/>
                    </svg>
                    Entrar em contato
                </Button>
            </a>
        </div>
      </div>
    </section>
  );
}
