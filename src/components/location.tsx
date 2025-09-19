import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-12">
            Atendo nos seguintes endereços;
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="bg-background shadow-lg rounded-lg overflow-hidden">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-foreground text-center">Unidade 1 - Clínica Ressegnifique</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-4">Rua Margarida Cortona 769, Canaã, Sete Lagoas MG.</p>
              <Button asChild className="btn-3d px-6 py-3 h-auto">
                <a href="https://www.google.com/maps/search/?api=1&query=Rua+Margarida+Cortona+769+Canaã+Sete+Lagoas+MG" target="_blank" rel="noopener noreferrer">
                  <MapPin className="mr-2 h-5 w-5" />
                  Ver no mapa
                </a>
              </Button>
            </CardContent>
          </Card>
          <Card className="bg-background shadow-lg rounded-lg overflow-hidden">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-foreground text-center">Unidade 2</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground mb-4">Travessa Amaral Gurgel 33, Canadá, Sete Lagoas MG.</p>
              <Button asChild className="btn-3d px-6 py-3 h-auto">
                <a href="https://www.google.com/maps/search/?api=1&query=Travessa+Amaral+Gurgel+33+Canadá+Sete+Lagoas+MG" target="_blank" rel="noopener noreferrer">
                  <MapPin className="mr-2 h-5 w-5" />
                  Ver no mapa
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
