import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { testimonials } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";
import Image from "next/image";

export default function Testimonials() {
  const testimonialsBg = PlaceHolderImages.find(p => p.id === 'testimonials-background');

  return (
    <section id="testimonials" className="relative w-full py-16 md:py-24 text-primary-foreground">
      {testimonialsBg && (
        <Image
          src={testimonialsBg.imageUrl}
          alt={testimonialsBg.description}
          fill
          className="object-cover"
          data-ai-hint={testimonialsBg.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-primary/80"></div>
      
      <div className="relative container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary-foreground mb-12">
            O que os pacientes dizem
          </h2>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col justify-between shadow-lg bg-card/90 text-card-foreground">
                    <CardContent className="p-6 flex flex-col justify-between flex-grow">
                      <div>
                        <div className="flex gap-1 mb-4 text-accent">
                          {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-5 h-5" />)}
                        </div>
                        <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex text-foreground bg-background/50 hover:bg-background" />
          <CarouselNext className="hidden sm:flex text-foreground bg-background/50 hover:bg-background" />
        </Carousel>
      </div>
    </section>
  );
}
