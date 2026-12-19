import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Sobre', href: '#about' },
  { label: 'Plataformas', href: '#ecosystem' },
  { label: 'Serviços', href: '#services' },
  { label: 'Contactos', href: '#contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
      <div className="container flex h-[88px] items-center justify-between">
        <a className="brand-lockup" href="/" aria-label="Morásio Digital, página inicial">
          <span className="brand-mark">
            <img src="/images/logo.png" alt="" width="72" height="72" fetchPriority="high" />
          </span>
          <span>
            <strong>Morásio Digital</strong>
            <small>Tecnologia e Serviços</small>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a key={link.href} className="nav-link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            className="header-cta rounded-full"
            onClick={() => window.open('https://wa.me/244973929712', '_blank', 'noopener,noreferrer')}
          >
            WhatsApp <ArrowUpRight className="ml-1 h-4 w-4" />
          </Button>
        </div>

        <button
          type="button"
          className="mobile-menu-button md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMenuOpen && (
        <nav id="mobile-navigation" className="mobile-nav md:hidden" aria-label="Navegação móvel">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <Button
            className="header-cta mt-2 w-full rounded-full"
            onClick={() => {
              window.open('https://wa.me/244973929712', '_blank', 'noopener,noreferrer');
              setIsMenuOpen(false);
            }}
          >
            Falar no WhatsApp <ArrowUpRight className="ml-1 h-4 w-4" />
          </Button>
        </nav>
      )}
    </header>
  );
}
