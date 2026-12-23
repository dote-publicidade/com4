import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ECOSYSTEM_PARTNERS,
  HOME_DIFFERENTIALS,
  getWhatsAppUrl,
} from '../data/siteContent';
import { SOLUTION_CATEGORIES, getSolutionsByCategory } from '../data/solutions';
import { SEGMENTS } from '../data/segments';
import { Reveal } from '../components/ui/Reveal';
import { ArchitectureConsole } from '../components/interactive/ArchitectureConsole';
import { DiagnosticBand } from '../components/layout/DiagnosticBand';
import { asset } from '../utils/asset';
import './HomePage.css';

export function HomePage() {
  const [activeSegmentId, setActiveSegmentId] = useState(SEGMENTS[0].id);
  const activeSegment = SEGMENTS.find((s) => s.id === activeSegmentId) ?? SEGMENTS[0];

  return (
    <div className="home-page">
      {/* 01. HERO — Full-bleed dark architectural photography */}
      <section className="hero section-dark">
        <img
          src={asset('assets/photos/datacenter-2000.webp')}
          alt="Corredor de servidores do Data Center da Com4"
          className="hero__media"
          fetchPriority="high"
        />
        <div className="hero__scrim" aria-hidden="true" />

        <div className="container hero__content">
          <div className="hero__copy">
            <span className="mono-label mono-label--dark">
              <span className="status-dot status-dot--live" />
              COM4 DATA CENTER · FRANCA / RIBEIRÃO PRETO / SÃO PAULO · DESDE 1998
            </span>

            <h1 className="display-xl hero__title">
              Quando a operação não pode parar,{' '}
              <em className="accent-em">nós entramos em ação.</em>
            </h1>

            <p className="lead hero__lead">
              Infraestrutura, engenharia e tecnologia para sustentar seu negócio.
            </p>

            <div className="hero__actions">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--lg"
              >
                <span>Fale com um especialista</span>
                <ArrowUpRight size={17} className="btn-arrow-ur" aria-hidden="true" />
              </a>

              <Link to="/infraestrutura" className="btn btn--ghost-dark btn--lg">
                <span>Explorar infraestrutura</span>
                <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="hero__rail">
          <div className="container hero__rail-grid tabular">
            <div className="hero__rail-item">
              <span className="mono-label mono-label--muted">OPERAÇÃO CONTÍNUA</span>
              <strong>24/7/365 + Engenharia N3</strong>
            </div>
            <div className="hero__rail-item">
              <span className="mono-label mono-label--muted">PROTEÇÃO FÍSICA</span>
              <strong>Sala Cofre + Gaiola de Faraday</strong>
            </div>
            <div className="hero__rail-item">
              <span className="mono-label mono-label--muted">CORREDOR DIGITAL</span>
              <strong>DCI Franca · Ribeirão Preto · SP</strong>
            </div>
            <div className="hero__rail-item">
              <span className="mono-label mono-label--muted">REDUNDÂNCIA ELÉTRICA</span>
              <strong>Arquitetura N+1 + Usinas Solares</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 02. QUEM É A COM4 — Asymmetric Swiss Editorial Split */}
      <section className="section section-paper">
        <div className="container">
          <div className="editorial-split">
            <Reveal className="editorial-split__copy">
              <span className="mono-label mono-label--light">
                <span className="status-dot" />
                QUEM É A COM4
              </span>
              <h2 className="display-lg">
                Com4. Quando nada pode <span className="accent-em">falhar.</span>
              </h2>
              <p className="lead">
                Desde 1998, a Com4 acompanha a evolução da tecnologia e as necessidades das
                empresas que dependem dela.
              </p>
              <p className="body-copy">
                O que começou com serviços de internet se tornou uma operação especializada em
                Data Center, nuvem, servidores e conectividade. Hoje, combinamos infraestrutura
                própria com uma engenharia que conhece os ambientes dos clientes e participa
                diretamente das decisões técnicas.
              </p>

              <div className="editorial-metrics tabular">
                <div>
                  <strong>1998</strong>
                  <span>Operando continuamente</span>
                </div>
                <div>
                  <strong>1.250 m²</strong>
                  <span>Sede própria em Franca/SP</span>
                </div>
                <div>
                  <strong>CPF → CPF</strong>
                  <span>Engenharia próxima e direta</span>
                </div>
              </div>

              <div className="editorial-split__cta">
                <Link to="/a-com4" className="btn btn--dark btn--lg">
                  <span>Conheça a Com4</span>
                  <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="editorial-split__media">
              <figure className="photo-frame photo-frame--tall">
                <img
                  src={asset('assets/photos/fachada-900.webp')}
                  alt="Fachada arquitetônica da sede da Com4 Data Center em Franca"
                  loading="lazy"
                />
                <figcaption>
                  <span className="mono-label mono-label--dark">SEDE PRÓPRIA · FRANCA/SP</span>
                  <p>Infraestrutura física projetada desde a planta para operações críticas.</p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03. INFRAESTRUTURA + INTERACTIVE ARCHITECTURE CONSOLE */}
      <section className="section section-dark tech-grid-bg">
        <div className="container">
          <Reveal className="section-header section-header--split">
            <div>
              <span className="mono-label mono-label--dark">
                <span className="status-dot" />
                INFRAESTRUTURA
              </span>
              <h2 className="display-lg">Preparada para grandes desafios.</h2>
            </div>
            <div className="section-header__right">
              <p className="lead">
                Por trás dos serviços digitais, existe uma estrutura física que precisa funcionar
                com precisão.
              </p>
              <p className="body-copy">
                Nosso Data Center reúne sala-cofre, energia redundante, climatização de precisão,
                conectividade e recursos de segurança, em um ambiente projetado para abrigar
                sistemas e informações essenciais.
              </p>
              <Link to="/infraestrutura" className="btn btn--primary">
                <span>Nossa infraestrutura</span>
                <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={90}>
            <ArchitectureConsole initialTab="thermal" />
          </Reveal>
        </div>
      </section>

      {/* 04. DIFERENCIAIS — Precision 4-pillar architectural index */}
      <section className="section section-panel hairline-top">
        <div className="container">
          <Reveal className="section-header">
            <span className="mono-label mono-label--dark">
              <span className="status-dot" />
              DIFERENCIAIS
            </span>
            <h2 className="display-lg">
              Tecnologia para detectar. <span className="accent-em">Engenharia para decidir.</span>
            </h2>
          </Reveal>

          <div className="diff-grid">
            {HOME_DIFFERENTIALS.map((item, idx) => (
              <Reveal key={item.index} delayMs={idx * 55} as="article" className="diff-card">
                <div className="diff-card__top">
                  <span className="diff-card__num tabular">{item.index}</span>
                  <span className="mono-label mono-label--muted">{item.tag}</span>
                </div>
                <h3 className="display-sm diff-card__title">{item.title}</h3>
                <p className="body-copy diff-card__body">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05. SOLUÇÕES — Light surface with official COM4 Glass Icons */}
      <section className="section section-light">
        <div className="container">
          <Reveal className="section-header section-header--split">
            <div>
              <span className="mono-label mono-label--light">
                <span className="status-dot" />
                SOLUÇÕES
              </span>
              <h2 className="display-lg">Tecnologia para cada necessidade.</h2>
            </div>
            <div className="section-header__right">
              <p className="lead">
                Nuvem, servidores e conectividade integrados sobre infraestrutura própria e
                acompanhados por engenharia especializada.
              </p>
              <Link to="/solucoes" className="btn btn--dark">
                <span>Ver soluções</span>
                <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="solutions-trio">
            {SOLUTION_CATEGORIES.map((category, idx) => {
              const items = getSolutionsByCategory(category.id);
              return (
                <Reveal
                  key={category.id}
                  delayMs={idx * 65}
                  as="article"
                  className="solution-pillar-card"
                >
                  <div className="solution-pillar-card__stage">
                    <img
                      src={category.icon}
                      alt={`Ícone em vidro de ${category.name} Com4`}
                      loading="lazy"
                    />
                  </div>

                  <div className="solution-pillar-card__body">
                    <div className="solution-pillar-card__head">
                      <span className="mono-label mono-label--light tabular">
                        0{idx + 1} · {items.length} SOLUÇÕES
                      </span>
                      <h3 className="display-md">{category.name}</h3>
                    </div>

                    <p className="body-copy">{category.homeSummary}</p>

                    <ul className="solution-pillar-card__tags">
                      {items.map((sol) => (
                        <li key={sol.slug}>
                          <Link to={`/solucoes/${sol.slug}`} className="mini-tag">
                            {sol.name.replace(' | Data Center Interconnection', '')}
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/solucoes#${category.id}`}
                      className="btn btn--link solution-pillar-card__link"
                    >
                      <span>Explorar {category.name}</span>
                      <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06. SEGMENTOS ATENDIDOS — Interactive Sector Directory */}
      <section className="section section-paper hairline-top">
        <div className="container">
          <Reveal className="section-header section-header--split">
            <div>
              <span className="mono-label mono-label--light">
                <span className="status-dot" />
                SEGMENTOS ATENDIDOS
              </span>
              <h2 className="display-lg">Cada mercado tem seus desafios.</h2>
            </div>
            <div className="section-header__right">
              <p className="body-copy">
                A Com4 atende organizações com diferentes perfis e requisitos operacionais. Nossa
                atuação não se limita aos setores apresentados.
              </p>
              <Link to="/segmentos" className="btn btn--ghost-light">
                <span>Ver segmentos</span>
                <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={60} className="segments-showcase">
            <div className="segments-list" role="tablist" aria-label="Segmentos atendidos">
              {SEGMENTS.map((seg) => (
                <button
                  key={seg.id}
                  type="button"
                  role="tab"
                  aria-selected={seg.id === activeSegment.id}
                  className={`segment-row ${seg.id === activeSegment.id ? 'is-active' : ''}`}
                  onClick={() => setActiveSegmentId(seg.id)}
                >
                  <span className="mono-label mono-label--muted tabular">{seg.code}</span>
                  <span className="segment-row__name">{seg.name}</span>
                  <ArrowRight size={15} className="segment-row__arrow" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="segment-preview" role="tabpanel">
              <div className="segment-preview__top">
                <span className="mono-label mono-label--light tabular">
                  {activeSegment.code} · {activeSegment.name.toUpperCase()}
                </span>
                <h3 className="display-md">{activeSegment.headline}</h3>
                <p className="body-copy">{activeSegment.description}</p>
              </div>

              <div className="segment-preview__meta">
                <div>
                  <span className="mono-label mono-label--muted">ATIVIDADES RELACIONADAS</span>
                  <p className="segment-preview__activities">{activeSegment.relatedActivities}</p>
                </div>

                <div>
                  <span className="mono-label mono-label--muted">SOLUÇÕES DE ENTRADA</span>
                  <div className="segment-preview__chips">
                    {activeSegment.entrySolutions.map((sol) => (
                      <Link key={sol.label} to={sol.to} className="mini-tag mini-tag--accent">
                        <span>{sol.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="segment-preview__footer">
                <p>
                  <strong>Seu segmento não está na lista?</strong> Converse com nossa equipe sobre
                  o que sua empresa precisa.
                </p>
                <Link to="/contato" className="btn btn--dark btn--sm">
                  <span>Falar com a equipe</span>
                  <ArrowRight size={14} className="btn-arrow" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07. TECNOLOGIAS E PARCEIROS */}
      <section className="section section-white hairline-top">
        <div className="container">
          <div className="partners-layout">
            <Reveal className="partners-layout__intro">
              <span className="mono-label mono-label--light">
                <span className="status-dot" />
                TECNOLOGIAS E PARCEIROS
              </span>
              <h2 className="display-lg">Tecnologia escolhida com critério.</h2>
              <p className="lead">
                A seleção de recursos e parceiros considera os requisitos de cada projeto, sua
                compatibilidade com a infraestrutura e as necessidades da operação.
              </p>

              <figure className="partners-photo">
                <img
                  src={asset('assets/photos/detalhe-1400.webp')}
                  alt="Equipe técnica da Com4 operando módulos de armazenamento em rack"
                  loading="lazy"
                />
              </figure>
            </Reveal>

            <Reveal delayMs={80} className="partners-grid">
              {ECOSYSTEM_PARTNERS.map((partner) => (
                <div key={partner.name} className="partner-tile">
                  <span className="mono-label mono-label--muted">{partner.category}</span>
                  <strong className="partner-tile__name">{partner.name}</strong>
                  <p className="partner-tile__role">{partner.role}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08. DIAGNÓSTICO */}
      <DiagnosticBand />
    </div>
  );
}
