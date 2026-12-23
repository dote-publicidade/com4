import { asset } from '../utils/asset';

export type SolutionCategoryId = 'nuvem' | 'servidor' | 'conectividade';

export interface SolutionCategory {
  id: SolutionCategoryId;
  name: string;
  tagline: string;
  homeSummary: string;
  overviewHeadline: string;
  overviewBody: string;
  icon: string;
}

export interface SolutionItem {
  slug: string;
  code: string;
  name: string;
  category: SolutionCategoryId;
  categoryName: string;
  shortDesc: string;
  headline: string;
  introParagraphs: string[];
  subHeadline: string;
  detailParagraphs: string[];
  ctaLabel: string;
  highlights: string[];
  relatedInfraIds: string[];
  featuredVisual?: 'nextcloud' | 'dci' | 'salacofre' | 'rack' | 'fiber';
}

export const SOLUTION_CATEGORIES: SolutionCategory[] = [
  {
    id: 'nuvem',
    name: 'Nuvem',
    tagline: 'Recursos digitais sustentados por infraestrutura real.',
    homeSummary:
      'Hospedagem, armazenamento, compartilhamento de arquivos e recursos virtualizados para aplicações.',
    overviewHeadline: 'Recursos digitais sustentados por infraestrutura real.',
    overviewBody:
      'A nuvem permite utilizar processamento, armazenamento e aplicações remotamente. Por trás desses serviços, existem servidores, conectividade, energia e ambientes físicos que tornam seu funcionamento possível.',
    icon: asset('assets/icons/nuvem-icone.png'),
  },
  {
    id: 'servidor',
    name: 'Servidor',
    tagline: 'Diferentes formas de utilizar recursos físicos.',
    homeSummary:
      'Recursos dedicados e estrutura de Data Center para instalação de hardware próprio.',
    overviewHeadline: 'Diferentes formas de utilizar recursos físicos.',
    overviewBody:
      'A escolha depende de quem precisa controlar o hardware, das características da aplicação e da infraestrutura necessária para mantê-la funcionando.',
    icon: asset('assets/icons/servidor-icone.png'),
  },
  {
    id: 'conectividade',
    name: 'Conectividade',
    tagline: 'Conexões diferentes para necessidades diferentes.',
    homeSummary:
      'Acesso à internet e interconexão entre redes, unidades e ambientes tecnológicos.',
    overviewHeadline: 'Conexões diferentes para necessidades diferentes.',
    overviewBody:
      'Acesso à internet, comunicação entre filiais e interligação de Data Centers são demandas que exigem soluções distintas.',
    icon: asset('assets/icons/conectividade-icone.png'),
  },
];

