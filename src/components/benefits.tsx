import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const benefitsList: Benefit[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    ),
    title: "Superar traumas e bloqueios emocionais",
    description: "Você vai aprender a identificar feridas do passado que ainda influenciam sua vida hoje e a ressignificá-las, abrindo espaço para novas experiências.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "Melhorar relacionamentos e autoconfiança",
    description: "Ao compreender seus padrões emocionais, você desenvolve mais segurança em si mesmo e melhora sua forma de se conectar com os outros.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 2.5a2.5 2.5 0 0 1 0 5" />
        <path d="M9.5 2.5a2.5 2.5 0 0 0 0 5" />
        <path d="M14.5 2.5a2.5 2.5 0 0 1 0 5" />
        <path d="M14.5 2.5a2.5 2.5 0 0 0 0 5" />
        <path d="M5.5 12a2.5 2.5 0 0 1 0 5" />
        <path d="M5.5 12a2.5 2.5 0 0 0 0 5" />
        <path d="M18.5 12a2.5 2.5 0 0 1 0 5" />
        <path d="M18.5 12a2.5 2.5 0 0 0 0 5" />
        <path d="M12 8v8m-4-4h8" />
      </svg>
    ),
    title: "Aumentar clareza mental e foco",
    description: "Técnicas que ajudam a reduzir a confusão interna, organizar pensamentos e tomar decisões com mais tranquilidade e objetividade.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
      </svg>
    ),
    title: "Romper padrões repetitivos de sofrimento",
    description: "Entender por que certas situações sempre se repetem e aprender a mudar a forma de reagir a elas, criando novos caminhos de vida.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    title: "Resgatar autoestima e bem-estar",
    description: "Recuperar a confiança em si, valorizando quem você é e construindo uma relação mais saudável consigo mesmo.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 20h2a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2"/>
        <path d="M8 4H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/>
        <path d="M12 2v20"/>
      </svg>
    ),
    title: "Desenvolver equilíbrio emocional para viver de forma mais leve",
    description: "Você vai aprender a lidar melhor com ansiedade, frustrações e pressões do dia a dia, encontrando serenidade para viver com mais qualidade.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-12">
            No que a neuropsicanálise e a psicotraumatologia podem te ajudar?
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefitsList.map((benefit, index) => (
            <Card key={index} className="group card-animated-hover bg-transparent rounded-[20px] border-2 border-primary p-6 text-primary">
              <CardHeader className="flex flex-col items-center text-center p-0 mb-4">
                <div className="p-4 bg-transparent rounded-full mb-4 h-[72px] flex items-center justify-center">
                  <div className="h-8 w-8 group-hover:text-white transition-colors duration-300">
                    {benefit.icon}
                  </div>
                </div>
                <CardTitle className="font-headline text-xl group-hover:text-white transition-colors duration-300">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-center opacity-80 group-hover:text-white group-hover:opacity-100 transition-colors duration-300">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
