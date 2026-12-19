import type { ComponentType } from "react";
import { Zap, Globe, Target, Shield, Clock, TrendingUp, Palette } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface SolutionCard {
  id: string;
  title: string;
  description: string;
  outcome: string;
  category: string;
  icon: ComponentType<{ className?: string }>;
}

const solutions: SolutionCard[] = [
  {
    id: "1",
    title: "Criação de Websites Profissionais",
    description: "Websites modernos, responsivos e otimizados para apresentar a sua marca, atrair contactos e facilitar a comunicação com clientes.",
    outcome: "Uma presença digital clara, rápida e adaptada a telemóveis e computadores.",
    category: "Desenvolvimento web",
    icon: Zap,
  },
  {
    id: "2",
    title: "Plataformas Web Personalizadas",
    description: "Sistemas e portais construídos à medida, com funcionalidades alinhadas aos processos e objetivos de cada negócio.",
    outcome: "Ferramentas digitais ajustadas à operação real da empresa.",
    category: "Plataformas",
    icon: Globe,
  },
  {
    id: "3",
    title: "Automação de Processos",
    description: "Automação de tarefas repetitivas, notificações, formulários, integrações e fluxos de trabalho.",
    outcome: "Menos trabalho manual e processos mais consistentes.",
    category: "Automação",
    icon: Clock,
  },
  {
    id: "4",
    title: "Integrações com Pagamentos",
    description: "Integração de APIs, gateways e métodos de pagamento, de acordo com a disponibilidade dos fornecedores e os requisitos do projeto.",
    outcome: "Experiências de pagamento mais simples e operações melhor integradas.",
    category: "Pagamentos",
    icon: Shield,
  },
  {
    id: "5",
    title: "Consultoria e Estratégia Digital",
    description: "Apoio na escolha de ferramentas, arquitetura, prioridades e processos para a transformação digital.",
    outcome: "Um roteiro tecnológico alinhado com os objetivos e o orçamento do negócio.",
    category: "Consultoria",
    icon: Target,
  },
  {
    id: "6",
    title: "Projetos Tecnológicos e MVP",
    description: "Desenvolvimento de protótipos e produtos digitais, desde a validação da ideia até à evolução da solução.",
    outcome: "Projetos estruturados para testar, aprender e crescer de forma sustentável.",
    category: "Inovação",
    icon: TrendingUp,
  },
  {
    id: "7",
    title: "Gamificação e Experiências Digitais",
    description: "Experiências interativas que podem apoiar participação, aprendizagem e relacionamento com clientes.",
    outcome: "Interações mais envolventes e alinhadas com os objetivos do produto.",
    category: "Experiência digital",
    icon: Palette,
  },
  {
    id: "8",
    title: "Infraestrutura e Migração para a Nuvem",
    description: "Planeamento de alojamento, migração e configuração de serviços cloud com atenção à segurança e aos custos.",
    outcome: "Infraestrutura organizada, monitorizada e preparada para evoluir.",
    category: "Cloud",
    icon: Globe,
  },
];

export function SolutionsSection() {
  return (
    <section id="services" className="section-pad bg-[#10152d] text-white">
      <div className="container">
        <Reveal className="section-heading max-w-3xl mb-16">
          <p className="section-kicker section-kicker-light">03 / SERVIÇOS DIGITAIS</p>
          <h2 className="section-title section-title-light mt-4">Tecnologia aplicada<br /><span>aos seus objetivos.</span></h2>
          <p className="section-lead section-lead-light">
            Desenvolvimento web, plataformas online e automação para empresas e empreendedores em Angola.
          </p>
        </Reveal>

        <Reveal className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <article
                key={solution.id}
                className="service-card rounded-xl border border-white/10 bg-white/10 p-6 hover:bg-white/15 hover:transition-colors"
              >
                <div className="flex items-start justify-between">
                  <span className="service-number text-xs font-semibold text-[#00d9ff] uppercase tracking-wider">
                    {solution.category}
                  </span>
                  <Icon className="h-5 w-5 text-[#00d9ff]" aria-hidden="true" />
                </div>
                <h3 className="mt-8 font-semibold text-white">{solution.title}</h3>
                <p className="mt-2 text-sm text-white/70">{solution.description}</p>
                <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-5 text-white/60">
                  {solution.outcome}
                </p>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
