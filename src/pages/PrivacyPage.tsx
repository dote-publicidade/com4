import { CONTACT } from '../data/siteContent';

export function PrivacyPage() {
  return (
    <div>
      <section className="page-hero section-dark tech-grid-bg">
        <div className="container" style={{ maxWidth: 820 }}>
          <span className="mono-label mono-label--dark">
            <span className="status-dot" />
            GOVERNANÇA E CONFORMIDADE
          </span>
          <h1 className="display-lg" style={{ marginTop: 14 }}>
            Política de Privacidade
          </h1>
          <p className="lead" style={{ marginTop: 16 }}>
            Compromisso da Com4 Data Center com a proteção, integridade e soberania de dados em
            conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).
          </p>
        </div>
      </section>

      <section className="section section-paper">
        <div
          className="container"
          style={{ maxWidth: 780, display: 'flex', flexDirection: 'column', gap: 28 }}
        >
          <article style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 className="display-sm">1. Tratamento de informações</h2>
            <p className="body-copy">
              A Com4 Data Center trata dados fornecidos voluntariamente em canais de diagnóstico e
              atendimento exclusivamente para responder às solicitações comerciais, técnicas e
              contratuais dos clientes e interessados.
            </p>
          </article>

          <article style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 className="display-sm">2. Segurança e soberania em Data Center brasileiro</h2>
            <p className="body-copy">
              Toda a operação de infraestrutura da Com4 está sediada em território brasileiro,
              combinando proteção física em Sala Cofre, controle de acesso, firewalls, IPS, WAF e
              monitoramento contínuo 24/7/365.
            </p>
          </article>

          <article style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 className="display-sm">3. Direitos do titular e canal de contato</h2>
            <p className="body-copy">
              Para solicitar informações, atualização ou exclusão de dados pessoais, entre em
              contato diretamente pelo e-mail <strong>{CONTACT.email}</strong> ou pelo telefone{' '}
              <strong>{CONTACT.phoneMain}</strong> ({CONTACT.address}).
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
