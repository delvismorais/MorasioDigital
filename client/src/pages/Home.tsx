import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useIntersectionAnimation } from '@/hooks/useIntersectionAnimation';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Globe2,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useIntersectionAnimation();
  return <div ref={ref} className={`fade-in-on-scroll ${className}`}>{children}</div>;
}

const services = [
  { icon: Code2, number: '01', title: 'Criação de Sites Profissionais', description: 'Websites modernos, responsivos e otimizados para conversão' },
  { icon: Globe2, number: '02', title: 'Plataformas Web Personalizadas', description: 'Soluções sob medida para seus negócios digitais' },
  { icon: Workflow, number: '03', title: 'Automação de Processos', description: 'WhatsApp, IA, formulários e workflows inteligentes' },
  { icon: Cpu, number: '04', title: 'Integrações com Pagamentos', description: 'APIs, gateways de pagamento e sistemas integrados' },
  { icon: Target, number: '05', title: 'Consultoria Digital', description: 'Estratégia e transformação digital para sua empresa' },
  { icon: Rocket, number: '06', title: 'Projetos Tecnológicos', description: 'Soluções inovadoras e sob medida para desafios complexos' },
];

const values = [
  { icon: Sparkles, label: 'Inovação', description: 'Sempre buscando novas soluções' },
  { icon: ShieldCheck, label: 'Transparência', description: 'Comunicação clara e honesta' },
  { icon: CheckCircle2, label: 'Qualidade', description: 'Excelência em cada projeto' },
  { icon: Target, label: 'Compromisso', description: 'Dedicados ao seu sucesso' },
];

