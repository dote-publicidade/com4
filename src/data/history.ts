export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
  era: 'origens' | 'expansao' | 'futuro';
}

export interface HistoryChapter {
  period: string;
  title: string;
  paragraphs: string[];
  quote?: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '1990–1994',
    title: 'O início de uma parceria',
    description:
      'Paulo Henrique e Regina Ferreira se conheceram no início da década de 1990 e se casaram em 1994. Em Altinópolis/SP começaram a construir uma história que unia família e tecnologia, com as primeiras aulas de informática ministradas por Paulo no apartamento do casal.',
    era: 'origens',
  },
  {
    year: '1998',
    title: 'O início de tudo',
    description:
      'Em 1º de março, foi fundada a Scainet Informática, em Altinópolis/SP, inicialmente como provedora de internet discada.',
    era: 'origens',
  },
  {
    year: '1999',
    title: 'Chegada a Franca',
    description:
      'A empresa iniciou suas operações em Franca/SP, ampliando sua atuação para além de Altinópolis.',
    era: 'origens',
  },
  {
    year: '2000',
    title: 'Nasce a Com4',
    description:
      'Em 30 de outubro, a Scainet passa a se chamar Com4, com a entrada de três novos sócios, representando a união de quatro empresas de tecnologia.',
    era: 'origens',
  },
  {
    year: '2002',
    title: 'Uma estrutura maior',
    description:
      'Com o crescimento da operação, a Com4 mudou-se para instalações maiores em Franca. Nesse mesmo ano, Regina Ferreira iniciou sua formação em Publicidade e Propaganda, fortalecendo sua atuação na comunicação da empresa.',
    era: 'origens',
  },
  {
    year: '2005',
    title: 'O fortalecimento do Data Center',
    description:
      'Os serviços de Data Center ganharam espaço na Com4, acompanhando a demanda crescente das empresas por hospedagem, processamento e armazenamento de dados e sistemas.',
    era: 'expansao',
  },
  {
    year: '2007',
    title: 'Consolidação societária',
    description:
      'Em 18 de outubro, Paulo Henrique concluiu a aquisição das participações societárias e passou a deter 100% da Com4, assumindo integralmente a condução da empresa.',
    era: 'expansao',
  },
  {
    year: '2010',
    title: 'Um Data Center projetado para o futuro',
    description:
      'A Com4 inaugurou sua nova sede em Franca, com um Data Center planejado para operações de missão crítica. Energia, climatização, conectividade e possibilidades de expansão foram consideradas desde o projeto.',
    era: 'expansao',
  },
  {
    year: 'Após 2010',
    title: 'A construção da Sala Cofre',
    description:
      'A expansão do Data Center deu origem à sala-cofre, uma estrutura desenvolvida para reforçar a segurança física dos equipamentos e a proteção das operações dos clientes.',
    era: 'expansao',
  },
  {
    year: '2017',
    title: 'A fibra óptica Com4',
    description:
      'A empresa iniciou a operação de sua rede própria de fibra óptica, atendendo inicialmente empresas de Franca. Com a ampliação da infraestrutura, passou a atender instituições e clientes residenciais.',
    era: 'expansao',
  },
  {
    year: '2021',
    title: 'Crescimento e nova identidade',
    description:
      'Em um período de maior dependência dos serviços digitais, a Com4 registrou crescimento financeiro e apresentou sua identidade visual revitalizada, acompanhando a evolução da empresa.',
    era: 'futuro',
  },
  {
    year: '2023',
    title: '25 anos de história',
    description:
      'A Com4 completou 25 anos e recebeu dos Correios um selo comemorativo em homenagem à sua trajetória.',
    era: 'futuro',
  },
  {
    year: '2024',
    title: 'Inteligência artificial integrada à operação',
    description:
      'A equipe de engenharia unificou mais de 300 sistemas internos, integrando informações e ampliando as possibilidades de monitoramento, automação e análise da operação.',
    era: 'futuro',
  },
  {
    year: '2024–2026',
    title: 'Um corredor digital entre o interior e a capital',
    description:
      'A interconexão entre Data Centers em Franca, Ribeirão Preto e São Paulo consolidou um corredor digital, ampliando as possibilidades de comunicação e contingência entre diferentes localidades.',
    era: 'futuro',
  },
  {
    year: '2026',
    title: 'Infraestrutura para inteligência artificial',
    description:
      'Servidores preparados para processamento de inteligência artificial ganharam espaço entre as soluções da Com4, acompanhando a demanda por ambientes privados e maior controle sobre aplicações e dados.',
    era: 'futuro',
  },
  {
    year: '2026',
    title: 'Uma história que continua',
    description:
      'A Com4 segue evoluindo, acompanhando as transformações da tecnologia e construindo, a cada dia, novos capítulos de sua história. Com4. Quando nada pode falhar.',
    era: 'futuro',
  },
];

