import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Zap, Globe, Link, Smartphone, CreditCard, Users } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface EcosystemProduct {
  id: string;
  name: string;
  description: string;
  subdomain: string;
  status: "online" | "offline" | "maintenance";
  icon: React.ComponentType<{ className?: string }>;
}

const ecosystemProducts: EcosystemProduct[] = [
  {
    id: "1",
    name: "MORASIO RECHARGAS",
    description: "Plataforma especializada em recargas de jogos online e créditos digitais",
    subdomain: "recargas.morasio.online",
    status: "online",
    icon: Zap
  },
  {
    id: "2",
    name: "MORASIO SHOP",
    description: "E-commerce de cursos online, produtos digitais e certificados",
    subdomain: "loja.morasio.online",
    status: "online",
    icon: Globe
  },
  {
    id: "3",
    name: "MORASIO CONNECT",
    description: "Soluções de integração, automação de processos e mensageria SMS",
    subdomain: "connect.morasio.online",
    status: "online",
    icon: Link
  },
  {
    id: "4",
    name: "MORASIO ONE",
    description: "Plataforma unificada de gestão empresarial e soluções corporativas",
    subdomain: "one.morasio.online",
    status: "online",
    icon: Users
  },
  {
    id: "5",
    name: "AndAqui",
    description: "Plataforma de mobilidade urbana e transporte inteligente em Angola",
    subdomain: "andaqui.morasio.online",
    status: "online",
    icon: Smartphone
  },
  {
    id: "6",
    name: "MORAISPAY",
    description: "Gateway de pagamentos digitais e serviços financeiros inovadores",
    subdomain: "pay.morasio.online",
    status: "online",
    icon: CreditCard
  },
];

function getStatusColor(status: string) {
  switch (status) {
    case "online":
      return "bg-green-100 text-green-800 border-green-200";
    case "maintenance":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    default:
      return "bg-red-100 text-red-800 border-red-200";
  }
}

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="section-pad bg-[#f5f7fb]">
      <div className="container">
        <Reveal className="section-heading max-w-3xl mb-16">
          <p className="section-kicker">02 / ECOSISTEMA DIGITAL</p>
          <h2 className="section-title mt-4">Um ecossistema.<br /><span>Seis soluções conectadas.</span></h2>
          <p className="section-lead">Plataformas especializadas que se integram para transformar negócios e experiências digitais.</p>
        </Reveal>
        <Reveal className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {ecosystemProducts.map((product) => (
            <article
              key={product.id}
              className="eco-card group relative overflow-hidden rounded-2xl border border-white/10 bg-white/10 p-6 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-xl hover:border-white/20"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10152d] to-[#1a1f3a] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <product.icon className="w-6 h-6 text-[#00d9ff]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[#10152d] mb-1">{product.name}</h3>
                  <p className="text-sm text-slate-600 line-clamp-2">{product.description}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Badge variant="secondary" className={`${getStatusColor(product.status)} text-xs font-medium`}>
                  {product.status}
                </Badge>
                <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-[#00d9ff] transition-colors" />
                <a
                  href={`https://${product.subdomain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline font-medium"
                >
                  {product.subdomain}
                </a>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}