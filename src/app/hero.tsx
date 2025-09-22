import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Video, Landmark } from 'lucide-react';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');
  const heroImageMobile = PlaceHolderImages.find(p => p.id === 'hero-background-mobile');
  
  return (
    <section className="relative overflow-hidden bg-white min-h-[86vh] flex items-center bg-cover bg-center">
      {heroImage && (
          <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover object-left md:object-center hidden md:block"
              priority
              data-ai-hint={heroImage.imageHint}
          />
      )}
      {heroImageMobile && (
          <Image
              src={heroImageMobile.imageUrl}
              alt={heroImageMobile.description}
              fill
              className="object-cover object-center block md:hidden"
              priority
              data-ai-hint={heroImageMobile.imageHint}
          />
      )}
      
      <div className="relative z-20 container mx-auto px-6 md:px-4 pt-20 pb-40 flex flex-col justify-center items-center md:items-start w-full">
        <div className="max-w-md md:max-w-xl text-center md:text-left">
            <h1 className="font-headline text-white font-bold leading-tight text-[clamp(40px,5vw,56px)] mb-4 drop-shadow-md">
                Cuidando da sua<br />mente para você<br /><span className="text-white font-extrabold">viver melhor.</span>
            </h1>
            <p className="font-body text-gray-100 leading-relaxed text-[clamp(16px,2vw,20px)] mb-10 max-w-[55ch] mx-auto md:mx-0 drop-shadow-md">
              A neuropsicanálise une conhecimento e acolhimento para ajudar você a superar desafios emocionais,<br />transformar padrões e construir uma vida mais equilibrada.
            </p>
            <div className="flex flex-col items-center md:items-start">
              <a href="https://wa.me/5531972251869" target="_blank" rel="noopener noreferrer">
                  <Button
                      size="lg"
                      className="btn-3d h-auto px-7 py-4"
                  >
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="mr-2" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>
                      Entrar em contato
                  </Button>
              </a>
            </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-center md:justify-around items-center gap-4 md:gap-8 flex-wrap">
            <div className="flex items-center gap-3 text-white">
              <Video className="w-6 h-6" />
              <span className="font-body text-base drop-shadow-md">Atendimento Online</span>
            </div>
            <div className="flex items-center gap-3 text-white">
              <Landmark className="w-6 h-6" />
              <span className="font-body text-base drop-shadow-md">Atendimento Presencial</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
