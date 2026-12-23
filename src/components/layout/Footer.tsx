import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT, NAV_ITEMS, getWhatsAppUrl } from '../../data/siteContent';
import { asset } from '../../utils/asset';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer section-dark">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <Link to="/" aria-label="Com4 Data Center — Início">
              <img
                src={asset('assets/brand/com4-branco.svg')}
                alt="Com4 Data Center"
                className="site-footer__logo"
                width={126}
                height={52}
              />
            </Link>
            <p className="site-footer__tagline">
              Quando nada pode <span className="accent-em">falhar.</span>
            </p>
            <p className="site-footer__sub">
              Infraestrutura própria, engenharia Nível 3 e continuidade operacional desde 1998.
            </p>
          </div>

          <div className="site-footer__col">
            <p className="mono-label mono-label--muted">NAVEGAÇÃO</p>
            <ul className="site-footer__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="mono-label mono-label--muted">SOLUÇÕES</p>
            <ul className="site-footer__list">
              <li>
                <Link to="/solucoes#nuvem" className="site-footer__link">
                  Nuvem &amp; Nextcloud Com4
                </Link>
              </li>
              <li>
                <Link to="/solucoes#servidor" className="site-footer__link">
                  Servidor Dedicado &amp; Colocation
                </Link>
              </li>
              <li>
                <Link to="/solucoes#conectividade" className="site-footer__link">
                  Fibra, Link Dedicado &amp; DCI
                </Link>
              </li>
              <li>
                <Link to="/a-com4/historia" className="site-footer__link">
                  Nossa história completa
                </Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <p className="mono-label mono-label--muted">ATENDIMENTO &amp; SEDE</p>
            <dl className="site-footer__contact tabular">
              <div>
                <dt>Telefone</dt>
                <dd>
                  <a href={CONTACT.phoneMainHref}>{CONTACT.phoneMain}</a> ·{' '}
                  <a href={CONTACT.phoneTollFreeHref}>{CONTACT.phoneTollFree}</a>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                    {CONTACT.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={CONTACT.emailHref}>{CONTACT.email}</a>
                </dd>
              </div>
              <div>
                <dt>Endereço</dt>
                <dd>{CONTACT.address}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__legal">
            <span>Com4 Data Center</span>
            <span aria-hidden="true">|</span>
            <Link to="/privacidade" className="site-footer__legal-link">
              Política de Privacidade
            </Link>
          </div>

          <div className="site-footer__socials">
            {CONTACT.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__social"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
