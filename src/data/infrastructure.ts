import { asset } from '../utils/asset';

export interface InfraSubsection {
  title?: string;
  body?: string;
  bullets?: { label: string; detail: string }[];
}

export interface InfraPillar {
  id: string;
  number: string;
  title: string;
  headline: string;
  subheadline?: string;
  summary: string;
  expanded: InfraSubsection[];
  image: string;
  imageAlt: string;
  telemetryTab?: 'thermal' | 'dci' | 'energy';
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  tag: string;
  caption: string;
}

export const INFRA_PILLARS: InfraPillar[] = [
  {
    id: 'estrutura-fisica',
    number: '01',
    title: 'Estrutura física',
    headline: 'Segurança planejada desde a construção.',
    summary:
      'O Data Center da Com4 foi projetado para abrigar operações críticas, com ambientes especializados, controle de acesso e recursos de proteção física para os equipamentos.',
    image: asset('assets/photos/datacenter-2000.webp'),
    imageAlt: 'Corredor de racks do Data Center da Com4',
    telemetryTab: 'thermal',
    expanded: [
      {
        title: 'Sala Cofre',
        body: 'A Sala Cofre abriga equipamentos responsáveis pelo processamento e armazenamento de informações dos clientes. Sua estrutura conta com porta-cofre e uma gaiola de Faraday que envolve todo o perímetro da sala, contribuindo para reduzir a exposição a interferências eletromagnéticas externas.',
      },
      {
        title: 'Controle de acesso',
        body: 'A circulação nos ambientes técnicos é restrita por mecanismos de controle de acesso, que ajudam a impedir a entrada de pessoas não autorizadas.',
      },
      {
        title: 'Ambientes técnicos',
        body: 'Servidores, sistemas de armazenamento e equipamentos de rede são organizados em racks, com disposição planejada para distribuição elétrica, circulação de ar e acesso para manutenção.',
      },
    ],
  },
  {
    id: 'energia-contingencia',
    number: '02',
    title: 'Energia e contingência',
    headline: 'Redundância elétrica para sistemas críticos.',
    summary:
      'A Com4 utiliza arquitetura N+1, com nobreaks, bancos de baterias e geradores integrados à infraestrutura do Data Center.',
    image: asset('assets/photos/_MG_3887.jpg'),
    imageAlt: 'Sistema gerador de contingência elétrica da Com4',
    telemetryTab: 'energy',
    expanded: [
      {
        body: 'A arquitetura N+1 prevê capacidade adicional em relação à necessária para o funcionamento da operação, reduzindo a dependência de um único componente.',
      },
      {
        body: 'Os nobreaks e bancos de baterias oferecem suporte ao fornecimento elétrico durante determinadas ocorrências, enquanto os geradores integram os recursos de contingência para interrupções da rede.',
      },
      {
        body: 'A equipe técnica acompanha as condições desses sistemas e atua conforme os procedimentos operacionais estabelecidos.',
      },
    ],
  },
  {
    id: 'climatizacao-ambiente',
    number: '03',
    title: 'Climatização e ambiente',
    headline: 'Condições controladas para o funcionamento dos equipamentos.',
    summary:
      'A climatização de precisão e o gerenciamento do fluxo de ar ajudam a manter a temperatura e a umidade adequadas nos ambientes técnicos.',
    image: asset('assets/photos/IMG_0094.jpg'),
    imageAlt: 'Corredor técnico climatizado do Data Center Com4',
    telemetryTab: 'thermal',
    expanded: [
      {
        body: 'Servidores e sistemas de armazenamento geram calor continuamente. Variações ambientais podem afetar seu funcionamento e sua vida útil.',
      },
      {
        body: 'Na Com4, sensores instalados nos equipamentos e na Sala Cofre acompanham temperatura e umidade.',
      },
      {
        body: 'Instrumentos digitais e mecânicos oferecem meios complementares de verificação, permitindo identificar alterações que exijam avaliação ou intervenção técnica.',
      },
    ],
  },
  {
    id: 'conectividade',
    number: '04',
    title: 'Conectividade',
    headline: 'Rede própria para conectar diferentes operações.',
    summary:
      'A infraestrutura de fibra óptica da Com4 atende necessidades de acesso e transmissão de dados, incluindo a comunicação entre empresas, unidades e Data Centers.',
    image: asset('assets/photos/fachada-com4.jpg'),
    imageAlt: 'Sede Com4 Data Center em Franca conectada ao corredor digital',
    telemetryTab: 'dci',
    expanded: [
      {
        body: 'A Com4 conta com rede própria de fibra óptica e recursos de interconexão utilizados em diferentes projetos empresariais.',
      },
      {
        body: 'Entre os diferenciais está o corredor digital que interliga Data Centers em Franca, Ribeirão Preto e São Paulo, ampliando as possibilidades de arquitetura e comunicação entre ambientes.',
      },
      {
        body: 'Essa estrutura permite desenvolver soluções de conectividade adaptadas às necessidades de cada operação, com foco em estabilidade, segurança e continuidade na transmissão de dados.',
      },
    ],
  },
  {
    id: 'infraestrutura-computacional',
    number: '05',
    title: 'Infraestrutura computacional',
    headline: 'Processamento, armazenamento e virtualização integrados.',
    summary:
      'Infraestrutura hiperconvergente, projetada para oferecer desempenho, escalabilidade e alta disponibilidade.',
    image: asset('assets/photos/IMG_0090.jpg'),
    imageAlt: 'Servidores e módulos de armazenamento corporativo em rack na Com4',
    expanded: [
      {
        body: 'A Com4 utiliza inteligência artificial integrada aos sistemas de monitoramento para auxiliar na análise das condições operacionais, identificar possíveis anormalidades e apoiar a atuação proativa da equipe de engenharia, tornando os processos de análise e resposta mais ágeis e eficientes.',
      },
      {
        body: 'A hiperconvergência integra processamento, armazenamento e virtualização em uma arquitetura unificada, facilitando o gerenciamento dos recursos e a expansão da capacidade conforme a necessidade.',
      },
      {
        body: 'Com acompanhamento de engenharia especializada e monitoramento contínuo, essa estrutura sustenta diferentes aplicações, desde servidores virtuais e ambientes dedicados até sistemas corporativos de missão crítica.',
      },
    ],
  },
  {
    id: 'seguranca',
    number: '06',
    title: 'Segurança',
    headline: 'Proteção integrada em diferentes camadas.',
    summary:
      'A Com4 combina segurança física e digital, controle de acesso, monitoramento contínuo e recursos de cibersegurança para proteger a infraestrutura e reduzir riscos às operações.',
    image: asset('assets/photos/IMG_0084.jpg'),
    imageAlt: 'Racks de armazenamento e segurança operacional da Com4',
    expanded: [
      {
        body: 'A segurança do Data Center da Com4 é baseada em uma abordagem de proteção em múltiplas camadas, integrando recursos físicos, tecnológicos e procedimentos operacionais.',
      },
      {
        title: 'Recursos de segurança digital',
        bullets: [
          { label: 'Firewalls', detail: 'controle do tráfego de rede conforme regras de segurança.' },
          { label: 'IPS', detail: 'identificação e prevenção de determinadas tentativas de intrusão.' },
          { label: 'WAF', detail: 'proteção de aplicações web contra tipos específicos de ataques.' },
          {
            label: 'Filtros antispam',
            detail: 'identificação e filtragem de mensagens indesejadas ou potencialmente maliciosas.',
          },
        ],
      },
      {
        body: 'Essas tecnologias atuam em conjunto com sistemas de monitoramento contínuo e com o acompanhamento de uma equipe técnica especializada, permitindo identificar anormalidades, avaliar riscos e agir preventivamente para preservar a integridade e a disponibilidade da infraestrutura.',
      },
    ],
  },
  {
    id: 'operacao-monitoramento',
    number: '07',
    title: 'Operação e monitoramento',
    headline: 'O alerta é só o começo.',
    subheadline: 'Tecnologia para detectar. Engenharia para decidir.',
    summary:
      'A infraestrutura é acompanhada continuamente por sistemas digitais, inteligência artificial, alertas analógicos e inspeções presenciais.',
    image: asset('assets/photos/monitoramento-set-2026.jpg'),
    imageAlt: 'Central de monitoramento contínuo da Com4 Data Center',
    expanded: [
      {
        title: 'Monitoramento contínuo',
        body: 'A infraestrutura da Com4 é monitorada 24 horas por dia, 7 dias por semana e 365 dias por ano, por sistemas integrados à inteligência artificial e sensores digitais e analógicos. Uma operação que combina tecnologia, procedimentos preventivos e engenharia especializada.',
      },
      {
        title: 'Inteligência artificial',
        body: 'A inteligência artificial está integrada a mais de 70 sistemas de monitoramento, ampliando a capacidade de análise e identificação preventiva de anormalidades. A tecnologia organiza e correlaciona informações, tornando os processos de análise e resposta mais ágeis e eficientes, sem substituir a experiência dos profissionais responsáveis pelas decisões técnicas.',
      },
      {
        title: 'Alertas analógicos',
        body: 'Além dos sistemas digitais, sensores e mecanismos analógicos de monitoramento e alerta acrescentam uma camada de redundância à operação. Esses recursos acompanham condições críticas da infraestrutura e sinalizam anormalidades, oferecendo mecanismos alternativos de verificação e alerta.',
      },
      {
        title: 'Checklists presenciais',
        body: 'A tecnologia monitora continuamente, mas a presença humana permanece indispensável. No mínimo a cada três horas, a equipe técnica percorre as áreas críticas do Data Center, realizando checklists para verificar ambientes, equipamentos e sistemas essenciais. Essas inspeções complementam o monitoramento automatizado, permitindo identificar sinais como ruídos incomuns, odores diferentes ou alterações nas condições dos ambientes, reforçando a prevenção de falhas.',
      },
      {
        title: 'Engenharia Nível 3',
        body: 'A operação conta com profissionais especializados de Engenharia Nível 3, responsáveis pela análise de ocorrências, avaliação de riscos e intervenções técnicas na infraestrutura. A equipe interpreta informações, identifica causas e define ações para preservar a estabilidade e a continuidade operacional.',
      },
    ],
  },
  {
    id: 'praticas-sustentaveis',
    number: '08',
    title: 'Práticas sustentáveis',
    headline: 'Responsabilidade ambiental presente na operação.',
    summary:
      'A Com4 adota iniciativas voltadas ao uso consciente de recursos naturais, à eficiência energética e à destinação adequada de resíduos.',
    image: asset('assets/photos/energia-solar-1200.webp'),
    imageAlt: 'Usina solar e painéis fotovoltaicos sobre a sede da Com4',
    telemetryTab: 'energy',
    expanded: [
      {
        title: 'Energia solar',
        body: 'A infraestrutura conta com geração de energia por meio de usinas solares e painéis fotovoltaicos.',
      },
      {
        title: 'Reaproveitamento de água',
        body: 'A água da chuva é captada para reaproveitamento interno, contribuindo para o uso consciente dos recursos hídricos.',
      },
      {
        title: 'Gestão de resíduos',
        body: 'A separação de resíduos e a destinação de equipamentos eletrônicos para reciclagem fazem parte das práticas adotadas pela empresa.',
      },
      {
        title: 'Eficiência térmica',
        body: 'O planejamento dos ambientes considera a circulação natural de ar e medidas voltadas à eficiência térmica, buscando reduzir a necessidade de climatização.',
      },
    ],
  },
];

