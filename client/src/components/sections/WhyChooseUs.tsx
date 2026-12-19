import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Check, CheckCircle2, Rocket, Shield, Users, Zap } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const advantages = [
  {
    icon: Rocket,
    title: "Soluções à medida",
    description: "Desenvolvemos websites e plataformas alinhados com os objetivos e a realidade de cada negócio.",
  },
  {
    icon: Shield,
    title: "Atenção à segurança",
    description: "Privacidade, validação de dados e boas práticas técnicas fazem parte das decisões de desenvolvimento.",
  },
  {
    icon: Users,
    title: "Acompanhamento próximo",
    description: "Comunicação direta para compreender necessidades, esclarecer decisões e acompanhar cada etapa.",
  },
  {
    icon: Zap,
    title: "Inovação prática",
    description: "Aplicamos tecnologia, automação e ferramentas digitais quando resolvem problemas reais.",
  },
  {
    icon: CheckCircle2,
    title: "Ecossistema integrado",
    description: "Criamos produtos próprios e soluções que podem ligar diferentes serviços e processos digitais.",
  },
  {
    icon: Check,
    title: "Transparência",
    description: "Explicamos o que está incluído, o que depende de terceiros e quais são os próximos passos.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="section-pad bg-[#f5f7fb]">
      <div className="container">
        <Reveal className="section-heading max-w-2xl mb-16">
          <p className="section-kicker">05 / POR QUE ESCOLHER A MORÁSIO DIGITAL</p>
          <h2 className="section-title mt-4">Tecnologia pensada<br /><span>para o seu negócio.</span></h2>
          <p className="section-lead">
            Desenvolvimento web e soluções digitais com atenção às necessidades de pessoas e empresas em Angola.
          </p>
        </Reveal>

        <Reveal className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {advantages.map((advantage) => {
            const Icon = advantage.icon;
            return (
              <Card
                key={advantage.title}
                className="glass-card border border-slate-200 bg-white hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10152d] to-[#1a1f3a] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[#00d9ff]" aria-hidden="true" />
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
