export interface SegmentEntrySolution {
  label: string;
  to: string;
}

export interface SegmentItem {
  id: string;
  code: string;
  name: string;
  headline: string;
  description: string;
  relatedActivities: string;
  entrySolutions: SegmentEntrySolution[];
}

export const SEGMENTS: SegmentItem[] = [
  {
    id: 'saude',
    code: '06.01',
    name: 'Saúde',
    headline: 'Disponibilidade para a continuidade dos atendimentos.',
    description:
      'Na área da saúde, a disponibilidade das informações é essencial para a continuidade dos atendimentos. Prontuários, exames, sistemas de gestão e dados sensíveis exigem uma infraestrutura segura e confiável. A Com4 oferece soluções de servidores virtuais, backup e recuperação de desastres (DR), contribuindo para a proteção das informações e a continuidade das operações, mesmo diante de imprevistos.',
    relatedActivities:
      'Hospitais, clínicas, laboratórios, operadoras de planos de saúde e centros de diagnóstico.',
    entrySolutions: [
      { label: 'Disaster Recovery (DR)', to: '/solucoes/dci' },
      { label: 'Servidor Virtual', to: '/solucoes/servidor-virtual' },
      { label: 'Rotinas de Backup', to: '/solucoes/s3' },
    ],
  },
  {
    id: 'industria-e-comercio',
    code: '06.02',
    name: 'Indústria e Comércio',
    headline: 'Tecnologia da produção à venda.',
    description:
      'Da produção à venda, cada etapa depende de sistemas conectados e informações acessíveis. Uma interrupção pode comprometer processos, atrasar entregas e impactar diretamente os resultados. Com soluções de conectividade, servidores virtuais, hospedagem e e-mail corporativo, a Com4 oferece a estrutura necessária para manter as operações integradas, estáveis e preparadas para crescer.',
    relatedActivities:
      'Indústrias calçadista, alimentícia, metalúrgica, química, farmacêutica, automobilística e têxtil; varejo, atacado, supermercados, farmácias, lojas de vestuário e e-commerce.',
    entrySolutions: [
      { label: 'Servidor Virtual', to: '/solucoes/servidor-virtual' },
      { label: 'Conectividade', to: '/solucoes/link-dedicado' },
      { label: 'Hospedagem', to: '/solucoes/hospedagem-de-site' },
      { label: 'E-mail Corporativo', to: '/solucoes/email-corporativo' },
    ],
  },
  {
    id: 'agronegocio',
    code: '06.03',
    name: 'Agronegócio',
    headline: 'Infraestrutura para um campo conectado.',
    description:
      'O agronegócio reúne operações que dependem cada vez mais de informações, sistemas de gestão e integração entre diferentes unidades. Da produção à comercialização, ter dados disponíveis e protegidos contribui para decisões mais ágeis e processos eficientes. A Com4 oferece soluções de servidores virtuais, armazenamento, compartilhamento de arquivos e recuperação de desastres, acompanhando as necessidades tecnológicas de cada operação.',
    relatedActivities:
      'Agricultura, pecuária, cooperativas agrícolas, agroindústria e serviços de apoio ao campo.',
    entrySolutions: [
      { label: 'Servidor Virtual', to: '/solucoes/servidor-virtual' },
      { label: 'Hospedagem', to: '/solucoes/hospedagem-de-site' },
      { label: 'Nextcloud', to: '/solucoes/nextcloud-com4' },
      { label: 'S3', to: '/solucoes/s3' },
      { label: 'Disaster Recovery (DR)', to: '/solucoes/dci' },
    ],
  },
  {
    id: 'prestadores-de-servicos',
    code: '06.04',
    name: 'Prestadores de Serviços',
    headline: 'Informação organizada. Equipes integradas.',
    description:
      'Para empresas prestadoras de serviços, informações organizadas, comunicação eficiente e acesso seguro aos arquivos fazem parte da rotina. A Com4 oferece soluções que facilitam a colaboração entre equipes, o armazenamento de documentos e a disponibilidade dos sistemas utilizados no dia a dia, permitindo que os profissionais concentrem seus esforços no que realmente importa: atender bem seus clientes.',
    relatedActivities:
      'Contabilidade, advocacia, consultorias, engenharia, arquitetura, publicidade e serviços administrativos.',
    entrySolutions: [
      { label: 'Nextcloud', to: '/solucoes/nextcloud-com4' },
      { label: 'Servidor Virtual', to: '/solucoes/servidor-virtual' },
      { label: 'Hospedagem', to: '/solucoes/hospedagem-de-site' },
      { label: 'E-mail Corporativo', to: '/solucoes/email-corporativo' },
    ],
  },
  {
    id: 'servicos-financeiros',
    code: '06.05',
    name: 'Serviços Financeiros',
    headline: 'Infraestrutura para operações que exigem confiança.',
    description:
      'No setor financeiro, cada transação depende de sistemas confiáveis, informações protegidas, operações disponíveis e conformidade com as regulamentações aplicáveis. A Com4 oferece infraestrutura de servidores virtuais, hospedagem e recuperação de desastres (DR), contribuindo para a continuidade dos serviços, a proteção dos dados e a redução dos impactos de possíveis interrupções.',
    relatedActivities:
      'Bancos, cooperativas de crédito, seguradoras, fintechs e empresas de serviços financeiros.',
    entrySolutions: [
      { label: 'Servidor Virtual', to: '/solucoes/servidor-virtual' },
      { label: 'Disaster Recovery (DR)', to: '/solucoes/dci' },
      { label: 'Hospedagem', to: '/solucoes/hospedagem-de-site' },
    ],
  },
  {
    id: 'setor-publico',
    code: '06.06',
    name: 'Setor Público',
    headline: 'Tecnologia para serviços públicos disponíveis.',
    description:
      'A eficiência dos serviços públicos depende de uma infraestrutura tecnológica segura, confiável e alinhada às exigências legais. Sistemas administrativos, plataformas digitais e informações institucionais precisam estar disponíveis e protegidos para garantir a continuidade das atividades. A Com4 oferece soluções em Data Centers 100% brasileiros, com infraestrutura preparada para atender às exigências da LGPD e às regulamentações aplicáveis ao setor público, contribuindo para a soberania dos dados, a modernização da gestão e a continuidade dos serviços prestados à população.',
    relatedActivities:
      'Prefeituras, câmaras municipais, órgãos públicos, autarquias e instituições de serviços públicos.',
    entrySolutions: [
      { label: 'Servidor Virtual', to: '/solucoes/servidor-virtual' },
      { label: 'Hospedagem', to: '/solucoes/hospedagem-de-site' },
      { label: 'E-mail Corporativo', to: '/solucoes/email-corporativo' },
      { label: 'Nextcloud', to: '/solucoes/nextcloud-com4' },
    ],
  },
  {
    id: 'educacao',
    code: '06.07',
    name: 'Educação',
    headline: 'Tecnologia para o ensino conectado.',
    description:
      'A tecnologia está presente na gestão acadêmica, nas plataformas de aprendizagem e na comunicação entre instituições, alunos e professores. Para acompanhar essa realidade, é fundamental contar com sistemas disponíveis e informações organizadas. A Com4 oferece soluções de servidores virtuais, hospedagem, armazenamento e colaboração, contribuindo para uma rotina educacional mais integrada, segura e eficiente.',
    relatedActivities:
      'Escolas, universidades, faculdades, instituições de ensino técnico e cursos profissionalizantes.',
    entrySolutions: [
      { label: 'Servidor Virtual', to: '/solucoes/servidor-virtual' },
      { label: 'S3', to: '/solucoes/s3' },
      { label: 'Hospedagem', to: '/solucoes/hospedagem-de-site' },
      { label: 'E-mail Corporativo', to: '/solucoes/email-corporativo' },
      { label: 'Nextcloud', to: '/solucoes/nextcloud-com4' },
    ],
  },
  {
    id: 'transporte-e-logistica',
    code: '06.08',
    name: 'Transporte e Logística',
    headline: 'Informação disponível em cada etapa.',
    description:
      'No transporte e na logística, a eficiência depende da integração entre informações, pessoas e processos. O planejamento de rotas, o controle de estoques, o acompanhamento de cargas e a gestão de entregas exigem sistemas disponíveis e dados atualizados. A Com4 oferece infraestrutura tecnológica que contribui para a continuidade das operações, a integração entre unidades e a disponibilidade das informações, permitindo maior agilidade nas decisões, otimização de recursos e redução dos impactos de possíveis interrupções.',
    relatedActivities:
      'Transportadoras, operadores logísticos, empresas de armazenagem, distribuição e transporte de passageiros.',
    entrySolutions: [
      { label: 'Servidor Virtual', to: '/solucoes/servidor-virtual' },
      { label: 'Hospedagem', to: '/solucoes/hospedagem-de-site' },
      { label: 'Nextcloud', to: '/solucoes/nextcloud-com4' },
      { label: 'S3', to: '/solucoes/s3' },
      { label: 'Disaster Recovery (DR)', to: '/solucoes/dci' },
    ],
  },
  {
    id: 'tecnologia',
    code: '06.09',
    name: 'Tecnologia',
    headline: 'Infraestrutura para quem desenvolve tecnologia.',
    description:
      'Empresas de tecnologia precisam de infraestrutura capaz de acompanhar diferentes aplicações, arquiteturas e demandas de seus clientes. Por isso, a Com4 atua de forma consultiva, desenvolvendo projetos personalizados de infraestrutura, conectividade e Data Center. Com soluções dimensionadas para cada necessidade, oferecemos a base tecnológica para que nossos parceiros possam desenvolver, expandir e sustentar suas operações.',
    relatedActivities:
      'Software houses, empresas de software, telecomunicações, provedores, desenvolvedores de sistemas, prestadores de serviços de TI, arquitetos de cloud e prestadores de serviços de rede.',
    entrySolutions: [{ label: 'Projetos personalizados', to: '/contato' }],
  },
];
