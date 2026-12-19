import { Github, Linkedin, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand-lockup" href="/" aria-label="Morásio Digital, página inicial">
              <span className="brand-mark">
                <img
                  src="/images/logont.png"
                  alt="Logótipo Morásio Digital"
                  width="104"
                  height="104"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span>
                <strong>Morásio Digital</strong>
                <small>Comércio e Serviço</small>
              </span>
            </a>
            <p>Desenvolvimento web, plataformas digitais, comércio online e automação para pessoas e negócios em Angola.</p>
            <span className="footer-nif">NIF: 5002678500</span>
          </div>

          <div>
            <h4>Plataformas</h4>
            <a href="https://recargas.morasio.online" target="_blank" rel="noopener noreferrer">
              MD Recargas <ArrowUpRight />
            </a>
            <a href="#ecosystem">Conhecer o ecossistema <ArrowUpRight /></a>
          </div>

          <div>
            <h4>Serviços</h4>
            <a href="#services">Criação de Websites</a>
            <a href="#services">Plataformas Web</a>
            <a href="#services">Automação Digital</a>
            <a href="#services">Consultoria Tecnológica</a>
          </div>

          <div>
            <h4>Contactos</h4>
            <a href="tel:+244973929712"><Phone /> +244 973 929 712</a>
            <a href="tel:+244973929713"><Phone /> +244 973 929 713</a>
            <a href="mailto:morasiodigital@gmail.com"><Mail /> morasiodigital@gmail.com</a>
            <span className="footer-location"><MapPin /> Angola · Luanda</span>
          </div>
        </div>

        <div className="footer-ceo">
          <div className="glass-card footer-founder-card border border-white/10 rounded-xl p-6 text-center">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-[#10152d] to-[#1a1f3a] mx-auto mb-4 flex items-center justify-center border-2 border-white/15">
              <img
                src="https://delvisfolio-ka5a62ww.manus.space/favicon.png"
                alt="Perfil de Delvis de Morais"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3 className="footer-founder-name font-semibold mb-1">Delvis de Morais</h3>
            <p className="footer-founder-role text-sm mb-4">CEO e Fundador</p>
            <div className="flex gap-2 justify-center">
              <a
                href="https://www.linkedin.com/in/delvisdemorais/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Delvis de Morais"
                className="text-primary hover:underline"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/delvismorais"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Delvis de Morais"
                className="text-primary hover:underline"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {currentYear} Morásio Digital · Todos os direitos reservados</span>
          <span>Morásio Digital · Comércio e Serviço</span>
          <div className="footer-social">
            <a href="https://www.linkedin.com/in/delvisdemorais/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Delvis de Morais">
              <Linkedin />
            </a>
            <a href="https://github.com/delvismorais/MorasioDigital" target="_blank" rel="noopener noreferrer" aria-label="Repositório da Morásio Digital no GitHub">
              <Github />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