export const FULL_HISTORY_CHAPTERS: HistoryChapter[] = [
  {
    period: '1971–1986',
    title: 'As origens de Paulo Henrique e os primeiros circuitos',
    paragraphs: [
      'Paulo Henrique Ferreira nasceu em 1971 e, diagnosticado com acromatopsia — condição que compromete a percepção das cores e reduz a acuidade visual a cerca de 10% —, aprendeu desde cedo a encontrar seus próprios caminhos para estudar e compreender como as coisas funcionavam.',
      'Trabalhou na Mepalt, oficina de máquinas agrícolas de seu pai em Altinópolis (SP), formou-se em Contabilidade e, por volta de 1985, conheceu a informática e fez curso de eletrônica por correspondência pelo Instituto Universal Brasileiro, estudando com o auxílio de uma lupa e contando com um primo para identificar as faixas coloridas dos resistores.',
      'Entre essas experiências práticas, montou até um transmissor de rádio FM de 250 watts — episódio que ficou marcado na memória da família e refletia a curiosidade incansável de um jovem determinado a entender a tecnologia por dentro.',
    ],
  },
  {
    period: '1990–1998',
    title: 'Paulo Henrique e Regina: do apartamento em Altinópolis à Scainet',
    paragraphs: [
      'Paulo Henrique e Regina Ferreira se conheceram por volta de 1990, trocaram cartas antes da era digital e se casaram em 1994. Na sala do pequeno apartamento do casal, em Altinópolis, começaram as aulas de informática divulgadas por Regina — semente da empresa que estava por nascer.',
      'Em 1º de março de 1998, foi oficialmente fundada a Scainet Informática Ltda., inicialmente como provedor de internet discada, praticamente no mesmo período do nascimento da filha Beatriz Ferreira. Nos primeiros meses, Paulo visitava clientes de bicicleta com sua maleta 007 e prestava suporte pessoalmente.',
      'Uma ligação recebida às seis da manhã de um produtor rural, que precisava da internet para consultar a previsão do INPE antes de decidir os rumos da lavoura, revelou a verdadeira dimensão do negócio: a internet já não era novidade — havia se tornado infraestrutura essencial.',
    ],
  },
  {
    period: '1999–2007',
    title: 'A chegada a Franca, o nascimento da Com4 e a consolidação',
    paragraphs: [
      'Em 1999, a operação chegou a Franca (SP), inicialmente em uma pequena sala de 2 por 3 metros. Em 30 de outubro de 2000, a união de quatro empresas de tecnologia (Scainet, DNet, Orlatec e o grupo ligado à 3D Informática e às Faculdades Claretiano) deu origem ao nome Com4 — unindo as quatro empresas ao universo ".com".',
      'Em 2002, a empresa mudou-se para um espaço maior e Regina ingressou em Publicidade e Propaganda, levando a cultura da escuta e da comunicação próxima para dentro das equipes técnicas e de atendimento.',
      'A partir de 2005, os serviços de Data Center ganharam centralidade. Em 18 de outubro de 2007, após anos de dedicação integral à rotina técnica e operacional, Paulo Henrique concluiu a aquisição de 100% das quotas societárias, dando direção única aos investimentos da Com4.',
    ],
  },
  {
    period: '2010–2017',
    title: 'A sede estratégica, a Sala Cofre e a fibra óptica própria',
    paragraphs: [
      'Em 2010, a Com4 inaugurou sua nova sede em Franca — localizada estrategicamente próxima a duas subestações elétricas e a rodovias de ancoragem de fibra óptica, incorporando conceitos de Green IT e boas práticas associadas ao Tier III. A planta já nasceu preparada para futuras expansões.',
      'Essa visão tornou possível a construção da Sala Cofre: piso e teto modulares, climatização de precisão, energia com contingência, gaiola de Faraday e porta de segurança com homologação do Exército contra fogo e impactos balísticos.',
      'Em 2017, respondendo às demandas do Distrito Industrial de Franca, a Com4 iniciou sua própria rede de fibra óptica, expandindo depois para faculdades, prefeituras, forças de segurança e clientes residenciais.',
    ],
  },
  {
    period: '2021–2026',
    title: 'Selo de 25 anos, IA operacional, Corredor Digital e visão de futuro',
    paragraphs: [
      'Hoje, a sede em Franca reúne cerca de 1.250 m² de área construída e sustenta aproximadamente 15 mil clientes — predominantemente corporativos, em operações de missão crítica presentes em todos os continentes.',
      'Em 2021, a empresa revitalizou sua identidade visual. Em 2023, celebrou 25 anos com um selo comemorativo dos Correios — um reencontro simbólico com as cartas seladas que Paulo e Regina trocavam em 1991.',
      'Em 2024, a engenharia unificou mais de 300 sistemas internos com inteligência artificial, mantendo o ritual humano dos checklists presenciais a cada três horas. Entre 2024 e 2026, o DCI consolidou o corredor digital entre Franca, Ribeirão Preto e São Paulo, e servidores preparados para IA privada passaram a integrar o portfólio.',
    ],
    quote: '“Máquinas são substituíveis. Pessoas são importantes.” — Paulo Henrique Ferreira',
  },
];
