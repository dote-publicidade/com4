import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  SOLUTION_CATEGORIES,
  getSolutionBySlug,
  getSolutionsByCategory,
} from '../data/solutions';
import { INFRA_PILLARS } from '../data/infrastructure';
import { getWhatsAppUrl } from '../data/siteContent';
import { Reveal } from '../components/ui/Reveal';
import { ArchitectureConsole } from '../components/interactive/ArchitectureConsole';
import { DiagnosticBand } from '../components/layout/DiagnosticBand';
import { asset } from '../utils/asset';
import './SolutionDetailPage.css';

export function SolutionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const solution = slug ? getSolutionBySlug(slug) : undefined;

  if (!solution) {
    return <Navigate to="/solucoes" replace />;
  }

  const category = SOLUTION_CATEGORIES.find((c) => c.id === solution.category)!;
  const siblings = getSolutionsByCategory(solution.category).filter(
    (s) => s.slug !== solution.slug
  );
  const relatedInfra = INFRA_PILLARS.filter((p) =>
    solution.relatedInfraIds.includes(p.id)
  );

  const whatsappText = `Olá, equipe Com4! Gostaria de conversar sobre ${solution.name}.`;

  return (
    <div className="sol-detail-page">
      {/* Dark Architectural Hero */}
      <section className="page-hero section-dark tech-grid-bg">
        <div className="container sol-detail-hero">
          <div className="sol-detail-hero__copy">
            <div className="sol-detail-breadcrumb">
              <Link to="/solucoes" className="btn btn--link">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Soluções</span>
              </Link>
              <span aria-hidden="true">/</span>
              <Link to={`/solucoes#${solution.category}`} className="sol-detail-breadcrumb__cat">
                {solution.categoryName}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="tabular">{solution.code}</span>
            </div>

            <span className="mono-label mono-label--dark tabular">
              <span className="status-dot" />
              {solution.code} · {solution.name.toUpperCase()}
            </span>

            <h1 className="display-xl">{solution.headline}</h1>

            <p className="lead">{solution.introParagraphs[0]}</p>

            <div className="sol-detail-hero__actions">
              <a
                href={getWhatsAppUrl(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--lg"
              >
                <span>{solution.ctaLabel}</span>
                <ArrowUpRight size={17} className="btn-arrow-ur" aria-hidden="true" />
              </a>
              <Link to="/contato" className="btn btn--ghost-dark btn--lg">
                <span>Solicitar diagnóstico</span>
              </Link>
            </div>
          </div>

          <div className="sol-detail-hero__visual">
            {solution.featuredVisual === 'nextcloud' ? (
              <div className="sol-brand-card">
                <img
                  src={asset('assets/brand/nextcloud-selo-branco.png')}
                  alt="Nextcloud Com4"
                  className="sol-brand-card__seal"
                />
                <span className="mono-label mono-label--muted">
                  PLATAFORMA EM INFRAESTRUTURA COM4
                </span>
              </div>
            ) : (
              <div className="sol-icon-stage">
                <img src={category.icon} alt={`Ícone de ${category.name}`} />
                <span className="mono-label mono-label--muted">
                  {solution.categoryName.toUpperCase()} · COM4 DATA CENTER
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="section section-paper">
        <div className="container sol-detail-layout">
          <Reveal className="sol-detail-main">
            <div className="sol-detail-section">
              <span className="mono-label mono-label--light">VISÃO OPERACIONAL</span>
              <h2 className="display-md">{solution.name}</h2>
              {solution.introParagraphs.map((p, i) => (
                <p key={i} className="body-copy">
                  {p}
                </p>
              ))}
            </div>

            <div className="sol-detail-section">
              <span className="mono-label mono-label--light">COMO SUSTENTAMOS</span>
              <h2 className="display-md">{solution.subHeadline}</h2>
              {solution.detailParagraphs.map((p, i) => (
                <p key={i} className="body-copy">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={70} as="aside" className="sol-detail-aside">
            <div className="sol-summary-card">
              <span className="mono-label mono-label--light">PONTOS DE ARQUITETURA</span>
              <ul className="sol-highlights">
                {solution.highlights.map((hl) => (
                  <li key={hl}>
                    <CheckCircle2 size={17} color="#FE7200" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="sol-summary-card__cta">
                <a
                  href={getWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                  style={{ width: '100%' }}
                >
                  <span>{solution.ctaLabel}</span>
                  <ArrowUpRight size={15} className="btn-arrow-ur" aria-hidden="true" />
                </a>
              </div>
            </div>

            {relatedInfra.length > 0 && (
              <div className="sol-infra-card">
                <span className="mono-label mono-label--muted">
                  CAMADAS DE INFRAESTRUTURA RELACIONADAS
                </span>
                <ul>
                  {relatedInfra.map((inf) => (
                    <li key={inf.id}>
                      <Link to={`/infraestrutura#${inf.id}`} className="sol-infra-link">
                        <span className="tabular">{inf.number}</span>
                        <strong>{inf.title}</strong>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Contextual Interactive Architecture Console for DCI or Colocation */}
      {(solution.featuredVisual === 'dci' || solution.featuredVisual === 'salacofre') && (
        <section className="section section-dark hairline-top">
          <div className="container">
            <Reveal className="section-header">
              <span className="mono-label mono-label--dark">
                <span className="status-dot" />
                ARQUITETURA INTERATIVA
              </span>
              <h2 className="display-md">
                {solution.featuredVisual === 'dci'
                  ? 'Corredor digital entre Franca, Ribeirão Preto e São Paulo.'
                  : 'Ambiente físico da Sala Cofre que abriga seus equipamentos.'}
              </h2>
            </Reveal>
            <ArchitectureConsole
              initialTab={solution.featuredVisual === 'dci' ? 'dci' : 'thermal'}
              compact
            />
          </div>
        </section>
      )}

      {/* Sibling Solutions */}
      {siblings.length > 0 && (
        <section className="section section-light hairline-top">
          <div className="container">
            <Reveal className="section-header section-header--split">
              <div>
                <span className="mono-label mono-label--light">
                  OUTRAS SOLUÇÕES EM {solution.categoryName.toUpperCase()}
                </span>
                <h2 className="display-md">Combine recursos conforme sua arquitetura.</h2>
              </div>
              <Link to="/solucoes" className="btn btn--ghost-light">
                <span>Ver todas as soluções</span>
                <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="sol-siblings-grid">
              {siblings.map((sib) => (
                <Link key={sib.slug} to={`/solucoes/${sib.slug}`} className="sol-sibling-card">
                  <span className="mono-label mono-label--muted tabular">{sib.code}</span>
                  <strong>{sib.name}</strong>
                  <p>{sib.shortDesc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <DiagnosticBand
        title={`Quer avaliar ${solution.name} no cenário da sua empresa?`}
        primaryCtaLabel={solution.ctaLabel}
        whatsappMessage={whatsappText}
      />
    </div>
  );
}
