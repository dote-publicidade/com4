import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEGMENTS } from '../data/segments';
import { Reveal } from '../components/ui/Reveal';
import { DiagnosticBand } from '../components/layout/DiagnosticBand';
import './SegmentsPage.css';

export function SegmentsPage() {
  return (
    <div className="segments-page">
      {/* Banner */}
      <section className="page-hero section-dark tech-grid-bg">
        <div className="container">
          <div className="segments-hero">
            <span className="mono-label mono-label--dark">
              <span className="status-dot" />
              06 · SEGMENTOS ATENDIDOS
            </span>
            <h1 className="display-xl">
              Tecnologia para <span className="accent-em">diferentes mercados.</span>
            </h1>
            <p className="lead">
              Infraestrutura para diferentes necessidades operacionais. Conheça como a Com4
              sustenta sistemas essenciais em setores de alta criticidade.
            </p>

            <nav className="segments-jump" aria-label="Navegar pelos segmentos">
              {SEGMENTS.map((seg) => (
                <a key={seg.id} href={`#${seg.id}`} className="arch-chip tabular">
                  {seg.code} · {seg.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* All 9 Segments */}
      <section className="section section-paper">
        <div className="container">
          <div className="segments-stack">
            {SEGMENTS.map((seg) => (
              <Reveal key={seg.id} as="article" className="segment-card">
                <div id={seg.id} className="segment-card__anchor" />
                <div className="segment-card__left">
                  <span className="mono-label mono-label--light tabular">
                    {seg.code} · {seg.name.toUpperCase()}
                  </span>
                  <h2 className="display-md">{seg.headline}</h2>
                  <p className="body-copy">{seg.description}</p>
                </div>

                <div className="segment-card__right">
                  <div className="segment-card__box">
                    <span className="mono-label mono-label--muted">ATIVIDADES RELACIONADAS</span>
                    <p>{seg.relatedActivities}</p>
                  </div>

                  <div className="segment-card__box">
                    <span className="mono-label mono-label--muted">SOLUÇÕES DE ENTRADA</span>
                    <div className="segment-card__tags">
                      {seg.entrySolutions.map((sol) => (
                        <Link key={sol.label} to={sol.to} className="mini-tag mini-tag--accent">
                          <span>{sol.label}</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outros segmentos */}
      <DiagnosticBand
        kicker="OUTROS SEGMENTOS"
        title="Seu mercado não está na lista?"
        description="A Com4 desenvolve projetos para diferentes atividades e modelos de negócio. Converse com nossa equipe para avaliar as necessidades tecnológicas da sua operação."
        primaryCtaLabel="Fale com um especialista"
      />
    </div>
  );
}
