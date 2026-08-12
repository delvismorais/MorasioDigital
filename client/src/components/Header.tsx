import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Sobre', href: '#about' },
  { label: 'Plataformas', href: '#platforms' },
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

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
      <div className="container flex h-[76px] items-center justify-between">
        <button className="brand-lockup" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Voltar ao início">
          <span className="brand-mark"><img src="/images/logo.png" alt="" /></span>
          <span><strong>Morário Digital</strong><small>Tecnologia Premium</small></span>
        </button>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {navLinks.map((link) => <button key={link.href} className="nav-link" onClick={() => scrollToSection(link.href)}>{link.label}</button>)}
        </nav>
        <div className="hidden md:block"><Button className="header-cta rounded-full" onClick={() => window.open('https://wa.me/244973929712', '_blank', 'noopener,noreferrer')}>WhatsApp <ArrowUpRight className="ml-1 h-4 w-4" /></Button></div>
        <button className="mobile-menu-button md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={isMenuOpen}>{isMenuOpen ? <X /> : <Menu />}</button>
      </div>
      {isMenuOpen && <nav className="mobile-nav md:hidden" aria-label="Navegação móvel">{navLinks.map((link) => <button key={link.href} onClick={() => scrollToSection(link.href)}>{link.label}</button>)}<Button className="header-cta mt-2 w-full rounded-full" onClick={() => { window.open('https://wa.me/244973929712', '_blank', 'noopener,noreferrer'); setIsMenuOpen(false); }}>Falar no WhatsApp <ArrowUpRight className="ml-1 h-4 w-4" /></Button></nav>}
    </header>
  );
}
