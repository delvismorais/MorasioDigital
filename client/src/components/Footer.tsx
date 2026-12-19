import { Github, Linkedin, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top"><div className="footer-brand"><div className="brand-lockup"><span className="brand-mark"><img src="/images/logo.png" alt="" /></span><span><strong>Morário Digital</strong><small>Tecnologia Premium</small></span></div><p>Soluções digitais, plataformas online e serviços inteligentes em um único ecossistema.</p><span className="footer-nif">NIF: 5002678500</span></div><div><h4>Plataformas</h4><a href="https://recargas.morasio.online" target="_blank" rel="noopener noreferrer">MD Recargas <ArrowUpRight /></a><a href="https://loja.morasio.online" target="_blank" rel="noopener noreferrer">Morásio Shop <ArrowUpRight /></a><a href="#services">Serviços Digitais <ArrowUpRight /></a></div><div><h4>Serviços</h4><a href="#services">Criação de Sites</a><a href="#services">Plataformas Web</a><a href="#services">Automação Digital</a><a href="#services">Consultoria Tech</a></div><div><h4>Contactos</h4><a href="tel:+244973929712"><Phone /> +244 973 929 712</a><a href="tel:+244973929713"><Phone /> +244 973 929 713</a><a href="mailto:morasiodigital@gmail.com"><Mail /> morasiodigital@gmail.com</a><span className="footer-location"><MapPin /> Angola · Visão internacional</span></div></div>
        <div className="footer-ceo">
          <div className="glass-card border border-white/10 bg-white/10 rounded-xl p-6 text-center">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-[#10152d] to-[#1a1f3a] mx-auto mb-4 flex items-center justify-center border-2 border-white/15">
              <img src="https://delvisfolio-ka5a62ww.manus.space/favicon.png" alt="Delvis de Morais" className="w-full h-full object-cover" />
            </div>
            <h3 className="font-semibold text-[#10152d] mb-1">Delvis de Morais</h3>
            <p className="text-sm text-slate-600 mb-4">CEO & Fundador</p>
            <div className="flex gap-2 justify-center">
              <a
                href="https://www.linkedin.com/in/delvisdemorais/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-primary hover:underline"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom"><span>© {currentYear} Morário Digital – Todos os direitos reservados</span><span>Morásio Digital - Comércio e Serviço (SU), Lda</span><div className="footer-social"><a href="https://www.linkedin.com/in/delvisdemorais/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a></div></div>
      </div>
    </footer>
  );
}