export const CONTACT = {
  phoneMain: '(16) 3706-8000',
  phoneMainHref: 'tel:+551637068000',
  phoneTollFree: '0800 341 1244',
  phoneTollFreeHref: 'tel:08003411244',
  whatsappDisplay: '(16) 3706-8000',
  whatsappNumber: '551637068000',
  email: 'sac@com4.com.br',
  emailHref: 'mailto:sac@com4.com.br',
  address: 'Avenida Rio Amazonas, 1162, Residencial Amazonas, Franca/SP, CEP 14406-010.',
  addressShort: 'Av. Rio Amazonas, 1162 · Franca/SP',
  portalUrl: 'https://www.com4.com.br',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/com4datacenter/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/com4-data-center/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@com4datacenter' },
    { label: 'Facebook', href: 'https://www.facebook.com/com4datacenter' },
  ],
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Olá, equipe Com4! Gostaria de conversar com um especialista sobre infraestrutura de TI.';
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message ?? defaultMsg)}`;
}

export const NAV_ITEMS = [
  { label: 'A Com4', to: '/a-com4' },
  { label: 'Infraestrutura', to: '/infraestrutura' },
  { label: 'Soluções', to: '/solucoes' },
  { label: 'Segmentos', to: '/segmentos' },
  { label: 'Contato', to: '/contato' },
] as const;

export const HOME_DIFFERENTIALS = [
  {
    index: '01',
    tag: 'PROXIMIDADE TÉCNICA',
    title: 'Engenharia Nível 3 próxima do cliente',
    description:
      'Especialização técnica é fundamental. Na Com4, ela vem acompanhada de acesso direto a profissionais que conhecem a infraestrutura dos clientes, investigam ocorrências e participam da definição das soluções.',
  },
  {
    index: '02',
    tag: '24/7/365 + IA',
    title: 'Monitoramento contínuo',
    description:
      'Sensores, inteligência artificial e mecanismos redundantes de alerta apoiam uma operação acompanhada 24 horas por dia, 7 dias por semana, 365 dias por ano.',
  },
  {
    index: '03',
    tag: 'MÚLTIPLAS CAMADAS',
    title: 'Redundância física e virtual',
    description:
      'A continuidade é considerada em diferentes camadas: energia, conectividade, servidores e ambientes virtualizados. O objetivo é reduzir pontos críticos de vulnerabilidade.',
  },
  {
    index: '04',
    tag: 'CPF PARA CPF',
    title: 'Atendimento próximo',
    description:
      'Quando uma situação exige conhecimento especializado, o cliente encontra profissionais preparados para compreender seu cenário e assumir a análise técnica.',
  },
] as const;

export const WORKFLOW_STEPS = [
  {
    index: '01',
    title: 'Entender',
    description:
      'Mapeamos as necessidades do negócio, a infraestrutura existente e os desafios da operação.',
  },
  {
    index: '02',
    title: 'Arquitetar',
    description: 'Definimos os recursos e a arquitetura adequados ao cenário identificado.',
  },
  {
    index: '03',
    title: 'Implementar',
    description: 'Configuramos, migramos e colocamos o ambiente em operação conforme o projeto.',
  },
  {
    index: '04',
    title: 'Monitorar',
    description: 'Acompanhamos a infraestrutura, os indicadores e as ocorrências.',
  },
  {
    index: '05',
    title: 'Atuar',
    description:
      'Combinamos recursos de automação e conhecimento de engenharia para responder às situações identificadas.',
  },
  {
    index: '06',
    title: 'Evoluir',
    description: 'Reavaliamos a arquitetura e ajustamos os recursos diante de novas demandas.',
  },
] as const;

export const ECOSYSTEM_PARTNERS = [
  {
    name: 'Dell Technologies',
    role: 'Servidores e armazenamento corporativo',
    category: 'HARDWARE',
  },
  {
    name: 'Intel',
    role: 'Arquitetura de processamento de missão crítica',
    category: 'COMPUTAÇÃO',
  },
  {
    name: 'Lenovo',
    role: 'Infraestrutura computacional de alta densidade',
    category: 'HARDWARE',
  },
  {
    name: 'Nextcloud',
    role: 'Plataforma de colaboração e arquivos em nuvem',
    category: 'COLABORAÇÃO',
  },
  {
    name: 'Linux Enterprise',
    role: 'Sistemas operacionais e virtualização aberta',
    category: 'SISTEMAS',
  },
  {
    name: 'S3 Object Storage',
    role: 'Armazenamento compatível com aplicações modernas',
    category: 'STORAGE',
  },
] as const;
