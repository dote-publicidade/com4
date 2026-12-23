import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getWhatsAppUrl } from '../../data/siteContent';
import { Reveal } from '../ui/Reveal';
import './DiagnosticBand.css';

interface DiagnosticBandProps {
  kicker?: string;
  title?: string;
  description?: string;
  primaryCtaLabel?: string;
  whatsappMessage?: string;
  showSecondaryContact?: boolean;
}

export function DiagnosticBand({
  kicker = 'DIAGNÓSTICO TÉCNICO',
  title = 'Sua infraestrutura está pronta para o próximo desafio?',
  description = 'Cada operação tem suas particularidades. Por isso, começamos entendendo seu negócio, seus desafios e suas necessidades para oferecer a solução de infraestrutura mais adequada, com segurança, estabilidade e disponibilidade.',
  primaryCtaLabel = 'Solicitar diagnóstico pelo WhatsApp',
  whatsappMessage,
  showSecondaryContact = true,
}: DiagnosticBandProps) {
  return (
    <section className="section section-dark diagnostic-band tech-grid-bg">
      <div className="container">
        <Reveal className="diagnostic-band__card">
          <div className="diagnostic-band__glow" aria-hidden="true" />
          <div className="diagnostic-band__content">
            <span className="mono-label mono-label--dark">
              <span className="status-dot" />
              {kicker}
            </span>
            <h2 className="display-lg diagnostic-band__title">{title}</h2>
            <p className="lead diagnostic-band__desc">{description}</p>
          </div>

          <div className="diagnostic-band__actions">
            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--lg"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowUpRight size={17} className="btn-arrow-ur" aria-hidden="true" />
            </a>

            {showSecondaryContact && (
              <Link to="/contato" className="btn btn--ghost-dark btn--lg">
                <span>Falar com a engenharia</span>
                <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
