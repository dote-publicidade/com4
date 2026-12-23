import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ECOSYSTEM_PARTNERS, WORKFLOW_STEPS } from '../data/siteContent';
import { TIMELINE_MILESTONES } from '../data/history';
import { Reveal } from '../components/ui/Reveal';
import { DiagnosticBand } from '../components/layout/DiagnosticBand';
import { asset } from '../utils/asset';
import './AboutPage.css';

type EraFilter = 'all' | 'origens' | 'expansao' | 'futuro';

export function AboutPage() {
  const [era, setEra] = useState<EraFilter>('all');

  const filteredMilestones =
    era === 'all'
      ? TIMELINE_MILESTONES
      : TIMELINE_MILESTONES.filter((m) => m.era === era);

  return (
    <div className="about-page">
      {/* Banner */}
      <section className="page-hero section-dark page-hero-bg">
        <div className="container page-hero__grid">
          <div className="page-hero__copy">
            <span className="mono-label mono-label--dark">
              <span className="status-dot" />
              02 · A COM4
            </span>
            <h1 className="display-xl">
              Uma história de tecnologia. <span className="accent-em">E de pessoas.</span>
            </h1>
            <p className="lead">
              Desde 1998, construindo uma trajetória de evolução tecnológica e proximidade com
              nossos clientes.
            </p>
          </div>

          {/*<figure className="page-hero__media">
            <img
              src={asset('assets/photos/fachada-com4.jpg')}
              alt="Sede própria da Com4 Data Center em Franca com painéis solares"
              fetchPriority="high"
            />
          </figure>*/}
        </div>
      </section>

      {/* Quem somos */}
      <section className="section section-paper">
        <div className="container">
          <div className="about-who">
            <Reveal className="about-who__heading">
              <span className="mono-label mono-label--light">
                <span className="status-dot" />
                QUEM SOMOS
              </span>
              <h2 className="display-lg">
                Infraestrutura própria e pessoas que assumem responsabilidade técnica.
              </h2>
            </Reveal>

            <Reveal delayMs={70} className="about-who__body">
              <p className="lead">
                A Com4 é uma empresa de tecnologia especializada em infraestrutura de TI, com
                atuação em Data Center, nuvem, servidores e conectividade.
              </p>
              <p className="body-copy">
                Nossa estrutura reúne ambientes físicos preparados para operações críticas,
                recursos computacionais, rede própria e profissionais especializados em planejar e
                acompanhar soluções empresariais.
              </p>
              <p className="body-copy">
                A tecnologia evolui, mas uma característica permanece desde o início: o
                relacionamento próximo com quem confia sua operação à Com4. O cliente tem acesso a
                especialistas que conhecem seu ambiente, compreendem as necessidades do negócio e
                participam diretamente das decisões técnicas.
              </p>
            </Reveal>
          </div>

          <Reveal delayMs={100} className="about-photo-duo">
            <figure>
              <img
                src={asset('assets/photos/IMG_0094.jpg')}
                alt="Especialista realizando inspeção técnica nos corredores de servidores da Com4"
                loading="lazy"
              />
              <figcaption>
                Inspeção técnica presencial dentro dos corredores do Data Center em Franca/SP.
              </figcaption>
            </figure>
            <figure>
              <img
                src={asset('assets/photos/monitoramento-set-2026.jpg')}
                alt="Equipe de monitoramento contínuo da Com4 em operação"
                loading="lazy"
              />
              <figcaption>
                Operação monitorada 24/7/365 por sistemas integrados e equipe especializada.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Nossa história & Linha do tempo */}
      <section className="section section-dark" id="historia">
        <div className="container">
          <Reveal className="history-intro">
            <div>
              <span className="mono-label mono-label--dark">
                <span className="status-dot" />
                NOSSA HISTÓRIA
              </span>
              <h2 className="display-lg">
                De uma iniciativa familiar a uma estrutura de Data Center.
              </h2>
            </div>

            <div className="history-intro__text">
              <p className="body-copy">
                A história da Com4 começou em Altinópolis, no interior de São Paulo, com Paulo
                Henrique e Regina Ferreira. Tudo teve início com aulas de informática ministradas
                por Paulo no apartamento do casal, dando origem à Scainet Informática, em 1998.
              </p>
              <p className="body-copy">
                A mudança para Franca, a união que deu origem ao nome Com4 e os investimentos em
                hospedagem, Data Center e fibra óptica marcaram a evolução dessa trajetória. Ao
                longo dos anos, a Com4 ampliou sua atuação para atender demandas cada vez mais
                complexas de processamento, armazenamento e transmissão de dados.
              </p>
              <Link to="/a-com4/historia" className="btn btn--primary">
                <BookOpen size={16} aria-hidden="true" />
                <span>Conheça nossa história completa</span>
                <ArrowRight size={15} className="btn-arrow" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="timeline-header">
            <span className="mono-label mono-label--muted">LINHA DO TEMPO · 1990–2026</span>
            <div className="timeline-filters" role="tablist" aria-label="Filtrar marcos históricos">
              {[
                { id: 'all', label: 'Toda a trajetória (16)' },
                { id: 'origens', label: '1990–2002 · Origens' },
                { id: 'expansao', label: '2005–2017 · Data Center & Fibra' },
                { id: 'futuro', label: '2021–2026 · IA & Corredor Digital' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={era === tab.id}
                  className={`arch-chip ${era === tab.id ? 'is-active' : ''}`}
                  onClick={() => setEra(tab.id as EraFilter)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <ol className="timeline-list">
            {filteredMilestones.map((item, idx) => (
              <Reveal
                key={`${item.year}-${item.title}`}
                delayMs={Math.min(idx * 35, 240)}
                as="article"
                className="timeline-row"
              >
                <div className="timeline-row__year tabular">{item.year}</div>
                <div className="timeline-row__content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Como trabalhamos — 01 a 06 */}
      <section className="section section-light">
        <div className="container">
          <Reveal className="section-header section-header--split">
            <div>
              <span className="mono-label mono-label--light">
                <span className="status-dot" />
                COMO TRABALHAMOS
              </span>
              <h2 className="display-lg">A solução começa pela realidade da operação.</h2>
            </div>
            <div className="section-header__right">
              <p className="lead">
                Antes de indicar tecnologia, procuramos compreender o ambiente do cliente, os
                sistemas envolvidos e os riscos que precisam ser considerados.
              </p>
            </div>
          </Reveal>

          <div className="workflow-grid">
            {WORKFLOW_STEPS.map((step, idx) => (
              <Reveal key={step.index} delayMs={idx * 45} as="article" className="workflow-card">
                <span className="workflow-card__num tabular">{step.index}</span>
                <h3 className="display-sm">{step.title}</h3>
                <p className="body-copy">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engenharia próxima — CPF para CPF */}
      <section className="section section-paper hairline-top">
        <div className="container">
          <div className="cpf-block">
            <Reveal className="cpf-block__copy">
              <span className="mono-label mono-label--light">
                <span className="status-dot" />
                ENGENHARIA PRÓXIMA · CPF PARA CPF
              </span>
              <h2 className="display-lg">
                Proximidade não é conveniência.{' '}
                <span className="accent-em">É parte da continuidade.</span>
              </h2>
              <p className="lead">
                Em uma operação crítica, o atendimento precisa ir além da abertura de chamados.
              </p>
              <p className="body-copy">
                Na Com4, os profissionais de Engenharia Nível 3 participam diretamente da avaliação
                de situações que exigem conhecimento especializado. Essa relação permite que o
                cliente converse com pessoas que compreendem sua infraestrutura e podem orientar
                decisões com base no contexto real da operação.
              </p>
              <blockquote className="cpf-quote">
                É o princípio que nossa Fundação de Marca define como <strong>CPF para CPF</strong>
                : tecnologia acompanhada por pessoas que assumem a responsabilidade técnica pelo
                que fazem.
              </blockquote>
            </Reveal>

            <Reveal delayMs={80} className="cpf-block__media">
              <figure className="photo-frame">
                <img
                  src={asset('assets/photos/detalhe-1400.webp')}
                  alt="Mão de especialista da Com4 operando racks do Data Center"
                  loading="lazy"
                />
                <figcaption>
                  <span className="mono-label mono-label--dark">ENGENHARIA NÍVEL 3</span>
                  <p>Acesso direto a quem conhece o seu ambiente e assume a análise técnica.</p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Tecnologias e parceiros */}
      <section className="section section-white hairline-top">
        <div className="container">
          <Reveal className="section-header section-header--split">
            <div>
              <span className="mono-label mono-label--light">
                <span className="status-dot" />
                TECNOLOGIAS E PARCEIROS
              </span>
              <h2 className="display-md">Recursos selecionados para cada arquitetura.</h2>
            </div>
            <p className="body-copy">
              A Com4 utiliza recursos tecnológicos selecionados conforme os requisitos de cada
              projeto, considerando sua integração com os ambientes e serviços oferecidos.
            </p>
          </Reveal>

          <div className="partners-grid partners-grid--three">
            {ECOSYSTEM_PARTNERS.map((partner) => (
              <div key={partner.name} className="partner-tile">
                <span className="mono-label mono-label--muted">{partner.category}</span>
                <strong className="partner-tile__name">{partner.name}</strong>
                <p className="partner-tile__role">{partner.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DiagnosticBand />
    </div>
  );
}
