import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartHandshake, UsersRound, BrainCircuit, RefreshCw, Sparkles, Scale } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

const benefitsList: Benefit[] = [
  {
    icon: HeartHandshake,
    title: "Superar traumas e bloqueios emocionais",
    description: "Você vai aprender a identificar feridas do passado que ainda influenciam sua vida hoje e a ressignificá-las, abrindo espaço para novas experiências.",
  },
  {
    icon: UsersRound,
    title: "Melhorar relacionamentos e autoconfiança",
    description: "Ao compreender seus padrões emocionais, você desenvolve mais segurança em si mesmo e melhora sua forma de se conectar com os outros.",
  },
  {
    icon: BrainCircuit,
    title: "Aumentar clareza mental e foco",
    description: "Técnicas que ajudam a reduzir a confusão interna, organizar pensamentos e tomar decisões com mais tranquilidade e objetividade.",
  },
  {
    icon: RefreshCw,
    title: "Romper padrões repetitivos de sofrimento",
    description: "Entender por que certas situações sempre se repetem e aprender a mudar a forma de reagir a elas, criando novos caminhos de vida.",
  },
  {
    icon: Sparkles,
    title: "Resgatar autoestima e bem-estar",
    description: "Recuperar a confiança em si, valorizando quem você é e construindo uma relação mais saudável consigo mesmo.",
  },
  {
    icon: Scale,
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
                <div className="p-4 bg-transparent rounded-full mb-4 h-[72px]">
                  <benefit.icon className="h-8 w-8 opacity-0 group-hover:opacity-100 group-hover:text-white transition-opacity duration-300" />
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
