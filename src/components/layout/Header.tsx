import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTACT, NAV_ITEMS, getWhatsAppUrl } from '../../data/siteContent';
import { asset } from '../../utils/asset';
import './Header.css';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <Link to="/" className="site-header__brand" aria-label="Com4 Data Center — Página inicial">
            <img
              src={asset('assets/brand/com4-cinza.webp')}
              alt="COM4 Data Center"
              className="site-header__logo"
              width={92}
              height={32}
            />
            <span className="site-header__divider" aria-hidden="true" />
            <span className="site-header__tag">DATA CENTER</span>
          </Link>

          <nav className="site-header__nav" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `site-header__link ${isActive ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--sm site-header__cta"
            >
              <span>Fale com um especialista</span>
              <ArrowUpRight size={15} className="btn-arrow-ur" aria-hidden="true" />
            </a>

            <button
              type="button"
              className="site-header__menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__backdrop" onClick={() => setMenuOpen(false)} />
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__head">
            <span className="mono-label mono-label--dark">NAVEGAÇÃO</span>
            <button
              type="button"
              className="site-header__menu-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="mobile-drawer__links" aria-label="Menu mobile">
            <NavLink to="/" end className="mobile-drawer__link">
              <span className="mono-label mono-label--muted tabular">00</span>
              <span>Início</span>
            </NavLink>
            {NAV_ITEMS.map((item, idx) => (
              <NavLink key={item.to} to={item.to} className="mobile-drawer__link">
                <span className="mono-label mono-label--muted tabular">0{idx + 1}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="mobile-drawer__footer">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--lg"
              style={{ width: '100%' }}
            >
              <span>Solicitar diagnóstico</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="mobile-drawer__meta tabular">
              <span>{CONTACT.phoneMain}</span>
              <span>·</span>
              <span>{CONTACT.email}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
