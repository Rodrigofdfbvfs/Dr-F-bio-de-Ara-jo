import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function About() {
  const doctorImage = PlaceHolderImages.find(p => p.id === 'doctor-photo');

  return (
    <section id="about" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden bg-[#e0f1f8] flex items-center justify-center">
              {doctorImage && (
                  <Image
                      src={doctorImage.imageUrl}
                      alt={doctorImage.description}
                      width={400}
                      height={400}
                      className="object-contain"
                      data-ai-hint={doctorImage.imageHint}
                  />
              )}
            </div>
          </div>
          <div className="flex flex-col items-center md:items-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-6 text-center w-full">
              Sobre mim
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed text-center">
              <p>
                Sou Fábio Araújo, neuropsicanalista e psicotraumatologista. Minha missão é oferecer um atendimento acolhedor e individualizado, ajudando pessoas a superar desafios emocionais, compreender suas dores e reencontrar equilíbrio. Com uma abordagem que une a profundidade da psicanálise e os avanços da neurociência, busco criar um espaço seguro para que cada pessoa possa explorar sua história, ressignificar traumas e construir uma vida com mais sentido e bem-estar.
              </p>
            </div>
            <div className="mt-8 text-center md:text-center w-full">
                <a href="https://wa.me/5531972251869" target="_blank" rel="noopener noreferrer" className="inline-block">
                    <Button size="lg" className="btn-3d px-7 py-4 h-auto">
                        Agendar atendimento
                    </Button>
                </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
