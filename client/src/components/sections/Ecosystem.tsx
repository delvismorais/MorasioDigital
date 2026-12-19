import type { ComponentType } from "react";
import { ExternalLink, Zap, Globe, Link, Smartphone, CreditCard, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/Reveal";

interface EcosystemProduct {
  id: string;
  name: string;
  description: string;
  subdomain: string;
  status: "online" | "development" | "planning";
  icon: ComponentType<{ className?: string }>;
}

const ecosystemProducts: EcosystemProduct[] = [
  {
    id: "md-recargas",
    name: "MD RECARGAS",
    description: "Plataforma de venda de recargas de jogos e produtos digitais, com foco no mercado angolano.",
    subdomain: "recargas.morasio.online",
    status: "online",
    icon: Zap,
  },
  {
    id: "morasio-shop",
    name: "MORÁSIO SHOP",
    description: "Iniciativa de comércio e formação digital, com produtos e conteúdos online.",
    subdomain: "loja.morasio.online",
    status: "development",
    icon: Globe,
  },
  {
    id: "morasio-connect",
    name: "MORASIO CONNECT",
    description: "Projeto de comunicação digital com foco em SMS, APIs e integrações para empresas e programadores.",
    subdomain: "connect.morasio.online",
    status: "development",
    icon: Link,
  },
  {
    id: "morasio-one",
    name: "MORASIO ONE",
    description: "Soluções para lojas online, gestão de encomendas, subscrições e automação de pequenos negócios.",
    subdomain: "one.morasio.online",
    status: "development",
    icon: Users,
  },
  {
    id: "andaqui",
    name: "AndAqui",
    description: "Projeto de mobilidade urbana para descobrir locais e trajetos de táxis e candongueiros em Luanda.",
    subdomain: "andaqui.morasio.online",
    status: "development",
    icon: Smartphone,
  },
  {
    id: "moraispay",
    name: "MORAISPAY",
    description: "Conceito de plataforma para operações e gestão de saldos digitais, com o Kwanza (AOA) como moeda principal.",
    subdomain: "pay.morasio.online",
    status: "planning",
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
            Conheça as plataformas e iniciativas da Morásio Digital, com o estado de disponibilidade de cada projeto indicado de forma transparente.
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

              <div className="mt-5 flex min-h-7 items-center gap-3">
                <Badge variant="secondary" className={`${getStatusColor(product.status)} text-xs font-medium`}>
                  {getStatusLabel(product.status)}
                </Badge>
                {product.status === "online" ? (
                  <>
                    <ExternalLink aria-hidden="true" className="h-4 w-4 text-slate-400" />
                    <a
                      href={`https://${product.subdomain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir ${product.name}`}
                      className="text-sm text-primary hover:underline font-medium"
                    >
                      Aceder à plataforma
                    </a>
                  </>
                ) : (
                  <span className="text-xs text-slate-500">Endereço de acesso ainda não publicado</span>
                )}
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
