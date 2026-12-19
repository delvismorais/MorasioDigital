import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ExternalLink, Zap, Globe, Target, Shield, Clock, Users, TrendingUp, Palette } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface SolutionCard {
  id: string;
  title: string;
  description: string;
  outcome: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  externalUrl?: string;
}

const solutions: SolutionCard[] = [
  {
    id: "1",
    title: "Criação de Sites Profissionais",
    description: "Websites modernos, responsivos e otimizados para conversão, com design exclusivo e experiência de usuário impecável.",
    outcome: "Landing pages que convertem visitantes em clientes em até 3x mais.",
    category: "Digital",
    icon: Zap,
    externalUrl: "https://morasio.online/solutions/websites"
  },
  {
    id: "2",
    title: "Plataformas Web Personalizadas",
    description: "Sistemas e portais corporativos sob medida, integrando funcionalidades complexas com interfaces intuitivas.",
    outcome: "Operações otimizadas em 40% e redução de custos operacionais.",
    category: "Web",
    icon: Globe,
    externalUrl: "https://morasio.online/solutions/platforms"
  },
  {
    id: "3",
    title: "Automação de Processos",
    description: "Workflow inteligente com WhatsApp, IA, formulários e automações que eliminam tarefas manuais repetitivas.",
    outcome: "70% de redução no tempo gasto em processos administrativos.",
    category: "Automação",
    icon: Clock,
    externalUrl: "https://morasio.online/solutions/automation"
  },
  {
    id: "4",
    title: "Integrações com Pagamentos",
    description: "APIs, gateways de pagamento e sistemas integrados seguros para transações digitais sem atrito.",
    outcome: "Taxa de abandono de carrinho reduzida em 65% e aprovação de pagamentos em tempo real.",
    category: "Pagamentos",
    icon: Shield,
    externalUrl: "https://morasio.online/solutions/payments"
  },
  {
    id: "5",
    title: "Consultoria Digital",
    description: "Estratégia e transformação digital para sua empresa, alinhando tecnologia aos seus objetivos de negócio.",
    outcome: "Roteiro tecnológico claro e aumento de 30% em eficiência operacional no primeiro ano.",
    category: "Estratégia",
    icon: Target,
    externalUrl: "https://morasio.online/solutions/consulting"
  },
  {
    id: "6",
    title: "Projetos Tecnológicos",
    description: "Soluções inovadoras e sob medida para desafios complexos, desde MVP até escala enterprise.",
    outcome: "Produtos lançados em 50% menos tempo e com qualidade técnica superior.",
    category: "Inovação",
    icon: TrendingUp,
    externalUrl: "https://morasio.online/solutions/projects"
  },
  {
    id: "7",
    title: "Engajamento através de Gamificação",
    description: "Sistemas de engajamento com mecânicas de jogo que motivam colaboradores e clientes.",
    outcome: "Participação aumentada em 200% e fidelização de clientes premium.",
    category: "Engajamento",
    icon: Palette,
    externalUrl: "https://morasio.online/solutions/gamification"
  },
  {
    id: "8",
    title: "Migração para a Nuvem",
    description: "Planejamento e execução de migração para plataformas cloud seguras, escaláveis e de baixo custo.",
    outcome: "Operações na nuvem com 40% de economia de custos e alta disponibilidade.",
    category: "Cloud",
    icon: Target,
    externalUrl: "https://morasio.online/solutions/cloud"
  },
];

export function SolutionsSection() {
  return (
    <section id="services" className="section-pad bg-[#10152d] text-white">
      <div className="container">
        <Reveal className="section-heading max-w-3xl mb-16">
          <p className="section-kicker section-kicker-light">03 / SOLUÇÕES DIGITAIS</p>
          <h2 className="section-title section-title-light mt-4">Construímos o que<br /><span>vem a seguir.</span></h2>
          <p className="section-lead section-lead-light">Soluções completas para transformação digital.</p>
        </Reveal>
        <Reveal className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <article
                key={solution.id}
                className="service-card rounded-xl border border-white/10 bg-white/10 p-6 hover:bg-white/15 hover:transition-colors"
              >
                <div className="flex items-start justify-between">
                  <span className="service-number text-xs font-semibold text-[#00d9ff] uppercase tracking-wider">{solution.id}</span>
                  <Icon className="h-5 w-5 text-[#00d9ff] group-hover:text-[#7c3aed] transition-colors" />
                </div>
                <h3 className="mt-2 font-semibold text-white">{solution.title}</h3>
                <p className="mt-2 text-sm text-white/60 line-clamp-2">{solution.description}</p>
                <div className="mt-4 flex items-center gap-2 text-xs text-white/40">
                  <span className="flex items-center gap-1">
                    <Icon className="h-3 w-3" />
                    {solution.outcome}
                  </span>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}