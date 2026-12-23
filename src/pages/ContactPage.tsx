import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT, getWhatsAppUrl } from '../data/siteContent';
import { SEGMENTS } from '../data/segments';
import { Reveal } from '../components/ui/Reveal';
import { useToast } from '../components/ui/ToastContext';
import './ContactPage.css';

export function ContactPage() {
  const { showToast } = useToast();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    segment: 'Saúde',
    focus: 'Nuvem / Servidor Virtual',
    challenge: '',
  });

  const handleCopy = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(`${label} copiado para a área de transferência`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      showToast(`${label}: ${value}`);
    }
  };

  const buildDiagnosticWhatsApp = () => {
    const lines = [
      'Olá, equipe Com4! Gostaria de solicitar um diagnóstico técnico.',
      form.name ? `Nome: ${form.name}` : '',
      form.company ? `Empresa: ${form.company}` : '',
      form.segment ? `Segmento: ${form.segment}` : '',
      form.focus ? `Foco principal: ${form.focus}` : '',
      form.challenge ? `Cenário / desafio: ${form.challenge}` : '',
    ].filter(Boolean);
    return getWhatsAppUrl(lines.join('\n'));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Briefing preparado — pronto para iniciar o atendimento técnico');
  };

  return (
    <div className="contact-page">
      {/* Banner — Diagnóstico */}
      <section className="page-hero section-dark tech-grid-bg">
        <div className="container">
          <div className="contact-hero">
            <span className="mono-label mono-label--dark">
              <span className="status-dot status-dot--live" />
              07 · DIAGNÓSTICO E CONTATO
            </span>
            <h1 className="display-xl">
              Sua infraestrutura está preparada para o{' '}
              <span className="accent-em">próximo desafio?</span>
            </h1>
            <p className="lead">
              Antes de recomendar uma solução, precisamos compreender a realidade da sua empresa.
              Nosso diagnóstico começa pela compreensão dos desafios e necessidades do seu negócio,
              não por uma lista de produtos.
            </p>

            <div className="contact-hero__actions">
              <a
                href={getWhatsAppUrl(
                  'Olá, equipe Com4! Gostaria de solicitar um diagnóstico da nossa infraestrutura.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--lg"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Solicitar diagnóstico pelo WhatsApp</span>
                <ArrowUpRight size={16} className="btn-arrow-ur" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnostic + Channels Split */}
      <section className="section section-paper">
        <div className="container contact-grid">
          {/* Left: Consultative Diagnostic Context + Channels */}
          <Reveal className="contact-info">
            <div className="contact-block">
              <span className="mono-label mono-label--light">COMO COMEÇAMOS</span>
              <h2 className="display-md">Fale com a Com4.</h2>
              <p className="body-copy">
                Nossa equipe começa ouvindo o cliente: como a operação funciona, quais sistemas são
                essenciais, quais dificuldades estão sendo enfrentadas e o que precisa melhorar. A
                partir dessa conversa, avaliamos os requisitos técnicos e as possibilidades de
                infraestrutura, considerando as necessidades do negócio.
              </p>
              <p className="body-copy">
                Entre em contato para conversar sobre soluções, serviços ou atendimento técnico.
              </p>
            </div>

            <div className="channel-list">
              <div className="channel-card">
                <div className="channel-card__icon">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div className="channel-card__body tabular">
                  <span className="mono-label mono-label--muted">TELEFONE</span>
                  <div>
                    <a href={CONTACT.phoneMainHref} className="channel-card__value">
                      {CONTACT.phoneMain}
                    </a>
                    <span className="channel-card__sep"> ou </span>
                    <a href={CONTACT.phoneTollFreeHref} className="channel-card__value">
                      {CONTACT.phoneTollFree}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('phone', CONTACT.phoneMain, 'Telefone')}
                  aria-label="Copiar telefone principal"
                >
                  {copiedKey === 'phone' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              <div className="channel-card">
                <div className="channel-card__icon channel-card__icon--orange">
                  <MessageCircle size={18} aria-hidden="true" />
                </div>
                <div className="channel-card__body tabular">
                  <span className="mono-label mono-label--muted">WHATSAPP</span>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="channel-card__value"
                  >
                    {CONTACT.whatsappDisplay}
                  </a>
                </div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="copy-btn"
                  aria-label="Abrir WhatsApp da Com4"
                >
                  <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="channel-card">
                <div className="channel-card__icon">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div className="channel-card__body">
                  <span className="mono-label mono-label--muted">E-MAIL</span>
                  <a href={CONTACT.emailHref} className="channel-card__value">
                    {CONTACT.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('email', CONTACT.email, 'E-mail')}
                  aria-label="Copiar e-mail"
                >
                  {copiedKey === 'email' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              <div className="channel-card">
                <div className="channel-card__icon">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div className="channel-card__body">
                  <span className="mono-label mono-label--muted">ENDEREÇO · SEDE</span>
                  <p className="channel-card__address">{CONTACT.address}</p>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopy('address', CONTACT.address, 'Endereço')}
                  aria-label="Copiar endereço"
                >
                  {copiedKey === 'address' ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right: Consultative Diagnostic Intake Form */}
          <Reveal delayMs={70} className="contact-form-card">
            <span className="mono-label mono-label--light">BRIEFING INICIAL DA OPERAÇÃO</span>
            <h3 className="display-sm">Conte sobre o seu cenário técnico</h3>
            <p className="body-copy">
              Preencha os pontos principais abaixo para agilizar a análise com nossa equipe de
              engenharia.
            </p>

            {submitted ? (
              <div className="form-success">
                <span className="mono-label mono-label--light">BRIEFING PRONTO</span>
                <h4>Recebemos o resumo do seu cenário, {form.name || 'obrigado'}.</h4>
                <p className="body-copy">
                  Para falar imediatamente com nossa equipe levando todas as informações preenchidas,
                  clique abaixo para abrir o atendimento direto no WhatsApp da Com4 ou envie por
                  e-mail para <strong>{CONTACT.email}</strong>.
                </p>
                <div className="form-success__actions">
                  <a
                    href={buildDiagnosticWhatsApp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--lg"
                  >
                    <span>Enviar briefing no WhatsApp</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="btn btn--ghost-light"
                    onClick={() => setSubmitted(false)}
                  >
                    Editar informações
                  </button>
                </div>
              </div>
            ) : (
              <form className="diagnostic-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label className="field">
                    <span>Seu nome</span>
                    <input
                      type="text"
                      required
                      placeholder="Como devemos chamá-lo"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>Empresa / Organização</span>
                    <input
                      type="text"
                      required
                      placeholder="Nome da empresa"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="field">
                    <span>E-mail corporativo</span>
                    <input
                      type="email"
                      required
                      placeholder="voce@empresa.com.br"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>Telefone / WhatsApp</span>
                    <input
                      type="tel"
                      required
                      placeholder="(16) 99999-9999"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="field">
                    <span>Segmento de atuação</span>
                    <select
                      value={form.segment}
                      onChange={(e) => setForm({ ...form, segment: e.target.value })}
                    >
                      {SEGMENTS.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                      <option value="Outro segmento">Outro segmento</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Frente de interesse</span>
                    <select
                      value={form.focus}
                      onChange={(e) => setForm({ ...form, focus: e.target.value })}
                    >
                      <option>Nuvem / Servidor Virtual</option>
                      <option>Nuvem Privada / IA Privada</option>
                      <option>Nextcloud Com4 / S3 / Backup</option>
                      <option>Servidor Dedicado / Colocation</option>
                      <option>Conectividade / Link Dedicado / LAN-to-LAN</option>
                      <option>DCI / Disaster Recovery (DR)</option>
                      <option>Diagnóstico geral de infraestrutura</option>
                    </select>
                  </label>
                </div>

                <label className="field">
                  <span>Qual operação precisa ser sustentada ou evoluída?</span>
                  <textarea
                    rows={4}
                    required
                    placeholder="Ex.: sistemas essenciais, necessidades de contingência, migração de servidores ou interligação entre unidades..."
                    value={form.challenge}
                    onChange={(e) => setForm({ ...form, challenge: e.target.value })}
                  />
                </label>

                <div className="diagnostic-form__actions">
                  <button type="submit" className="btn btn--primary btn--lg">
                    <span>Entrar em contato</span>
                    <ArrowUpRight size={16} className="btn-arrow-ur" aria-hidden="true" />
                  </button>
                  <a
                    href={buildDiagnosticWhatsApp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost-light btn--lg"
                  >
                    <span>Ir direto ao WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
