import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Check, CheckCircle2, Rocket, Shield, Users, Zap } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const advantages = [
  { icon: Rocket, title: "Resultados Comprovados", description: "Entregamos projetos que geram resultados mensuráveis para seus negócios." },
  { icon: Shield, title: "Qualidade Inigualável", description: "Código limpo, testes rigorosos e processos de entrega transparentes." },
  { icon: Users, title: "Suporte Dedicado", description: "Equipe especializada disponível para seus projetos e dúvidas." },
  { icon: Zap, title: "Inovação Constante", description: "Fechamos novidades e tendências que fazem sua empresa se destacar." },
  { icon: CheckCircle2, title: "Parcerias Estratégicas", description: "Trabalhamos com parceiros especializados para oferecer soluções completas." },
  { icon: Check, title: "Transparência Total", description: "Comunicação clara em cada etapa do projeto, sem surpresas." },
];

export function WhyChooseUsSection() {
  return (
    <section className="section-pad bg-[#f5f7fb]">
      <div className="container">
        <Reveal className="section-heading max-w-2xl mb-16">
          <p className="section-kicker">05 / POR QUE ESCOLHERES A MORASIO DIGITAL</p>
          <h2 className="section-title mt-4">Por que nós escolhemos você?<br /><span>Nós escolhemos você.</span></h2>
          <p className="section-lead">A diferença está na qualidade, comprometimento e resultados.</p>
        </Reveal>
        <Reveal className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {advantages.map((advantage) => {
            const Icon = advantage.icon;
            return (
              <Card
                key={advantage.title}
                className="glass-card border border-white/10 bg-white/10 hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10152d] to-[#1a1f3a] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[#00d9ff]" />
                  </div>
                  <CardTitle className="text-lg text-[#10152d]">{advantage.title}</CardTitle>
                  <CardDescription className="text-slate-600">{advantage.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}