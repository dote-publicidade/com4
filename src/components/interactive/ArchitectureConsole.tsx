import { useState } from 'react';
import { Shield, Wind, Zap, Network, Activity } from 'lucide-react';
import './ArchitectureConsole.css';

export type TelemetryTabId = 'thermal' | 'dci' | 'energy';

type ThermalLayer = 'all' | 'cold' | 'racks' | 'hot' | 'faraday';
type DciNode = 'franca' | 'ribeirao' | 'saopaulo';
type EnergyMode = 'normal' | 'contingency';

interface ArchitectureConsoleProps {
  initialTab?: TelemetryTabId;
  compact?: boolean;
}

const THERMAL_LAYER_INFO: Record<
  ThermalLayer,
  { label: string; title: string; detail: string }
> = {
  all: {
    label: 'Visão geral',
    title: 'Sala Cofre · Fluxo de ar de precisão',
    detail:
      'Duas fileiras de racks com corredor frio central insuflado pelo piso elevado e extração do ar aquecido pelos corredores laterais até o forro técnico.',
  },
  cold: {
    label: 'Corredor frio',
    title: 'Insuflamento controlado pelo piso elevado',
    detail:
      'O ar climatizado entra pela base do corredor central mantendo temperatura e umidade estáveis na entrada frontal de todos os servidores.',
  },
  racks: {
    label: 'Racks (2 × 10)',
    title: 'Organização técnica em duas fileiras',
    detail:
      'Servidores, storage e ativos de rede organizados em racks com distribuição elétrica planejada e acesso dedicado para manutenção.',
  },
  hot: {
    label: 'Corredor quente',
    title: 'Contenção e exaustão térmica lateral',
    detail:
      'O calor gerado pelos equipamentos é conduzido para os corredores externos e recolhido pelas grelhas superiores sem misturar com o ar frio.',
  },
  faraday: {
    label: 'Gaiola de Faraday',
    title: 'Blindagem física e eletromagnética perimetral',
    detail:
      'Porta-cofre e gaiola de Faraday envolvem todo o perímetro da Sala Cofre, reduzindo a exposição a interferências eletromagnéticas externas.',
  },
};

const DCI_NODE_INFO: Record<
  DciNode,
  { city: string; role: string; tag: string; detail: string }
> = {
  franca: {
    city: 'Franca · SP',
    role: 'Matriz & Sala Cofre DC0',
    tag: 'NÚCLEO OPERACIONAL',
    detail:
      'Sede própria de 1.250 m² próxima a duas subestações elétricas, abrigando Sala Cofre, nuvem hiperconvergente, NOC 24/7/365 e Engenharia Nível 3.',
  },
  ribeirao: {
    city: 'Ribeirão Preto · SP',
    role: 'Interconexão Regional DCI',
    tag: 'CORREDOR INTERIOR',
    detail:
      'Ponto estratégico do corredor digital paulista, ampliando capilaridade óptica, rotas redundantes e proximidade para operações corporativas da região.',
  },
  saopaulo: {
    city: 'São Paulo · SP',
    role: 'Interconexão Metropolitana & Contingência',
    tag: 'CORREDOR CAPITAL',
    detail:
      'Interligação direta com ecossistema de Data Centers na capital para replicação geográfica, Disaster Recovery (DR) e baixa latência nacional.',
  },
};

