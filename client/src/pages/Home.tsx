import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Reveal } from '@/components/Reveal';
import { EcosystemSection } from '@/components/sections/Ecosystem';
import { SolutionsSection } from '@/components/sections/Solutions';
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUs';
import { ProcessSection } from '@/components/sections/Process';
import { CTASection } from '@/components/sections/CTA';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Zap,
} from 'lucide-react';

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
        {/* 1. HERO */}
        <section className="hero-section relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="hero-grid absolute inset-0 -z-20" />
          <div className="hero-orb hero-orb-cyan absolute -left-40 top-28 -z-10" />
          <div className="hero-orb hero-orb-violet absolute -right-52 bottom-0 -z-10" />
          <div className="container relative">
            <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-20">
              <Reveal className="max-w-2xl">
                <div className="eyebrow mb-7"><span className="eyebrow-dot" /> MORÁSIO DIGITAL · ANGOLA <span className="eyebrow-line" /></div>
                <h1 className="display-title">Desenvolvimento digital em <span>Angola.</span></h1>
                <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 md:text-xl">Criamos websites profissionais, plataformas web, lojas online e automações para empresas e pessoas em Angola, com foco em Luanda.</p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button className="btn-primary h-14 rounded-full px-7" onClick={() => openExternal('https://recargas.morasio.online')}>Recargas de Jogos <ArrowRight className="ml-2 h-4 w-4" /></Button>
                  <Button variant="outline" className="btn-outline h-14 rounded-full px-7" onClick={() => document.querySelector('#ecosystem')?.scrollIntoView({ behavior: 'smooth' })}>Explorar plataformas <ExternalLink className="ml-2 h-4 w-4" /></Button>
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

        {/* Ticker */}
        <div className="ticker"><div className="ticker-track"><span>INOVAÇÃO</span><b>✳</b><span>TECNOLOGIA</span><b>✳</b><span>QUALIDADE</span><b>✳</b><span>TRANSFORMAÇÃO DIGITAL</span><b>✳</b><span>INOVAÇÃO</span><b>✳</b><span>TECNOLOGIA</span></div></div>

        {/* 2. ABOUT */}
        <section id="about" className="section-pad bg-white">
          <div className="container"><div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-24"><Reveal><p className="section-kicker">01 / SOBRE A EMPRESA</p><h2 className="section-title mt-4">Tecnologia com<br /><span>propósito real.</span></h2><a href="#contact" className="inline-flex items-center gap-2 pt-8 text-sm font-bold text-[#10152d] underline decoration-cyan-400 decoration-2 underline-offset-8">Fale com a nossa equipa <ArrowRight className="h-4 w-4" /></a></Reveal><Reveal className="space-y-6 text-lg leading-8 text-slate-600"><p>A <strong className="text-[#10152d]">Morásio Digital</strong> é uma empresa angolana de tecnologia dedicada ao desenvolvimento de websites, plataformas web, comércio eletrónico, automação e prestação de serviços digitais.</p><p>Com atuação principal em Luanda e foco no mercado angolano, desenvolvemos produtos próprios e soluções para outras empresas. O nosso ecossistema reúne projetos de comércio digital, comunicação, gestão e mobilidade urbana.</p><p>Trabalhamos com <strong className="text-cyan-600">inovação prática</strong>, <strong className="text-violet-600">qualidade</strong> técnica e <strong className="text-pink-600">transparência</strong>, procurando entregar soluções úteis, seguras e sustentáveis.</p></Reveal></div></div>
        </section>

        {/* 4. SOLUTIONS */}
        <SolutionsSection />

        {/* 5. ECOSYSTEM */}
        <EcosystemSection />

        {/* 6. WHY CHOOSE US */}
        <WhyChooseUsSection />

        {/* 7. PROCESS */}
        <ProcessSection />

        {/* 8. CTA */}
        <CTASection />

        {/* 9. VALUES */}
        <section id="values" className="section-pad bg-[#f5f7fb]">
          <div className="container"><div className="grid gap-14 lg:grid-cols-[.75fr_1.25fr] lg:gap-24"><Reveal><p className="section-kicker">04 / O QUE NOS MOVE</p><h2 className="section-title mt-4">Missão, visão<br />e <span>valores.</span></h2><p className="mt-7 max-w-md leading-7 text-slate-600">Facilitar o acesso à tecnologia e aos serviços digitais através de soluções modernas, práticas e seguras.</p></Reveal><Reveal><div className="values-list">{values.map((value, index) => { const Icon = value.icon; return <button key={value.label} onClick={() => setActiveValue(index)} className={`value-row ${activeValue === index ? 'is-active' : ''}`}><span className="value-icon"><Icon /></span><span className="value-copy"><strong>{value.label}</strong><small>{value.description}</small></span><ArrowRight className="value-arrow" /></button>; })}</div><div className="mt-8 grid gap-5 sm:grid-cols-2"><div className="mini-statement"><span>VISÃO</span><p>Ser referência em soluções digitais e plataformas online em Angola e além.</p></div><div className="mini-statement"><span>COMPROMISSO</span><p>Transformar a forma como pessoas e negócios interagem com tecnologia.</p></div></div></Reveal></div></div>
        </section>

        {/* LEADERSHIP / CEO */}
        <section className="section-pad bg-white">
          <div className="container"><div className="leader-card"><Reveal><p className="section-kicker section-kicker-light">05 / LIDERANÇA</p><h2 className="section-title section-title-light mt-4">Pessoas por trás<br />da <span>visão.</span></h2></Reveal><Reveal className="leader-profile"><div className="leader-avatar"><img src="https://delvisfolio-ka5a62ww.manus.space/favicon.png" alt="Delvis de Morais" /></div><div><p className="text-sm font-bold uppercase tracking-[.18em] text-cyan-300">CEO & Fundador</p><h3>Delvis de Morais</h3><p>Empreendedor digital apaixonado por inovação e transformação tecnológica. Fundador da Morásio Digital, dedicado a criar soluções que conectam pessoas e negócios através da tecnologia.</p><a href="https://www.linkedin.com/in/delvisdemorais/" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-bold text-white underline decoration-cyan-300 underline-offset-8">Ver LinkedIn <Linkedin className="h-4 w-4" /></a></div></Reveal></div></div>
        </section>

        {/* 10. CONTACT */}
        <section id="contact" className="contact-section section-pad">
          <div className="container"><div className="grid items-end gap-12 lg:grid-cols-[1fr_.8fr]"><Reveal><p className="section-kicker section-kicker-light">06 / CONTACTOS</p><h2 className="section-title section-title-light mt-4">Vamos criar algo<br /><span>transformador?</span></h2><p className="mt-7 max-w-lg text-lg leading-8 text-white/70">Estamos prontos para ajudar com suas necessidades digitais.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button className="btn-contact h-14 rounded-full px-7" onClick={() => openExternal('https://wa.me/244973929712')}><MessageCircle className="mr-2 h-4 w-4" /> Falar no WhatsApp</Button><Button variant="outline" className="btn-contact-outline h-14 rounded-full px-7" onClick={() => window.location.href = 'mailto:morasiodigital@gmail.com'}><Mail className="mr-2 h-4 w-4" /> Enviar E-mail</Button></div></Reveal><Reveal className="contact-details"><a href="tel:+244973929712"><Phone /> +244 973 929 712</a><a href="tel:+244973929713"><Phone /> +244 973 929 713</a><a href="mailto:morasiodigital@gmail.com"><Mail /> morasiodigital@gmail.com</a><a href="mailto:email.morasio@gmail.com"><Mail /> email.morasio@gmail.com</a></Reveal></div></div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