function openExternal(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export default function Home() {
  const [activeValue, setActiveValue] = useState(0);

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#10152d] overflow-hidden">
      <Header />

      <main>
        <section className="hero-section relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="hero-grid absolute inset-0 -z-20" />
          <div className="hero-orb hero-orb-cyan absolute -left-40 top-28 -z-10" />
          <div className="hero-orb hero-orb-violet absolute -right-52 bottom-0 -z-10" />
          <div className="container relative">
            <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-20">
              <Reveal className="max-w-2xl">
                <div className="eyebrow mb-7"><span className="eyebrow-dot" /> Tecnologia Premium <span className="eyebrow-line" /></div>
                <h1 className="display-title">Tecnologia que <span>conecta</span> soluções.</h1>
                <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 md:text-xl">Soluções digitais premium, plataformas online inovadoras e serviços inteligentes em um único ecossistema transformador.</p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button className="btn-primary h-14 rounded-full px-7" onClick={() => openExternal('https://recargas.morasio.shop')}>Recargas de Jogos <ArrowRight className="ml-2 h-4 w-4" /></Button>
                  <Button variant="outline" className="btn-outline h-14 rounded-full px-7" onClick={() => openExternal('https://cursos.morasio.shop')}>Cursos Online <ExternalLink className="ml-2 h-4 w-4" /></Button>
                </div>
                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold text-slate-500">
                  <span className="flex items-center gap-2"><Check className="h-4 w-4 text-cyan-500" /> Rápido e seguro</span>
                  <span className="flex items-center gap-2"><Check className="h-4 w-4 text-cyan-500" /> Suporte via WhatsApp</span>
                </div>
              </Reveal>

              <Reveal className="relative mx-auto w-full max-w-xl lg:mr-0">
                <div className="hero-visual-shell">
                  <div className="hero-visual-topline"><span>MD / ECOSSISTEMA DIGITAL</span><span className="live-dot">● AO VIVO</span></div>
                  <div className="hero-visual-body">
                    <div className="hero-visual-copy"><span className="hero-index">01</span><h2>Ideias que<br /><em>ganham vida.</em></h2><p>Do conceito à experiência digital.</p></div>
                    <div className="hero-visual-art"><div className="art-ring ring-one" /><div className="art-ring ring-two" /><div className="art-core"><Zap className="h-9 w-9" /></div><div className="art-node node-one" /><div className="art-node node-two" /><div className="art-node node-three" /></div>
                  </div>
                  <div className="hero-visual-footer"><span>ANGOLA · VISÃO INTERNACIONAL</span><ArrowDownRight className="h-5 w-5" /></div>
                </div>
                <div className="floating-card floating-card-one"><span className="floating-icon"><Users className="h-4 w-4" /></span><span><strong>Ecossistema</strong><small>soluções conectadas</small></span></div>
                <div className="floating-card floating-card-two"><span className="signal-bars"><i /><i /><i /></span><span><strong>Digital first</strong><small>feito para evoluir</small></span></div>
              </Reveal>
            </div>
          </div>
        </section>

        <div className="ticker"><div className="ticker-track"><span>INOVAÇÃO</span><b>✳</b><span>TECNOLOGIA</span><b>✳</b><span>QUALIDADE</span><b>✳</b><span>TRANSFORMAÇÃO DIGITAL</span><b>✳</b><span>INOVAÇÃO</span><b>✳</b><span>TECNOLOGIA</span></div></div>

        <section id="about" className="section-pad bg-white">
          <div className="container"><div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-24"><Reveal><p className="section-kicker">01 / SOBRE A EMPRESA</p><h2 className="section-title mt-4">Tecnologia com<br /><span>propósito real.</span></h2><a href="#contact" className="inline-flex items-center gap-2 pt-8 text-sm font-bold text-[#10152d] underline decoration-cyan-400 decoration-2 underline-offset-8">Fale com a nossa equipa <ArrowRight className="h-4 w-4" /></a></Reveal><Reveal className="space-y-6 text-lg leading-8 text-slate-600"><p>A <strong className="text-[#10152d]">Morário Digital</strong> é uma empresa focada em inovação digital, criação de plataformas online, venda de produtos diversos, automações, serviços tecnológicos e soluções práticas para pessoas, itens gamers e negócios gerais.</p><p>Somos a empresa mãe de vários projetos digitais, centralizando soluções de tecnologia que conectam pessoas, negócios e oportunidades. Com atuação em Angola e visão internacional, trabalhamos para posicionar-nos como referência em soluções digitais.</p><p>Nosso compromisso é com a <strong className="text-cyan-600">inovação contínua</strong>, <strong className="text-violet-600">qualidade</strong> em cada projeto e <strong className="text-pink-600">confiança</strong> nas relações com clientes e parceiros.</p></Reveal></div></div>
        </section>

        <section id="platforms" className="section-pad platforms-section"><div className="container"><Reveal className="section-heading"><p className="section-kicker">02 / NOSSAS PLATAFORMAS</p><h2 className="section-title mt-4">Um ecossistema.<br /><span>Várias possibilidades.</span></h2><p className="section-lead">Ecossistema completo de soluções digitais.</p></Reveal><div className="mt-14 grid gap-6 lg:grid-cols-2"><Reveal><article className="platform-card platform-card-cyan"><div className="platform-card-header"><span className="platform-number">01</span><Zap className="h-6 w-6" /></div><h3>MD Recargas</h3><p>Plataforma especializada em recargas de jogos online</p><ul><li><CheckCircle2 /> Rápido e seguro</li><li><CheckCircle2 /> Suporte via WhatsApp</li><li><CheckCircle2 /> Pagamentos locais e acessíveis</li></ul><Button className="platform-button" onClick={() => openExternal('https://recargas.morasio.shop')}>Acessar Plataforma <ArrowRight className="ml-2 h-4 w-4" /></Button></article></Reveal><Reveal><article className="platform-card platform-card-violet"><div className="platform-card-header"><span className="platform-number">02</span><Globe2 className="h-6 w-6" /></div><h3>Morásio Shop</h3><p>Cursos online Com Certificados</p><ul><li><CheckCircle2 /> Ambiente moderno e seguro</li><li><CheckCircle2 /> Facilidade de acesso</li><li><CheckCircle2 /> Cursos de Alta Qualidade</li></ul><Button className="platform-button" onClick={() => openExternal('https://cursos.morasio.shop')}>Ver os Cursos <ArrowRight className="ml-2 h-4 w-4" /></Button></article></Reveal></div></div></section>

        <section id="services" className="section-pad bg-[#10152d] text-white"><div className="container"><Reveal className="section-heading max-w-3xl"><p className="section-kicker section-kicker-light">03 / SERVIÇOS DIGITAIS</p><h2 className="section-title section-title-light mt-4">Construímos o que<br /><span>vem a seguir.</span></h2><p className="section-lead section-lead-light">Soluções completas para transformação digital.</p></Reveal><div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">{services.map((service) => { const Icon = service.icon; return <article key={service.number} className="service-card"><div className="flex items-start justify-between"><span className="service-number">{service.number}</span><Icon className="h-6 w-6 text-cyan-300" /></div><h3>{service.title}</h3><p>{service.description}</p><ArrowUpRightIcon /></article>; })}</div></div></section>

        <section id="values" className="section-pad bg-[#f5f7fb]"><div className="container"><div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr] lg:gap-24"><Reveal><p className="section-kicker">04 / O QUE NOS MOVE</p><h2 className="section-title mt-4">Missão, visão<br />e <span>valores.</span></h2><p className="mt-7 max-w-md leading-7 text-slate-600">Facilitar o acesso à tecnologia e aos serviços digitais através de soluções modernas, práticas e seguras.</p></Reveal><Reveal><div className="values-list">{values.map((value, index) => { const Icon = value.icon; return <button key={value.label} onClick={() => setActiveValue(index)} className={`value-row ${activeValue === index ? 'is-active' : ''}`}><span className="value-icon"><Icon /></span><span className="value-copy"><strong>{value.label}</strong><small>{value.description}</small></span><ArrowRight className="value-arrow" /></button>; })}</div><div className="mt-8 grid gap-5 sm:grid-cols-2"><div className="mini-statement"><span>VISÃO</span><p>Ser referência em soluções digitais e plataformas online em Angola e além.</p></div><div className="mini-statement"><span>COMPROMISSO</span><p>Transformar a forma como pessoas e negócios interagem com tecnologia.</p></div></div></Reveal></div></div></section>

        <section className="section-pad bg-white"><div className="container"><div className="leader-card"><Reveal><p className="section-kicker section-kicker-light">05 / LIDERANÇA</p><h2 className="section-title section-title-light mt-4">Pessoas por trás<br />da <span>visão.</span></h2></Reveal><Reveal className="leader-profile"><div className="leader-avatar"><img src="https://delvisfolio-ka5a62ww.manus.space/favicon.png" alt="Delvis de Morais" /></div><div><p className="text-sm font-bold uppercase tracking-[.18em] text-cyan-300">CEO & Fundador</p><h3>Delvis de Morais</h3><p>Empreendedor digital apaixonado por inovação e transformação tecnológica. Fundador da Morário Digital, dedicado a criar soluções que conectam pessoas e negócios através da tecnologia.</p><a href="https://www.linkedin.com/in/delvisdemorais/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-bold text-white underline decoration-cyan-300 underline-offset-8">Ver LinkedIn <Linkedin className="h-4 w-4" /></a></div></Reveal></div></div></section>

        <section id="contact" className="contact-section section-pad"><div className="container"><div className="grid items-end gap-12 lg:grid-cols-[1fr_.8fr]"><Reveal><p className="section-kicker section-kicker-light">06 / CONTACTOS</p><h2 className="section-title section-title-light mt-4">Vamos criar algo<br /><span>transformador?</span></h2><p className="mt-7 max-w-lg text-lg leading-8 text-white/70">Estamos prontos para ajudar com suas necessidades digitais.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button className="btn-contact h-14 rounded-full px-7" onClick={() => openExternal('https://wa.me/244973929712')}><MessageCircle className="mr-2 h-4 w-4" /> Falar no WhatsApp</Button><Button variant="outline" className="btn-contact-outline h-14 rounded-full px-7" onClick={() => window.location.href = 'mailto:morasiodigital@gmail.com'}><Mail className="mr-2 h-4 w-4" /> Enviar E-mail</Button></div></Reveal><Reveal className="contact-details"><a href="tel:+244973929712"><Phone /> +244 973 929 712</a><a href="tel:+244973929713"><Phone /> +244 973 929 713</a><a href="mailto:morasiodigital@gmail.com"><Mail /> morasiodigital@gmail.com</a><a href="mailto:email.morasio@gmail.com"><Mail /> email.morasio@gmail.com</a></Reveal></div></div></section>
      </main>
      <Footer />
    </div>
  );
}

function ArrowUpRightIcon() { return <ArrowDownRight className="service-arrow" />; }