export function ArchitectureConsole({
  initialTab = 'thermal',
  compact = false,
}: ArchitectureConsoleProps) {
  const [activeTab, setActiveTab] = useState<TelemetryTabId>(initialTab);
  const [thermalLayer, setThermalLayer] = useState<ThermalLayer>('all');
  const [dciNode, setDciNode] = useState<DciNode>('franca');
  const [energyMode, setEnergyMode] = useState<EnergyMode>('normal');

  return (
    <div className={`arch-console ${compact ? 'arch-console--compact' : ''}`}>
      {/* Console Top Header & Segmented Switcher */}
      <div className="arch-console__header">
        <div className="arch-console__brand">
          <span className="status-dot status-dot--live" aria-hidden="true" />
          <span className="mono-label mono-label--dark">
            COM4 · ARQUITETURA OPERACIONAL
          </span>
        </div>

        <div className="arch-console__tabs" role="tablist" aria-label="Sistemas do Data Center">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'thermal'}
            className={`arch-tab ${activeTab === 'thermal' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('thermal')}
          >
            <Wind size={14} aria-hidden="true" />
            <span>Sala Cofre · Fluxo de Ar</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'dci'}
            className={`arch-tab ${activeTab === 'dci' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('dci')}
          >
            <Network size={14} aria-hidden="true" />
            <span>Corredor Digital DCI</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'energy'}
            className={`arch-tab ${activeTab === 'energy' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('energy')}
          >
            <Zap size={14} aria-hidden="true" />
            <span>Energia N+1 &amp; Solar</span>
          </button>
        </div>
      </div>

      {/* TAB 01: SALA COFRE & FLUXO DE AR */}
      {activeTab === 'thermal' && (
        <div className="arch-console__body" role="tabpanel">
          <div className="arch-stage">
            <div className="arch-stage__topbar">
              <span className="mono-label mono-label--muted">
                DC0 · SALA COFRE · 2 FILEIRAS DE RACKS
              </span>
              <span className="arch-pill tabular">Δ +8,1 °C CONTIDO</span>
            </div>

            <svg
              viewBox="0 0 680 390"
              className="arch-svg"
              role="img"
              aria-label="Esquema isométrico da Sala Cofre mostrando corredor frio central, racks e corredores quentes laterais"
            >
              <defs>
                <linearGradient id="coldAirGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="hotAirGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#fe7200" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#ffa90e" stopOpacity="0.42" />
                </linearGradient>
                <linearGradient id="rackFace" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#26282e" />
                  <stop offset="100%" stopColor="#141519" />
                </linearGradient>
              </defs>

              {/* Subtle architectural floor grid */}
              <g opacity="0.14" stroke="#ffffff" strokeWidth="0.6">
                <line x1="60" y1="315" x2="620" y2="315" />
                <line x1="100" y1="340" x2="580" y2="340" />
                <line x1="140" y1="290" x2="540" y2="290" />
              </g>

              {/* Raised floor plenum (Piso elevado) */}
              <g
                className={`svg-layer ${
                  thermalLayer === 'all' || thermalLayer === 'cold' ? 'is-focus' : 'is-dim'
                }`}
              >
                <polygon
                  points="110,305 570,305 615,342 65,342"
                  fill="rgba(56, 189, 248, 0.1)"
                  stroke="rgba(56, 189, 248, 0.45)"
                  strokeWidth="1.2"
                />
                <text
                  x="340"
                  y="328"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  letterSpacing="1.6"
                >
                  PISO ELEVADO · INSUFLAMENTO DE AR FRIO
                </text>
              </g>

              {/* Hot Aisle Left & Right */}
              <g
                className={`svg-layer ${
                  thermalLayer === 'all' || thermalLayer === 'hot' ? 'is-focus' : 'is-dim'
                }`}
              >
                {/* Left Hot Corridor */}
                <polygon
                  points="115,112 205,112 205,305 115,305"
                  fill="url(#hotAirGrad)"
                  stroke="rgba(254, 114, 0, 0.35)"
                  strokeDasharray="4 4"
                />
                {/* Right Hot Corridor */}
                <polygon
                  points="475,112 565,112 565,305 475,305"
                  fill="url(#hotAirGrad)"
                  stroke="rgba(254, 114, 0, 0.35)"
                  strokeDasharray="4 4"
                />
                {/* Ceiling Hot Plenum */}
                <polygon
                  points="115,64 565,64 595,112 85,112"
                  fill="rgba(254, 114, 0, 0.14)"
                  stroke="rgba(255, 169, 14, 0.52)"
                  strokeWidth="1.2"
                />
                <text
                  x="340"
                  y="93"
                  textAnchor="middle"
                  fill="#ffa90e"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                  letterSpacing="1.6"
                >
                  GRELHAS DO TETO E FORRO · RETORNO DE AR QUENTE
                </text>

                {/* Rising warm flow vectors */}
                <path
                  d="M160 280 L160 132"
                  stroke="#ffa90e"
                  strokeWidth="1.8"
                  strokeDasharray="6 6"
                  className="flow-up"
                />
                <path
                  d="M520 280 L520 132"
                  stroke="#ffa90e"
                  strokeWidth="1.8"
                  strokeDasharray="6 6"
                  className="flow-up"
                />
              </g>

              {/* Cold Aisle Center */}
              <g
                className={`svg-layer ${
                  thermalLayer === 'all' || thermalLayer === 'cold' ? 'is-focus' : 'is-dim'
                }`}
              >
                <rect
                  x="292"
                  y="126"
                  width="96"
                  height="179"
                  rx="3"
                  fill="url(#coldAirGrad)"
                  stroke="rgba(56, 189, 248, 0.55)"
                  strokeWidth="1.2"
                />
                <path
                  d="M340 295 L340 148"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="flow-up"
                />
                <path
                  d="M322 215 L278 215"
                  stroke="#7dd3fc"
                  strokeWidth="1.4"
                  strokeDasharray="3 4"
                />
                <path
                  d="M358 215 L402 215"
                  stroke="#7dd3fc"
                  strokeWidth="1.4"
                  strokeDasharray="3 4"
                />
                <text
                  x="340"
                  y="142"
                  textAnchor="middle"
                  fill="#e0f2fe"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                  letterSpacing="1.4"
                >
                  CORREDOR FRIO
                </text>
              </g>

              {/* Left & Right Rack Banks (2 rows of 10 racks perspective) */}
              <g
                className={`svg-layer ${
                  thermalLayer === 'all' || thermalLayer === 'racks' ? 'is-focus' : 'is-dim'
                }`}
              >
                {/* Left Rack Bank */}
                <rect
                  x="208"
                  y="122"
                  width="80"
                  height="183"
                  rx="4"
                  fill="url(#rackFace)"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.2"
                />
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <g key={`l-${i}`} transform={`translate(216, ${134 + i * 20})`}>
                    <rect width="64" height="13" rx="2" fill="#0d0e11" stroke="rgba(255,255,255,0.1)" />
                    <circle cx="8" cy="6.5" r="1.8" fill="#38bdf8" />
                    <circle cx="15" cy="6.5" r="1.8" fill="#22c55e" opacity="0.8" />
                    <rect x="26" y="5" width="30" height="3" rx="1" fill="rgba(255,255,255,0.12)" />
                  </g>
                ))}

                {/* Right Rack Bank */}
                <rect
                  x="392"
                  y="122"
                  width="80"
                  height="183"
                  rx="4"
                  fill="url(#rackFace)"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.2"
                />
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <g key={`r-${i}`} transform={`translate(400, ${134 + i * 20})`}>
                    <rect width="64" height="13" rx="2" fill="#0d0e11" stroke="rgba(255,255,255,0.1)" />
                    <circle cx="8" cy="6.5" r="1.8" fill="#38bdf8" />
                    <circle cx="15" cy="6.5" r="1.8" fill="#22c55e" opacity="0.8" />
                    <rect x="26" y="5" width="30" height="3" rx="1" fill="rgba(255,255,255,0.12)" />
                  </g>
                ))}

                <text
                  x="248"
                  y="300"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.65)"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                >
                  FILEIRA A · 10 RACKS
                </text>
                <text
                  x="432"
                  y="300"
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.65)"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                >
                  FILEIRA B · 10 RACKS
                </text>
              </g>

              {/* Faraday Cage Perimeter */}
              <g
                className={`svg-layer ${
                  thermalLayer === 'faraday' ? 'is-focus' : thermalLayer === 'all' ? 'is-subtle' : 'is-dim'
                }`}
              >
                <rect
                  x="76"
                  y="44"
                  width="528"
                  height="312"
                  rx="8"
                  fill="none"
                  stroke="#fe7200"
                  strokeWidth={thermalLayer === 'faraday' ? '2.2' : '1.1'}
                  strokeDasharray="8 5"
                />
                <text
                  x="90"
                  y="36"
                  fill="#ffa90e"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                  letterSpacing="1.4"
                >
                  PERÍMETRO BLINDADO · GAIOLA DE FARADAY + PORTA-COFRE
                </text>
              </g>
            </svg>

            {/* Layer selectors */}
            <div className="arch-controls">
              {(Object.keys(THERMAL_LAYER_INFO) as ThermalLayer[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`arch-chip ${thermalLayer === key ? 'is-active' : ''}`}
                  onClick={() => setThermalLayer(key)}
                >
                  {THERMAL_LAYER_INFO[key].label}
                </button>
              ))}
            </div>
          </div>

          <aside className="arch-telemetry">
            <div className="arch-metrics">
              <div className="arch-metric arch-metric--cold">
                <span className="mono-label mono-label--muted">ÁREA FRIA</span>
                <div className="arch-metric__value tabular">22,1 °C</div>
                <div className="arch-metric__sub tabular">43,7% umidade · Normal</div>
              </div>

              <div className="arch-metric arch-metric--hot">
                <span className="mono-label mono-label--muted">ÁREA QUENTE</span>
                <div className="arch-metric__value tabular">30,2 °C</div>
                <div className="arch-metric__sub tabular">26,9% umidade · Normal</div>
              </div>
            </div>

            <div className="arch-detail-card">
              <span className="mono-label mono-label--dark">
                <Shield size={12} aria-hidden="true" />
                CAMADA SELECIONADA
              </span>
              <h3 className="arch-detail-card__title">
                {THERMAL_LAYER_INFO[thermalLayer].title}
              </h3>
              <p className="arch-detail-card__body">
                {THERMAL_LAYER_INFO[thermalLayer].detail}
              </p>
            </div>

            <div className="arch-facts tabular">
              <div>
                <span>Monitoramento</span>
                <strong>24/7/365 + IA</strong>
              </div>
              <div>
                <span>Inspeção presencial</span>
                <strong>A cada 3 horas</strong>
              </div>
              <div>
                <span>Verificação</span>
                <strong>Digital + Mecânica</strong>
              </div>
            </div>

            <p className="arch-disclaimer">
              Esquema ilustrativo baseado na arquitetura de monitoramento da Sala Cofre Com4.
            </p>
          </aside>
        </div>
      )}

      {/* TAB 02: CORREDOR DIGITAL DCI */}
      {activeTab === 'dci' && (
        <div className="arch-console__body" role="tabpanel">
          <div className="arch-stage">
            <div className="arch-stage__topbar">
              <span className="mono-label mono-label--muted">
                DCI · DATA CENTER INTERCONNECTION
              </span>
              <span className="arch-pill tabular">FRANCA · RIBEIRÃO PRETO · SÃO PAULO</span>
            </div>

            <svg
              viewBox="0 0 680 390"
              className="arch-svg"
              role="img"
              aria-label="Diagrama radial do corredor digital DCI da Com4 conectando Franca, Ribeirão Preto e São Paulo"
            >
              <defs>
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fe7200" stopOpacity="0.34" />
                  <stop offset="60%" stopColor="#fe7200" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#fe7200" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Radial Glow */}
              <circle cx="340" cy="195" r="158" fill="url(#coreGlow)" />

              {/* Concentric technical rings */}
              <circle
                cx="340"
                cy="195"
                r="118"
                fill="none"
                stroke="rgba(255, 169, 14, 0.22)"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              <circle
                cx="340"
                cy="195"
                r="92"
                fill="none"
                stroke="rgba(254, 114, 0, 0.4)"
                strokeWidth="1.2"
              />
              <circle
                cx="340"
                cy="195"
                r="70"
                fill="rgba(11, 11, 10, 0.88)"
                stroke="rgba(255, 255, 255, 0.14)"
                strokeWidth="1.2"
              />

              {/* Subtle orbital sweep arc */}
              <path
                d="M 340 103 A 92 92 0 0 1 432 195"
                fill="none"
                stroke="#ffa90e"
                strokeWidth="3"
                strokeLinecap="round"
                className="orbital-sweep"
              />

              {/* Center Core Badge */}
              <text
                x="340"
                y="191"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="22"
                fontWeight="600"
                fontFamily="var(--font-brand)"
                letterSpacing="-0.5"
              >
                COM<tspan fill="#fe7200">4</tspan>
              </text>
              <text
                x="340"
                y="212"
                textAnchor="middle"
                fill="#ffa90e"
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="2"
              >
                365 / 24 / 7
              </text>

              {/* Fiber path to Franca (Left) */}
              <path
                d="M 248 195 L 188 195 L 160 156 L 84 156"
                fill="none"
                stroke={dciNode === 'franca' ? '#ffa90e' : 'rgba(255,255,255,0.28)'}
                strokeWidth={dciNode === 'franca' ? '2.2' : '1.4'}
              />
              <path
                d="M 248 195 L 188 195 L 160 156 L 84 156"
                fill="none"
                stroke="#fe7200"
                strokeWidth="2.4"
                strokeDasharray="12 180"
                className="fiber-pulse"
              />

              {/* Fiber path to Ribeirão Preto (Top Right) */}
              <path
                d="M 432 195 L 492 195 L 520 144 L 594 144"
                fill="none"
                stroke={dciNode === 'ribeirao' ? '#ffa90e' : 'rgba(255,255,255,0.28)'}
                strokeWidth={dciNode === 'ribeirao' ? '2.2' : '1.4'}
              />
              <path
                d="M 432 195 L 492 195 L 520 144 L 594 144"
                fill="none"
                stroke="#fe7200"
                strokeWidth="2.4"
                strokeDasharray="12 180"
                className="fiber-pulse"
              />

              {/* Fiber path to São Paulo (Bottom Right) */}
              <path
                d="M 432 204 L 486 204 L 520 256 L 594 256"
                fill="none"
                stroke={dciNode === 'saopaulo' ? '#ffa90e' : 'rgba(255,255,255,0.28)'}
                strokeWidth={dciNode === 'saopaulo' ? '2.2' : '1.4'}
              />
              <path
                d="M 432 204 L 486 204 L 520 256 L 594 256"
                fill="none"
                stroke="#ffa90e"
                strokeWidth="2.4"
                strokeDasharray="12 180"
                className="fiber-pulse-slow"
              />

              {/* Interactive Node: Franca */}
              <g
                className="dci-svg-node"
                onClick={() => setDciNode('franca')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setDciNode('franca')}
              >
                <rect
                  x="64"
                  y="146"
                  width="20"
                  height="20"
                  rx="4"
                  fill={dciNode === 'franca' ? '#fe7200' : '#141413'}
                  stroke="#ffa90e"
                  strokeWidth="1.6"
                />
                <text
                  x="64"
                  y="134"
                  fill="#ffffff"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                  letterSpacing="1.2"
                >
                  FRANCA
                </text>
                <text
                  x="64"
                  y="182"
                  fill="rgba(255,255,255,0.58)"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  DC0 · MATRIZ
                </text>
              </g>

              {/* Interactive Node: Ribeirão Preto */}
              <g
                className="dci-svg-node"
                onClick={() => setDciNode('ribeirao')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setDciNode('ribeirao')}
              >
                <rect
                  x="594"
                  y="134"
                  width="20"
                  height="20"
                  rx="4"
                  fill={dciNode === 'ribeirao' ? '#fe7200' : '#141413'}
                  stroke="#ffa90e"
                  strokeWidth="1.6"
                />
                <text
                  x="614"
                  y="122"
                  textAnchor="end"
                  fill="#ffffff"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                  letterSpacing="1.2"
                >
                  RIBEIRÃO PRETO
                </text>
                <text
                  x="614"
                  y="170"
                  textAnchor="end"
                  fill="rgba(255,255,255,0.58)"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  CORREDOR INTERIOR
                </text>
              </g>

              {/* Interactive Node: São Paulo */}
              <g
                className="dci-svg-node"
                onClick={() => setDciNode('saopaulo')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setDciNode('saopaulo')}
              >
                <rect
                  x="594"
                  y="246"
                  width="20"
                  height="20"
                  rx="4"
                  fill={dciNode === 'saopaulo' ? '#fe7200' : '#141413'}
                  stroke="#ffa90e"
                  strokeWidth="1.6"
                />
                <text
                  x="614"
                  y="234"
                  textAnchor="end"
                  fill="#ffffff"
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                  letterSpacing="1.2"
                >
                  SÃO PAULO
                </text>
                <text
                  x="614"
                  y="282"
                  textAnchor="end"
                  fill="rgba(255,255,255,0.58)"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  INTERCONEXÃO CAPITAL
                </text>
              </g>
            </svg>

            <div className="arch-controls">
              {(Object.keys(DCI_NODE_INFO) as DciNode[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className={`arch-chip ${dciNode === key ? 'is-active' : ''}`}
                  onClick={() => setDciNode(key)}
                >
                  {DCI_NODE_INFO[key].city}
                </button>
              ))}
            </div>
          </div>

          <aside className="arch-telemetry">
            <div className="arch-detail-card">
              <span className="mono-label mono-label--dark">
                <Activity size={12} aria-hidden="true" />
                {DCI_NODE_INFO[dciNode].tag}
              </span>
              <h3 className="arch-detail-card__title">{DCI_NODE_INFO[dciNode].city}</h3>
              <p className="arch-detail-card__subtitle">{DCI_NODE_INFO[dciNode].role}</p>
              <p className="arch-detail-card__body">{DCI_NODE_INFO[dciNode].detail}</p>
            </div>

            <div className="arch-facts tabular">
              <div>
                <span>Topologia</span>
                <strong>Rede óptica própria</strong>
              </div>
              <div>
                <span>Aplicações</span>
                <strong>DCI · DR · LAN-to-LAN</strong>
              </div>
              <div>
                <span>Eixo geográfico</span>
                <strong>Interior ↔ Capital</strong>
              </div>
            </div>

            <p className="arch-disclaimer">
              Corredor digital interligando Data Centers entre Franca, Ribeirão Preto e São Paulo.
            </p>
          </aside>
        </div>
      )}

      {/* TAB 03: ENERGIA N+1 & SOLAR */}
      {activeTab === 'energy' && (
        <div className="arch-console__body" role="tabpanel">
          <div className="arch-stage">
            <div className="arch-stage__topbar">
              <span className="mono-label mono-label--muted">
                MONITOR ELÉTRICO · ARQUITETURA N+1 &amp; GREEN IT
              </span>
              <span
                className={`arch-pill tabular ${
                  energyMode === 'contingency' ? 'arch-pill--amber' : ''
                }`}
              >
                {energyMode === 'normal'
                  ? 'OPERAÇÃO NORMAL · BIDIRECIONAL'
                  : 'CONTINGÊNCIA ATIVA · ZERO INTERRUPÇÃO'}
              </span>
            </div>

            <svg
              viewBox="0 0 680 390"
              className="arch-svg"
              role="img"
              aria-label="Esquema de redundância elétrica N+1 da Com4 com subestação, energia solar, nobreaks, geradores e sede Com4"
            >
              {/* Grid Power / Subestação */}
              <g opacity={energyMode === 'normal' ? '1' : '0.35'}>
                <rect
                  x="48"
                  y="148"
                  width="136"
                  height="88"
                  rx="8"
                  fill="#14161a"
                  stroke={energyMode === 'normal' ? 'rgba(56,189,248,0.55)' : 'rgba(255,255,255,0.16)'}
                  strokeWidth="1.4"
                />
                <text
                  x="116"
                  y="179"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  REDE ELÉTRICA
                </text>
                <text
                  x="116"
                  y="198"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  2 SUBESTAÇÕES
                </text>
                <text
                  x="116"
                  y="218"
                  textAnchor="middle"
                  fill={energyMode === 'normal' ? '#22c55e' : '#ef4444'}
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  {energyMode === 'normal' ? '● ATIVA' : '○ SIMULAÇÃO OFF'}
                </text>
              </g>

              {/* Solar Generation (Top) */}
              <g>
                <rect
                  x="252"
                  y="40"
                  width="176"
                  height="68"
                  rx="8"
                  fill="#14161a"
                  stroke="rgba(34, 197, 94, 0.5)"
                  strokeWidth="1.4"
                />
                <text
                  x="340"
                  y="68"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  USINAS SOLARES
                </text>
                <text
                  x="340"
                  y="88"
                  textAnchor="middle"
                  fill="#86efac"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  FOTOVOLTAICO · GREEN IT
                </text>
              </g>

              {/* Nobreaks N+1 & Generators (Center) */}
              <g>
                <rect
                  x="252"
                  y="148"
                  width="176"
                  height="88"
                  rx="8"
                  fill={energyMode === 'contingency' ? 'rgba(254, 114, 0, 0.14)' : '#14161a'}
                  stroke={energyMode === 'contingency' ? '#fe7200' : 'rgba(255,169,14,0.45)'}
                  strokeWidth="1.6"
                />
                <text
                  x="340"
                  y="178"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="var(--font-mono)"
                >
                  NOBREAKS N+1
                </text>
                <text
                  x="340"
                  y="197"
                  textAnchor="middle"
                  fill="#ffa90e"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  BATERIAS + GERADORES
                </text>
                <text
                  x="340"
                  y="218"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  {energyMode === 'contingency' ? '● ASSUMINDO CARGA' : '● EM PRONTIDÃO'}
                </text>
              </g>

              {/* COM4 Building Monolith (Right — echoes Consumo Energia.mp4) */}
              <g>
                <rect
                  x="492"
                  y="118"
                  width="142"
                  height="148"
                  rx="8"
                  fill="#18191d"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1.4"
                />
                {/* Signature Orange "4" Facade Block */}
                <rect x="504" y="132" width="44" height="120" rx="4" fill="#fe7200" />
                <text
                  x="526"
                  y="206"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="44"
                  fontWeight="600"
                  fontFamily="var(--font-brand)"
                >
                  4
                </text>
                <text
                  x="590"
                  y="168"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="var(--font-brand)"
                >
                  PRÉDIO
                </text>
                <text
                  x="590"
                  y="186"
                  textAnchor="middle"
                  fill="#ffa90e"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                >
                  COM4 DC0
                </text>
                <text
                  x="590"
                  y="220"
                  textAnchor="middle"
                  fill="#22c55e"
                  fontSize="9.5"
                  fontFamily="var(--font-mono)"
                >
                  ● 100% ESTÁVEL
                </text>
              </g>

              {/* Power Lines */}
              <line
                x1="184"
                y1="192"
                x2="252"
                y2="192"
                stroke={energyMode === 'normal' ? '#38bdf8' : 'rgba(255,255,255,0.16)'}
                strokeWidth="2.2"
                strokeDasharray={energyMode === 'normal' ? '6 6' : '3 5'}
                className={energyMode === 'normal' ? 'flow-right' : ''}
              />
              <line
                x1="340"
                y1="108"
                x2="340"
                y2="148"
                stroke="#22c55e"
                strokeWidth="2"
                strokeDasharray="5 5"
                className="flow-down"
              />
              <line
                x1="428"
                y1="192"
                x2="492"
                y2="192"
                stroke="#fe7200"
                strokeWidth="2.6"
                strokeDasharray="6 6"
                className="flow-right"
              />

              {/* Bottom annotation */}
              <text
                x="340"
                y="324"
                textAnchor="middle"
                fill="rgba(255,255,255,0.52)"
                fontSize="10"
                fontFamily="var(--font-mono)"
                letterSpacing="1.2"
              >
                ARQUITETURA ELÉTRICA N+1 · PROTEÇÃO CONTÍNUA PARA SALA COFRE E RACKS
              </text>
            </svg>

            <div className="arch-controls">
              <button
                type="button"
                className={`arch-chip ${energyMode === 'normal' ? 'is-active' : ''}`}
                onClick={() => setEnergyMode('normal')}
              >
                Operação normal + Solar
              </button>
              <button
                type="button"
                className={`arch-chip ${energyMode === 'contingency' ? 'is-active' : ''}`}
                onClick={() => setEnergyMode('contingency')}
              >
                Simular falha da rede → Contingência N+1
              </button>
            </div>
          </div>

          <aside className="arch-telemetry">
            <div className="arch-metrics">
              <div className="arch-metric">
                <span className="mono-label mono-label--muted">ARQUITETURA</span>
                <div className="arch-metric__value tabular">N + 1</div>
                <div className="arch-metric__sub">Capacidade redundante ativa</div>
              </div>
              <div className="arch-metric arch-metric--green">
                <span className="mono-label mono-label--muted">SUSTENTABILIDADE</span>
                <div className="arch-metric__value tabular">2 Usinas</div>
                <div className="arch-metric__sub">Geração solar + cobertura FV</div>
              </div>
            </div>

            <div className="arch-detail-card">
              <span className="mono-label mono-label--dark">
                <Zap size={12} aria-hidden="true" />
                {energyMode === 'normal' ? 'REGIME REGULAR' : 'CONTINGÊNCIA AUTOMÁTICA'}
              </span>
              <h3 className="arch-detail-card__title">
                {energyMode === 'normal'
                  ? 'Suprimento estável apoiado por energia solar'
                  : 'Nobreaks e geradores assumem sem queda'}
              </h3>
              <p className="arch-detail-card__body">
                {energyMode === 'normal'
                  ? 'Localizada próxima a duas subestações elétricas, a sede opera com monitoramento trifásico contínuo e geração própria por meio de duas usinas solares e painéis fotovoltaicos.'
                  : 'Em interrupções da rede externa, bancos de baterias e nobreaks em arquitetura N+1 mantêm a carga instantaneamente enquanto os geradores assumem a continuidade do Data Center.'}
              </p>
            </div>

            <p className="arch-disclaimer">
              Representação esquemática da redundância elétrica N+1 e geração solar da Com4.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
