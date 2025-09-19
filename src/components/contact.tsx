import { Button } from "./ui/button";
import { Instagram, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
          Vamos conversar?
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
          Dê o primeiro passo em direção ao seu bem-estar. Entre em contato para agendar sua consulta ou tirar suas dúvidas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="font-sans font-bold text-lg bg-primary text-primary-foreground transition-all duration-400 hover:bg-primary/90 hover:shadow-contact">
                <a href="https://wa.me/5511000000000" target="_blank" rel="noopener noreferrer">
                    <Send className="mr-2 h-5 w-5"/>
                    Agendar pelo WhatsApp
                </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-sans font-bold text-lg border-primary text-primary bg-transparent hover:bg-primary/10">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <Instagram className="mr-2 h-5 w-5"/>
                    Siga no Instagram
                </a>
            </Button>
        </div>
      </div>
    </section>
  );
}
