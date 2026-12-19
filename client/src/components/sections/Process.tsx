import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Check, MessageSquare, Code, Rocket, Users, BarChart3 } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "Descoberta",
    description: "Entendemos seu negócio, objetivos e desafios através de workshops e entrevistas aprofundadas.",
    deliverables: ["Briefing detalhado", "Análise de requisitos", "Mapeamento de stakeholders"],
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Estratégia",
    description: "Definimos a arquitetura técnica, roadmap e stack tecnológica ideal para seu projeto.",
    deliverables: ["Arquitetura técnica", "Roadmap de entregas", "Definição de stack"],
    icon: BarChart3,
  },
  {
    number: "03",
    title: "Design",
    description: "Criamos experiências visuais e interativas centradas no usuário com prototipação e validação.",
    deliverables: ["Design system", "Protótipos interativos", "Guia de estilo"],
    icon: Users,
  },
  {
    number: "04",
    title: "Desenvolvimento",
    description: "Implementamos com código limpo, testes automatizados e integração contínua.",
    deliverables: ["Código fonte", "Testes automatizados", "Pipeline CI/CD"],
    icon: Code,
  },
  {
    number: "05",
    title: "Entrega",
    description: "Deploy seguro, treinamento da equipe e documentação completa para autonomia.",
    deliverables: ["Deploy em produção", "Treinamento", "Documentação"],
    icon: Rocket,
  },
  {
    number: "06",
    title: "Evolução",
    description: "Monitoramento, otimização contínua e novas funcionalidades baseadas em dados.",
    deliverables: ["Relatórios de performance", "Otimizações", "Novas features"],
    icon: Check,
  },
];

export function ProcessSection() {
  return (
    <section className="section-pad bg-[#10152d] text-white">
      <div className="container">
        <Reveal className="section-heading max-w-2xl mb-16">
          <p className="section-kicker section-kicker-light">06 / NOSSO PROCESSO</p>
          <h2 className="section-title section-title-light mt-4">Da ideia à<br /><span>execução perfeita.</span></h2>
          <p className="section-lead section-lead-light">Um processo estruturado que garante qualidade e resultados.</p>
        </Reveal>
        <Reveal className="mt-14 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <Card
                key={step.number}
                className="glass-card border border-white/10 bg-white/10 relative overflow-hidden"
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00d9ff] to-[#7c3aed] flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#00d9ff] uppercase tracking-wider">{step.number}</span>
                      <CardTitle className="text-lg text-white mt-1">{step.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-white/70 text-sm">{step.description}</p>
                  <div className="space-y-2">
                    {step.deliverables.map((deliverable, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-white/50">
                        <Check className="h-3 w-3 text-[#00d9ff] flex-shrink-0" />
                        <span>{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}