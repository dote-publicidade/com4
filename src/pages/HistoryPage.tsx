import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FULL_HISTORY_CHAPTERS } from '../data/history';
import { Reveal } from '../components/ui/Reveal';
import { DiagnosticBand } from '../components/layout/DiagnosticBand';
import './AboutPage.css';

export function HistoryPage() {
  return (
    <div className="history-page">
      <section className="page-hero section-dark tech-grid-bg">
        <div className="container">
          <div style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <Link to="/a-com4" className="btn btn--link" style={{ width: 'fit-content' }}>
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Voltar para A Com4</span>
            </Link>
            <span className="mono-label mono-label--dark">
              <span className="status-dot" />
              ACERVO HISTÓRICO · 1971–2026
            </span>
            <h1 className="display-xl">
              A História da <span className="accent-em">Com4 Data Center.</span>
            </h1>
            <p className="lead">
              Da curiosidade por circuitos eletrônicos em Altinópolis à construção de um Data
              Center próprio com Sala Cofre, rede óptica e clientes em todos os continentes.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container">
          <div className="history-reader">
            {FULL_HISTORY_CHAPTERS.map((chapter) => (
              <Reveal key={chapter.period} as="article" className="history-chapter">
                <span className="mono-label mono-label--light tabular">{chapter.period}</span>
                <h2 className="display-md">{chapter.title}</h2>
                {chapter.paragraphs.map((paragraph, i) => (
                  <p key={i} className="body-copy">
                    {paragraph}
                  </p>
                ))}
                {chapter.quote && <blockquote className="cpf-quote">{chapter.quote}</blockquote>}
              </Reveal>
            ))}

            <Reveal className="cpf-quote">
              <strong>Com4. Quando nada pode falhar.</strong> — 28 anos de evolução em nuvem,
              servidores e conectividade, preservando a proximidade técnica e humana desde o
              primeiro atendimento.
            </Reveal>
          </div>
        </div>
      </section>

      <DiagnosticBand />
    </div>
  );
}
