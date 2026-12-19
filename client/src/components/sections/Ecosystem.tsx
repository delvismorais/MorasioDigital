import type { ComponentType } from "react";
import { ExternalLink, Zap, Globe, Link, Smartphone, CreditCard, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/Reveal";

interface DemoLink {
  label: string;
  url: string;
}

interface EcosystemProduct {
  id: string;
  name: string;
  description: string;
  status: "online" | "development" | "planning";
  demoLinks: DemoLink[];
  icon: ComponentType<{ className?: string }>;
}

const ecosystemProducts: EcosystemProduct[] = [
  {
    id: "md-recargas",
    name: "MD RECARGAS",
    description: "Plataforma de venda de recargas de jogos e produtos digitais, com foco no mercado angolano.",
    status: "online",
    demoLinks: [
      { label: "Abrir plataforma", url: "https://recargas.morasio.online" },
    ],
    icon: Zap,
  },
  {
    id: "morasio-shop",
    name: "MORÁSIO SHOP",
    description: "Plataforma de formação e comércio digital, com cursos online e conteúdos de aprendizagem.",
    status: "development",
    demoLinks: [
      { label: "Ver demonstração", url: "https://cursos.morasio.shop" },
    ],
    icon: Globe,
  },
  {
    id: "morasio-connect",
    name: "MORASIO CONNECT",
    description: "Soluções de comunicação digital com foco em SMS, APIs e integrações para empresas e programadores.",
    status: "development",
    demoLinks: [
      { label: "Demo Connect", url: "https://connect.morasio.online" },
      { label: "Demo SMS", url: "https://sms.morasio.online" },
    ],
    icon: Link,
  },
  {
    id: "morasio-one",
    name: "MORASIO ONE",
    description: "Soluções para lojas online, gestão de encomendas, subscrições e automação de pequenos negócios.",
    status: "development",
    demoLinks: [
      { label: "Ver demonstração", url: "https://one.morasio.online" },
    ],
    icon: Users,
  },
  {
    id: "andaqui",
    name: "AndAqui",
    description: "Projeto de mobilidade urbana para descobrir locais e trajetos de táxis e candongueiros em Luanda.",
    status: "development",
    demoLinks: [
      { label: "Ver demonstração", url: "https://app.morasio.online" },
    ],
    icon: Smartphone,
  },
  {
    id: "moraispay",
    name: "MORAISPAY",
    description: "Plataforma em planeamento para operações e gestão de saldos digitais, com o Kwanza (AOA) como moeda principal.",
    status: "planning",
    demoLinks: [
      { label: "Ver demonstração", url: "https://pay.morasio.online" },
    ],
    icon: CreditCard,
  },
];

function getStatusLabel(status: EcosystemProduct["status"]) {
  switch (status) {
    case "online":
      return "Disponível";
    case "development":
      return "Em desenvolvimento";
    default:
      return "Em planeamento";
  }
}

function getStatusColor(status: EcosystemProduct["status"]) {
  switch (status) {
    case "online":
      return "bg-green-100 text-green-800 border-green-200";
    case "development":
      return "bg-amber-100 text-amber-800 border-amber-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="section-pad bg-[#f5f7fb]">
      <div className="container">
        <Reveal className="section-heading max-w-3xl mb-16">
          <p className="section-kicker">02 / ECOSSISTEMA DIGITAL</p>
          <h2 className="section-title mt-4">Um ecossistema.<br /><span>Várias soluções digitais.</span></h2>
          <p className="section-lead">
            Explore as plataformas da Morásio Digital. Cada projeto apresenta o seu estado atual e uma demonstração para conhecer a experiência, mesmo quando ainda está em desenvolvimento.
          </p>
        </Reveal>

        <Reveal className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {ecosystemProducts.map((product) => (
            <article
              key={product.id}
              className="eco-card group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10152d] to-[#1a1f3a] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <product.icon className="w-6 h-6 text-[#00d9ff]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[#10152d] mb-1">{product.name}</h3>
                  <p className="text-sm text-slate-600">{product.description}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className={`${getStatusColor(product.status)} text-xs font-medium`}>
                  {getStatusLabel(product.status)}
                </Badge>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {product.demoLinks.map((demo) => (
                  <a
                    key={demo.url}
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${demo.label} de ${product.name} (abre num novo separador)`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#263b7a] underline decoration-cyan-400 decoration-2 underline-offset-4 hover:text-[#087e9b]"
                  >
                    {demo.label}
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
