import { useState } from 'react';
import { ChevronDown, Expand } from 'lucide-react';
import { INFRA_GALLERY, INFRA_PILLARS } from '../data/infrastructure';
import { Reveal } from '../components/ui/Reveal';
import { ArchitectureConsole } from '../components/interactive/ArchitectureConsole';
import { PhotoLightbox } from '../components/interactive/PhotoLightbox';
import { DiagnosticBand } from '../components/layout/DiagnosticBand';
import './InfrastructurePage.css';

export function InfrastructurePage() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'estrutura-fisica': true,
    'operacao-monitoramento': true,
  });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const togglePillar = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="infra-page">
      {/* Banner */}
      <section className="page-hero section-dark infra-hero-bg">
        <div className="container page-hero__grid">
          <div className="page-hero__copy">
            <span className="mono-label mono-label--dark">
              <span className="status-dot status-dot--live" />
              03 · INFRAESTRUTURA COM4
            </span>
            <h1 className="display-xl">
              A estrutura por trás de operações que{' '}
              <span className="accent-em">não podem parar.</span>
            </h1>
            <p className="lead">
              Conheça os ambientes, sistemas e procedimentos que sustentam o Data Center da Com4,
              desde a proteção física dos equipamentos até o acompanhamento contínuo da operação.
            </p>
          </div>

          {/*<figure className="page-hero__media">
            <img
              src={asset('assets/photos/datacenter-2000.webp')}
              alt="Corredor técnico iluminado do Data Center Com4"
              fetchPriority="high"
            />
          </figure>*/}
        </div>
      </section>

      {/* Interactive Telemetry Architecture Console */}
      <section className="section section-panel">
        <div className="container">
          <Reveal className="section-header section-header--split">
            <div>
              <span className="mono-label mono-label--dark">
                <span className="status-dot" />
                VISÃO INTERATIVA DOS SISTEMAS
              </span>
              <h2 className="display-md">Explore as camadas críticas da operação.</h2>
            </div>
            <p className="body-copy">
              Navegue entre o fluxo térmico da Sala Cofre, o corredor digital DCI entre Franca,
              Ribeirão Preto e São Paulo e a redundância elétrica N+1 integrada às usinas solares.
            </p>
          </Reveal>

          <Reveal delayMs={60}>
            <ArchitectureConsole initialTab="thermal" />
          </Reveal>
        </div>
      </section>

      {/* 8 Technical Pillars with Smooth VER MAIS Disclosure */}
      <section className="section section-paper">
        <div className="container">
          <Reveal className="section-header section-header--split">
            <div>
              <span className="mono-label mono-label--light">
                <span className="status-dot" />
                CAMADAS DE INFRAESTRUTURA · 01 A 08
              </span>
              <h2 className="display-lg">Precisão em cada camada física e digital.</h2>
            </div>
            <nav className="infra-jump" aria-label="Atalho para camadas de infraestrutura">
              {INFRA_PILLARS.map((pillar) => (
                <a key={pillar.id} href={`#${pillar.id}`} className="mini-tag tabular">
                  <span>{pillar.number}</span>
                  <span>{pillar.title}</span>
                </a>
              ))}
            </nav>
          </Reveal>

          <div className="infra-pillars">
            {INFRA_PILLARS.map((pillar) => {
              const isOpen = Boolean(expandedIds[pillar.id]);
              return (
                <Reveal key={pillar.id} as="article" className="infra-card">
                  <div id={pillar.id} className="infra-card__anchor" />
                  <div className="infra-card__main">
                    <div className="infra-card__content">
                      <div className="infra-card__meta">
                        <span className="infra-card__num tabular">{pillar.number}</span>
                        <span className="mono-label mono-label--light">
                          {pillar.title.toUpperCase()}
                        </span>
                      </div>

                      <h3 className="display-md">{pillar.headline}</h3>
                      {pillar.subheadline && (
                        <p className="infra-card__subheadline">{pillar.subheadline}</p>
                      )}
                      <p className="lead">{pillar.summary}</p>

                      <button
                        type="button"
                        className={`infra-toggle ${isOpen ? 'is-open' : ''}`}
                        onClick={() => togglePillar(pillar.id)}
                        aria-expanded={isOpen}
                        aria-controls={`panel-${pillar.id}`}
                      >
                        <span>{isOpen ? 'VER MENOS' : 'VER MAIS'}</span>
                        <ChevronDown size={16} aria-hidden="true" />
                      </button>
                    </div>

                    <figure className="infra-card__photo">
                      <img src={pillar.image} alt={pillar.imageAlt} loading="lazy" />
                    </figure>
                  </div>

                  {/* Smooth CSS Grid Row Accordion (zero layout jank) */}
                  <div
                    id={`panel-${pillar.id}`}
                    className={`infra-accordion ${isOpen ? 'is-open' : ''}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="infra-accordion__inner">
                      <div className="infra-accordion__grid">
                        {pillar.expanded.map((sub, i) => (
                          <div key={i} className="infra-subblock">
                            {sub.title && <h4>{sub.title}</h4>}
                            {sub.body && <p className="body-copy">{sub.body}</p>}
                            {sub.bullets && (
                              <ul className="infra-bullets">
                                {sub.bullets.map((b) => (
                                  <li key={b.label}>
                                    <strong>{b.label}:</strong> {b.detail}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nossa estrutura de perto — Real Photography Gallery + Lightbox */}
      <section className="section section-dark hairline-top" id="galeria">
        <div className="container">
          <Reveal className="section-header section-header--split">
            <div>
              <span className="mono-label mono-label--dark">
                <span className="status-dot" />
                NOSSA ESTRUTURA DE PERTO
              </span>
              <h2 className="display-lg">Conheça o Data Center da Com4.</h2>
            </div>
            <p className="lead">
              Registros reais da sede em Franca, Sala Cofre, racks, geração elétrica, energia
              solar, monitoramento contínuo e equipe técnica.
            </p>
          </Reveal>

          <div className="gallery-grid">
            {INFRA_GALLERY.map((photo, idx) => (
              <Reveal key={photo.src} delayMs={Math.min(idx * 40, 220)} className="gallery-item">
                <button
                  type="button"
                  className="gallery-card"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Ampliar foto: ${photo.caption}`}
                >
                  <div className="gallery-card__media">
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                    <span className="gallery-card__expand" aria-hidden="true">
                      <Expand size={15} />
                    </span>
                  </div>
                  <div className="gallery-card__meta">
                    <span className="mono-label mono-label--dark">{photo.tag}</span>
                    <p>{photo.caption}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PhotoLightbox
        photos={INFRA_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <DiagnosticBand
        title="Quer avaliar sua operação sobre nossa infraestrutura?"
        description="Converse com nossa engenharia sobre requisitos de disponibilidade, redundância física e virtual, colocation ou interconexão DCI."
      />
    </div>
  );
}
