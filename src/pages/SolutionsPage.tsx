import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SOLUTION_CATEGORIES, getSolutionsByCategory } from '../data/solutions';
import { getWhatsAppUrl } from '../data/siteContent';
import { Reveal } from '../components/ui/Reveal';
import { DiagnosticBand } from '../components/layout/DiagnosticBand';
import './SolutionsPage.css';

export function SolutionsPage() {
  return (
    <div className="solutions-page">
      {/* Banner */}
      <section className="page-hero section-dark tech-grid-bg">
        <div className="container">
          <div className="solutions-hero">
            <span className="mono-label mono-label--dark">
              <span className="status-dot" />
              04 · SOLUÇÕES COM4
            </span>
            <h1 className="display-xl">
              Tecnologia para <span className="accent-em">cada necessidade.</span>
            </h1>
            <p className="lead">
              Nuvem, servidores e conectividade com infraestrutura própria e engenharia
              especializada. Cada serviço atende a uma necessidade específica. Quando o projeto
              exige diferentes recursos, nossa equipe avalia como integrá-los em uma arquitetura
              adequada à operação.
            </p>

            <nav className="solutions-jump" aria-label="Categorias de soluções">
              {SOLUTION_CATEGORIES.map((cat, idx) => (
                <a key={cat.id} href={`#${cat.id}`} className="solutions-jump__item">
                  <span className="mono-label mono-label--dark tabular">0{idx + 1}</span>
                  <strong>{cat.name}</strong>
                  <span>{getSolutionsByCategory(cat.id).length} soluções</span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Categories Sections (Light surface + official COM4 glass icons, per Design System) */}
      {SOLUTION_CATEGORIES.map((category, idx) => {
        const items = getSolutionsByCategory(category.id);
        const isAlt = idx % 2 === 1;
        return (
          <section
            key={category.id}
            id={category.id}
            className={`section ${isAlt ? 'section-light' : 'section-paper'} hairline-top`}
          >
            <div className="container">
              <Reveal className="sol-category-head">
                <div className="sol-category-head__icon">
                  <img
                    src={category.icon}
                    alt={`Ícone em vidro de ${category.name} Com4`}
                    loading="lazy"
                  />
                </div>

                <div className="sol-category-head__copy">
                  <span className="mono-label mono-label--light tabular">
                    0{idx + 1} · {category.name.toUpperCase()}
                  </span>
                  <h2 className="display-lg">{category.overviewHeadline}</h2>
                  <p className="lead">{category.overviewBody}</p>
                </div>
              </Reveal>

              <div className="sol-cards-grid">
                {items.map((item, itemIdx) => (
                  <Reveal
                    key={item.slug}
                    delayMs={Math.min(itemIdx * 40, 200)}
                    as="article"
                    className="sol-card"
                  >
                    <Link to={`/solucoes/${item.slug}`} className="sol-card__link">
                      <div className="sol-card__top">
                        <span className="mono-label mono-label--muted tabular">{item.code}</span>
                        {item.slug === 'nextcloud-com4' && (
                          <span className="sol-card__badge">COLABORAÇÃO</span>
                        )}
                        {item.slug === 'dci' && (
                          <span className="sol-card__badge">CORREDOR SP·RP·FRANCA</span>
                        )}
                      </div>

                      <h3 className="display-sm sol-card__title">{item.name}</h3>
                      <p className="body-copy sol-card__desc">{item.shortDesc}</p>

                      <div className="sol-card__footer">
                        <span>Ver arquitetura e detalhes</span>
                        <ArrowRight size={15} className="sol-card__arrow" aria-hidden="true" />
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>

              {category.id === 'servidor' && (
                <Reveal className="sol-comparison-note">
                  <div>
                    <span className="mono-label mono-label--light">ORIENTAÇÃO DE ARQUITETURA</span>
                    <p>
                      <strong>Virtual, Dedicado ou Colocation?</strong> Nem todo sistema exige
                      hardware exclusivo. Compare o{' '}
                      <Link to="/solucoes/servidor-virtual" className="inline-link">
                        Servidor Virtual
                      </Link>{' '}
                      (em Nuvem) com o{' '}
                      <Link to="/solucoes/servidor-dedicado" className="inline-link">
                        Servidor Dedicado
                      </Link>{' '}
                      e o{' '}
                      <Link to="/solucoes/colocation" className="inline-link">
                        Colocation
                      </Link>{' '}
                      junto à nossa Engenharia Nível 3.
                    </p>
                  </div>
                  <a
                    href={getWhatsAppUrl(
                      'Olá, gostaria de comparar opções de Servidor Virtual, Dedicado e Colocation com a engenharia da Com4.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--dark btn--sm"
                  >
                    <span>Falar com a engenharia</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </Reveal>
              )}
            </div>
          </section>
        );
      })}

      {/* Chamada comercial */}
      <DiagnosticBand
        kicker="ARQUITETURA SOB MEDIDA"
        title="Precisa definir a infraestrutura do seu projeto?"
        description="Converse com nossa equipe para avaliar os recursos necessários e as possibilidades de integração."
        primaryCtaLabel="Fale com um especialista"
      />
    </div>
  );
}
