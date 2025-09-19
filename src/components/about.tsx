import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function About() {
  const doctorImage = PlaceHolderImages.find(p => p.id === 'doctor-photo');

  return (
    <section id="about" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="w-full max-w-sm mx-auto">
             {doctorImage && (
                <Image
                    src={doctorImage.imageUrl}
                    alt={doctorImage.description}
                    width={500}
                    height={500}
                    className="rounded-full aspect-square object-cover shadow-lg"
                    data-ai-hint={doctorImage.imageHint}
                />
            )}
          </div>
          <div className="flex flex-col items-center md:items-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-6 text-center w-full">
              Sobre o Doutor
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed text-center">
              <p>
                Sou Fábio Araújo, neuropsicanalista e psicotraumatologista. Minha missão é oferecer um atendimento acolhedor e individualizado, ajudando pessoas a superar desafios emocionais, compreender suas dores e reencontrar equilíbrio. Com uma abordagem que une a profundidade da psicanálise e os avanços da neurociência, busco criar um espaço seguro para que cada pessoa possa explorar sua história, ressignificar traumas e construir uma vida com mais sentido e bem-estar.
              </p>
            </div>
            <div className="mt-8 text-center md:text-center w-full">
                <a href="https://wa.me/5511987654321" target="_blank" rel="noopener noreferrer" className="inline-block">
                    <Button size="lg" className="font-sans font-bold text-lg bg-primary text-primary-foreground transition-all duration-400 hover:bg-primary/90 hover:shadow-contact">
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