export const INFRA_GALLERY: GalleryPhoto[] = [
  {
    src: asset('assets/photos/datacenter-2000.webp'),
    alt: 'Corredor de servidores iluminado no Data Center da Com4',
    tag: 'SALA COFRE · RACKS',
    caption: 'Corredor principal de racks com contenção e organização planejada de fluxo de ar.',
  },
  {
    src: asset('assets/photos/fachada-com4.jpg'),
    alt: 'Fachada da sede da Com4 Data Center com painéis solares no topo',
    tag: 'SEDE · FRANCA/SP',
    caption: 'Sede própria em Franca/SP, projetada desde a planta para operações críticas e expansão.',
  },
  {
    src: asset('assets/photos/detalhe-1400.webp'),
    alt: 'Especialista da equipe técnica manuseando discos em rack',
    tag: 'OPERAÇÃO · ENGENHARIA',
    caption: 'Operação presencial e manutenção técnica de precisão sobre storage corporativo.',
  },
  {
    src: asset('assets/photos/monitoramento-set-2026.jpg'),
    alt: 'Estação da central de monitoramento contínuo da Com4',
    tag: 'NOC · 24/7/365',
    caption: 'Acompanhamento contínuo com sensores, telemetria, IA e equipe técnica dedicada.',
  },
  {
    src: asset('assets/photos/energia-solar-1200.webp'),
    alt: 'Cobertura com painéis fotovoltaicos da Com4 Data Center',
    tag: 'GREEN IT · ENERGIA SOLAR',
    caption: 'Geração própria de energia solar integrada à operação sustentável da sede.',
  },
  {
    src: asset('assets/photos/_MG_3887.jpg'),
    alt: 'Gerador elétrico de contingência da Com4',
    tag: 'ENERGIA · ARQUITETURA N+1',
    caption: 'Grupo gerador dedicado integrado aos nobreaks e bancos de baterias para continuidade.',
  },
  {
    src: asset('assets/photos/IMG_0094.jpg'),
    alt: 'Profissional da Com4 realizando inspeção presencial nos corredores de racks',
    tag: 'CHECKLIST PRESENCIAL',
    caption: 'Inspeções presenciais realizadas no mínimo a cada 3 horas nas áreas críticas.',
  },
  {
    src: asset('assets/photos/IMG_0090.jpg'),
    alt: 'Detalhe de servidores e storage enterprise em operação nos racks da Com4',
    tag: 'COMPUTAÇÃO · STORAGE',
    caption: 'Infraestrutura de processamento e armazenamento enterprise de alta disponibilidade.',
  },
  {
    src: asset('assets/photos/fachada-900.webp'),
    alt: 'Detalhe arquitetônico do símbolo 4 na fachada da Com4 com vegetação',
    tag: 'ARQUITETURA · SUSTENTABILIDADE',
    caption: 'Integração entre arquitetura industrial, vegetação e eficiência térmica na sede.',
  },
];