export const SOLUTIONS: SolutionItem[] = [
  // NUVEM
  {
    slug: 'hospedagem-de-site',
    code: '05.01',
    name: 'Hospedagem de Site',
    category: 'nuvem',
    categoryName: 'Nuvem',
    shortDesc: 'Ambiente para publicação de sites, portais e aplicações web.',
    headline: 'Seu site precisa de uma estrutura confiável.',
    introParagraphs: [
      'Um site institucional, portal ou aplicação web depende de recursos computacionais para receber acessos, processar solicitações e disponibilizar conteúdo.',
      'A Hospedagem de Site da Com4 oferece o ambiente necessário para essa operação, utilizando processamento, armazenamento e conectividade.',
    ],
    subHeadline: 'Por trás de cada acesso, existe infraestrutura.',
    detailParagraphs: [
      'A hospedagem utiliza recursos instalados em Data Center, com condições físicas e técnicas adequadas ao funcionamento dos equipamentos.',
      'O serviço atende empresas, profissionais e organizações que precisam publicar seus conteúdos na internet. As características do ambiente são definidas conforme as necessidades e condições da contratação.',
      'A Com4 oferece atendimento especializado para orientar a utilização da solução e avaliar demandas técnicas do projeto.',
    ],
    ctaLabel: 'Converse sobre a hospedagem do seu site',
    highlights: [
      'Operação em Data Center próprio no Brasil',
      'Processamento, armazenamento e conectividade integrados',
      'Atendimento técnico próximo para configuração e evolução',
    ],
    relatedInfraIds: ['infraestrutura-computacional', 'seguranca', 'operacao-monitoramento'],
  },
  {
    slug: 'email-corporativo',
    code: '05.02',
    name: 'E-mail Corporativo',
    category: 'nuvem',
    categoryName: 'Nuvem',
    shortDesc: 'Contas de e-mail com domínio próprio para comunicação profissional.',
    headline: 'Comunicação com a identidade da sua empresa.',
    introParagraphs: [
      'O e-mail corporativo permite utilizar endereços vinculados ao domínio da organização, como nome@empresa.com.br, em vez de depender exclusivamente de contas pessoais.',
      'É uma solução voltada à comunicação profissional com clientes, fornecedores e equipes.',
    ],
    subHeadline: 'Contas organizadas para o trabalho.',
    detailParagraphs: [
      'O serviço contempla contas de e-mail e armazenamento de mensagens, conforme as condições contratadas.',
      'A equipe técnica da Com4 orienta a configuração e a utilização dos recursos, considerando as necessidades da empresa.',
      'Quando necessário, o E-mail Corporativo pode complementar a Hospedagem de Site, reunindo serviços importantes para a presença digital da organização.',
    ],
    ctaLabel: 'Conheça o E-mail Corporativo',
    highlights: [
      'Domínio próprio corporativo (nome@empresa.com.br)',
      'Camadas de filtragem antispam e proteção de rede',
      'Suporte técnico da Com4 na configuração e migração',
    ],
    relatedInfraIds: ['seguranca', 'operacao-monitoramento', 'infraestrutura-computacional'],
  },
  {
    slug: 'nextcloud-com4',
    code: '05.03',
    name: 'Nextcloud Com4',
    category: 'nuvem',
    categoryName: 'Nuvem',
    shortDesc: 'Armazenamento, sincronização e compartilhamento de arquivos com controle de acesso.',
    headline: 'Arquivos organizados. Equipes conectadas.',
    introParagraphs: [
      'Documentos armazenados em diferentes computadores e dispositivos podem dificultar o acesso às informações e a colaboração entre profissionais.',
      'O Nextcloud Com4 reúne arquivos em uma plataforma que permite armazenar, sincronizar, acessar, editar e compartilhar documentos.',
    ],
    subHeadline: 'Colaboração com controle de acesso.',
    detailParagraphs: [
      'A solução oferece gerenciamento de usuários e permissões, permitindo definir quem pode acessar determinados conteúdos.',
      'Equipes que trabalham em diferentes locais podem consultar arquivos em dispositivos compatíveis, reduzindo a dependência de trocas manuais de documentos.',
      'O serviço utiliza a infraestrutura da Com4 e conta com orientação técnica para sua configuração.',
    ],
    ctaLabel: 'Conheça o Nextcloud Com4',
    highlights: [
      'Dados armazenados em Data Center 100% brasileiro',
      'Controle granular de usuários, grupos e permissões',
      'Sincronização e edição colaborativa entre dispositivos',
    ],
    relatedInfraIds: ['estrutura-fisica', 'seguranca', 'infraestrutura-computacional'],
    featuredVisual: 'nextcloud',
  },
  {
    slug: 's3',
    code: '05.04',
    name: 'S3',
    category: 'nuvem',
    categoryName: 'Nuvem',
    shortDesc:
      'Armazenamento de objetos para imagens, vídeos, documentos, logs, backups e outras informações utilizadas por aplicações.',
    headline: 'Armazenamento de objetos para aplicações e grandes volumes de dados.',
    introParagraphs: [
      'Imagens, vídeos, documentos, logs e arquivos de backup podem exigir recursos específicos de armazenamento e integração.',
      'O S3 utiliza o modelo de armazenamento de objetos, permitindo que aplicações compatíveis gravem e consultem informações por meio de interfaces próprias.',
    ],
    subHeadline: 'Preparado para integrar sistemas.',
    detailParagraphs: [
      'A solução atende empresas e desenvolvedores que precisam disponibilizar armazenamento para aplicações, processos automatizados e conjuntos de arquivos.',
      'Sua utilização pode ser combinada com recursos computacionais, como servidores virtuais, conforme a arquitetura do projeto.',
      'A equipe da Com4 orienta a avaliação dos requisitos de integração e capacidade.',
    ],
    ctaLabel: 'Converse sobre sua necessidade de armazenamento',
    highlights: [
      'Modelo de armazenamento de objetos compatível com S3',
      'Ideal para mídias, logs, backups e pipelines automatizados',
      'Integração nativa com Servidores Virtuais e Nuvem Privada Com4',
    ],
    relatedInfraIds: ['infraestrutura-computacional', 'seguranca', 'conectividade'],
  },
  {
    slug: 'ftp',
    code: '05.05',
    name: 'FTP',
    category: 'nuvem',
    categoryName: 'Nuvem',
    shortDesc: 'Transferência e centralização de arquivos entre usuários, sistemas e ambientes.',
    headline: 'Transferência de arquivos entre sistemas e ambientes.',
    introParagraphs: [
      'Algumas rotinas empresariais dependem do envio e recebimento de arquivos entre servidores, usuários e aplicações.',
      'O FTP oferece um serviço específico para essas transferências, permitindo centralizar arquivos e apoiar processos de integração.',
    ],
    subHeadline: 'Uma solução para rotinas de troca de informações.',
    detailParagraphs: [
      'A utilização do serviço depende das características dos sistemas envolvidos e dos requisitos de acesso.',
      'A Com4 oferece orientação técnica para definir a configuração adequada ao ambiente contratado, considerando a organização dos arquivos e os controles necessários.',
    ],
    ctaLabel: 'Consulte nossa equipe técnica',
    highlights: [
      'Centralização estruturada para trocas entre sistemas',
      'Controles de acesso definidos conforme a operação',
      'Orientação técnica dedicada para configuração de rotinas',
    ],
    relatedInfraIds: ['conectividade', 'seguranca', 'operacao-monitoramento'],
  },
  {
    slug: 'servidor-virtual',
    code: '05.06',
    name: 'Servidor Virtual',
    category: 'nuvem',
    categoryName: 'Nuvem',
    shortDesc: 'Processamento, memória e armazenamento disponibilizados em ambiente virtualizado.',
    headline: 'Capacidade computacional ajustada à sua aplicação.',
    introParagraphs: [
      'Nem todo sistema precisa de um servidor físico exclusivo.',
      'O Servidor Virtual disponibiliza processamento, memória e armazenamento em um ambiente virtualizado, utilizando recursos de uma infraestrutura física compartilhada entre ambientes isolados.',
    ],
    subHeadline: 'Flexibilidade para diferentes sistemas.',
    detailParagraphs: [
      'A configuração pode ser dimensionada de acordo com a aplicação, considerando sua demanda de processamento e armazenamento.',
      'Na Com4, os servidores virtuais utilizam infraestrutura computacional hiperconvergente, com recursos de clusters e acompanhamento de Engenharia Nível 3.',
      'Conforme o projeto, a arquitetura pode incluir mecanismos de redundância e possibilidades de expansão.',
    ],
    ctaLabel: 'Solicite uma avaliação técnica',
    highlights: [
      'Infraestrutura hiperconvergente em clusters redundantes',
      'Dimensionamento sob medida de CPU, RAM e storage',
      'Acompanhamento direto de Engenharia Nível 3',
    ],
    relatedInfraIds: ['infraestrutura-computacional', 'energia-contingencia', 'operacao-monitoramento'],
  },
  {
    slug: 'nuvem-privada',
    code: '05.07',
    name: 'Nuvem Privada',
    category: 'nuvem',
    categoryName: 'Nuvem',
    shortDesc: 'Recursos computacionais organizados em uma arquitetura dedicada à empresa.',
    headline: 'Uma nuvem dedicada à sua empresa.',
    introParagraphs: [
      'Algumas organizações precisam de uma arquitetura computacional específica, com maior controle sobre a configuração dos recursos e a organização dos ambientes.',
      'A Nuvem Privada reúne processamento, armazenamento e virtualização em uma infraestrutura dedicada a uma organização.',
    ],
    subHeadline: 'Recursos definidos para os requisitos da operação.',
    detailParagraphs: [
      'A equipe de engenharia da Com4 participa do dimensionamento da arquitetura, considerando os sistemas utilizados, a capacidade necessária e as possibilidades de evolução.',
      'A solução pode integrar diferentes recursos e ambientes, conforme as características do projeto.',
    ],
    ctaLabel: 'Converse com nossa engenharia',
    highlights: [
      'Arquitetura computacional exclusiva e isolada',
      'Soberania total sobre dados, aplicações e agentes de IA',
      'Dimensionamento consultivo junto à Engenharia Nível 3',
    ],
    relatedInfraIds: ['infraestrutura-computacional', 'estrutura-fisica', 'seguranca'],
  },

  // SERVIDOR
  {
    slug: 'servidor-dedicado',
    code: '05.08',
    name: 'Servidor Dedicado',
    category: 'servidor',
    categoryName: 'Servidor',
    shortDesc: 'Equipamento físico, configurado conforme os requisitos da operação.',
    headline: 'Recursos físicos exclusivos para sua operação.',
    introParagraphs: [
      'O Servidor Dedicado disponibiliza um equipamento físico para uso exclusivo do cliente.',
      'É uma alternativa para aplicações que exigem uma configuração específica de hardware, com recursos de processamento, memória e armazenamento definidos conforme a contratação.',
    ],
    subHeadline: 'Hardware dedicado em um Data Center especializado.',
    detailParagraphs: [
      'O equipamento opera na infraestrutura física da Com4, utilizando recursos de energia, climatização, conectividade e segurança.',
      'A definição da configuração considera as necessidades da aplicação e os requisitos técnicos do projeto.',
    ],
    ctaLabel: 'Consulte as configurações disponíveis',
    highlights: [
      'Equipamento físico 100% dedicado sem compartilhamento',
      'Instalado na estrutura protegida do Data Center Com4',
      'Energia N+1, climatização de precisão e conectividade',
    ],
    relatedInfraIds: ['estrutura-fisica', 'energia-contingencia', 'climatizacao-ambiente'],
    featuredVisual: 'rack',
  },
  {
    slug: 'colocation',
    code: '05.09',
    name: 'Colocation',
    category: 'servidor',
    categoryName: 'Servidor',
    shortDesc:
      'Instalação dos equipamentos do cliente no Data Center da Com4, utilizando a estrutura contratada de energia, climatização, segurança e conectividade.',
    headline: 'Seus equipamentos. Nossa infraestrutura.',
    introParagraphs: [
      'Manter servidores próprios exige condições adequadas de energia, refrigeração, conectividade e segurança física.',
      'Com o Colocation, o cliente instala seus equipamentos no Data Center da Com4 e utiliza uma infraestrutura preparada para abrigá-los.',
    ],
    subHeadline: 'O hardware continua sendo seu.',
    detailParagraphs: [
      'A empresa mantém a propriedade de seus servidores e equipamentos, enquanto a Com4 disponibiliza os recursos de infraestrutura contratados.',
      'O serviço pode contemplar espaço em racks, energia, climatização, conectividade, segurança física e monitoramento.',
      'É uma alternativa para organizações que desejam manter seus equipamentos sem depender de uma sala técnica instalada em suas próprias dependências.',
    ],
    ctaLabel: 'Conheça as possibilidades de Colocation',
    highlights: [
      'Espaço em racks dentro de ambiente técnico especializado',
      'Energia redundante N+1, climatização de precisão e Sala Cofre',
      'Controle de acesso restrito e monitoramento contínuo 24/7/365',
    ],
    relatedInfraIds: ['estrutura-fisica', 'energia-contingencia', 'climatizacao-ambiente'],
    featuredVisual: 'salacofre',
  },

  // CONECTIVIDADE
  {
    slug: 'fibra-optica',
    code: '05.10',
    name: 'Fibra Óptica',
    category: 'conectividade',
    categoryName: 'Conectividade',
    shortDesc: 'Acesso à internet para residências e empresas, por meio de rede óptica.',
    headline: 'Internet por fibra óptica para você e sua empresa.',
    introParagraphs: [
      'A Com4 possui rede própria de fibra óptica para oferecer acesso à internet a residências e empresas, conforme a disponibilidade de cobertura.',
      'A tecnologia utiliza transmissão óptica de dados e atende diferentes necessidades de conexão.',
    ],
    subHeadline: 'Velocidade é importante. Estabilidade e latência fazem diferença.',
    detailParagraphs: [
      'A experiência de uso depende de fatores como capacidade de transmissão, tempo de resposta e qualidade da infraestrutura.',
      'Esses aspectos ganham importância em atividades como videoconferências, jogos, automação, operações remotas e aplicações em tempo real.',
      'A escolha do plano deve considerar o perfil de utilização e as condições de atendimento disponíveis.',
    ],
    ctaLabel: 'Consulte a disponibilidade',
    highlights: [
      'Rede óptica própria operada diretamente pela Com4',
      'Estabilidade e baixa latência para aplicações em tempo real',
      'Atendimento residencial e empresarial conforme cobertura',
    ],
    relatedInfraIds: ['conectividade', 'operacao-monitoramento'],
    featuredVisual: 'fiber',
  },
  {
    slug: 'link-dedicado',
    code: '05.11',
    name: 'Link Dedicado',
    category: 'conectividade',
    categoryName: 'Conectividade',
    shortDesc:
      'Conectividade corporativa com capacidade destinada ao cliente e condições específicas de contratação.',
    headline: 'Conectividade empresarial para operações que dependem da rede.',
    introParagraphs: [
      'Empresas que utilizam sistemas corporativos, serviços digitais e aplicações conectadas podem precisar de condições específicas de acesso à internet.',
      'O Link Dedicado oferece capacidade destinada ao cliente, com características de desempenho e atendimento estabelecidas em contrato.',
    ],
    subHeadline: 'Uma conexão dimensionada para a operação.',
    detailParagraphs: [
      'A solução considera requisitos como capacidade de transmissão, velocidade simétrica, disponibilidade e níveis de serviço contratados.',
      'A Com4 utiliza sua infraestrutura de rede e equipe de engenharia para avaliar as necessidades e desenvolver a configuração adequada ao projeto.',
    ],
    ctaLabel: 'Solicite uma proposta de Link Dedicado',
    highlights: [
      'Capacidade dedicada e velocidade simétrica conforme contrato',
      'Condições de desempenho e SLA formalizados para a operação',
      'Monitoramento ativo e suporte direto com equipe técnica',
    ],
    relatedInfraIds: ['conectividade', 'operacao-monitoramento', 'seguranca'],
  },
  {
    slug: 'lan-to-lan',
    code: '05.12',
    name: 'LAN-to-LAN',
    category: 'conectividade',
    categoryName: 'Conectividade',
    shortDesc: 'Interligação privada entre redes locais de diferentes unidades.',
    headline: 'Suas unidades conectadas por uma rede privada.',
    introParagraphs: [
      'Empresas com matriz, filiais e outras unidades precisam estabelecer comunicação entre seus ambientes.',
      'O LAN-to-LAN permite interligar redes locais por uma infraestrutura privada, sem exigir que a comunicação entre essas redes seja exposta diretamente à internet pública.',
    ],
    subHeadline: 'Integração entre localidades.',
    detailParagraphs: [
      'A solução pode apoiar o acesso a sistemas compartilhados e a troca de informações entre diferentes unidades.',
      'A arquitetura é definida conforme os pontos envolvidos, as características das redes e os requisitos da operação.',
    ],
    ctaLabel: 'Converse sobre a interligação das suas unidades',
    highlights: [
      'Comunicação privada entre matriz, filiais e centros operacionais',
      'Tráfego isolado sem exposição direta à internet pública',
      'Topologia projetada conforme os pontos da operação',
    ],
    relatedInfraIds: ['conectividade', 'seguranca'],
  },
  {
    slug: 'transporte-de-dados',
    code: '05.13',
    name: 'Transporte de Dados',
    category: 'conectividade',
    categoryName: 'Conectividade',
    shortDesc: 'Capacidade de transmissão de informações entre pontos definidos.',
    headline: 'Capacidade de transmissão entre pontos específicos.',
    introParagraphs: [
      'Nem toda necessidade de conectividade envolve acesso à internet ou integração completa de redes corporativas.',
      'O Transporte de Dados atende projetos que precisam movimentar volumes de informações entre localidades determinadas.',
    ],
    subHeadline: 'Infraestrutura para comunicação entre ambientes.',
    detailParagraphs: [
      'A solução disponibiliza capacidade de transporte conforme os requisitos de transmissão e os pontos definidos no projeto.',
      'Diferentemente do LAN-to-LAN, seu foco está na movimentação de dados entre localidades, sem necessariamente oferecer as mesmas funções de integração de redes corporativas.',
      'A Com4 avalia as condições técnicas e a infraestrutura necessária para cada aplicação.',
    ],
    ctaLabel: 'Consulte nossa equipe técnica',
    highlights: [
      'Movimentação dedicada de grandes volumes entre pontos definidos',
      'Arquitetura sob medida para demandas específicas de transmissão',
      'Avaliação técnica completa de rotas e capacidade',
    ],
    relatedInfraIds: ['conectividade', 'operacao-monitoramento'],
  },
  {
    slug: 'dci',
    code: '05.14',
    name: 'DCI | Data Center Interconnection',
    category: 'conectividade',
    categoryName: 'Conectividade',
    shortDesc:
      'Interconexão entre Data Centers geograficamente separados. Corredor digital entre Franca, Ribeirão Preto e São Paulo.',
    headline: 'Data Centers conectados para operações distribuídas.',
    introParagraphs: [
      'Empresas que utilizam infraestrutura em diferentes Data Centers precisam estabelecer comunicação entre esses ambientes.',
      'O DCI permite interconectar Data Centers geograficamente separados, apoiando projetos de integração, contingência e continuidade operacional.',
    ],
    subHeadline: 'Um corredor digital entre regiões estratégicas.',
    detailParagraphs: [
      'A Com4 conta com infraestrutura que interliga Data Centers em Franca, Ribeirão Preto e São Paulo.',
      'Essa conexão amplia as possibilidades de arquitetura para operações que utilizam ambientes distribuídos e precisam de comunicação entre suas infraestruturas.',
    ],
    ctaLabel: 'Conheça as possibilidades de interconexão',
    highlights: [
      'Corredor digital próprio: Franca · Ribeirão Preto · São Paulo',
      'Suporte a arquiteturas de contingência, replicação e DR',
      'Comunicação direta entre Data Centers geograficamente separados',
    ],
    relatedInfraIds: ['conectividade', 'infraestrutura-computacional', 'operacao-monitoramento'],
    featuredVisual: 'dci',
  },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return SOLUTIONS.find((item) => item.slug === slug);
}

export function getSolutionsByCategory(category: SolutionCategoryId): SolutionItem[] {
  return SOLUTIONS.filter((item) => item.category === category);
}
