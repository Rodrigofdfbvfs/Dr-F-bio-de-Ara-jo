"use client";

import { useState } from "react";
import { personalizedContentSuggestions, PersonalizedContentSuggestionsOutput } from "@/ai/flows/personalized-content-suggestions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Lightbulb } from "lucide-react";

export default function AiSuggester() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<PersonalizedContentSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setSuggestions(null);

    try {
      const result = await personalizedContentSuggestions({ query });
      setSuggestions(result);
    } catch (err) {
      setError("Ocorreu um erro ao buscar sugestões. Tente novamente.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-suggester" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Lightbulb className="mx-auto h-12 w-12 text-primary mb-4" />
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
            Encontre o conteúdo certo para você
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Descreva sua principal preocupação ou interesse e nossa IA irá sugerir os melhores recursos do site para você.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-lg mx-auto">
            <Input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex: 'Ansiedade e relacionamentos'"
              className="text-base"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading} className="font-sans font-semibold">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Sugerir conteúdo
            </Button>
          </form>

          <div className="mt-12 text-left">
            {error && (
              <Alert variant="destructive">
                <AlertTitle>Erro</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {suggestions && suggestions.suggestions.length > 0 && (
              <div className="grid gap-4">
                <h3 className="font-headline text-2xl font-bold text-foreground text-center mb-4">Recomendações para você</h3>
                {suggestions.suggestions.map((item, index) => (
                  <a href={item.url} key={index} className="no-underline">
                  <Card className="bg-background hover:bg-white/80 transition-colors">
                    <CardHeader>
                      <CardTitle className="font-headline text-xl text-primary">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div
                        className="prose prose-p:my-1 prose-ul:my-2 prose-li:my-0 text-muted-foreground"
                        dangerouslySetInnerHTML={{ __html: item.highlightedBenefits }}
                      />
                    </CardContent>
                  </Card>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
