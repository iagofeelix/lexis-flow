// Mock data for the legal platform

export const tribunais = [
  "STF - Supremo Tribunal Federal",
  "STJ - Superior Tribunal de Justiça",
  "TST - Tribunal Superior do Trabalho",
  "TRF1 - Tribunal Regional Federal 1ª Região",
  "TRF3 - Tribunal Regional Federal 3ª Região",
  "TJSP - Tribunal de Justiça de São Paulo",
  "TJRJ - Tribunal de Justiça do Rio de Janeiro",
  "TJMG - Tribunal de Justiça de Minas Gerais",
  "TJRS - Tribunal de Justiça do Rio Grande do Sul",
  "TJPR - Tribunal de Justiça do Paraná",
];

export const classesProcessuais = [
  "Ação Civil Pública",
  "Ação Penal",
  "Agravo de Instrumento",
  "Apelação Cível",
  "Embargos de Declaração",
  "Habeas Corpus",
  "Mandado de Segurança",
  "Recurso Especial",
  "Recurso Extraordinário",
  "Reclamação Trabalhista",
];

export const situacoes = [
  "Em andamento",
  "Arquivado",
  "Suspenso",
  "Baixado",
  "Concluso para julgamento",
  "Aguardando sentença",
];

export interface Processo {
  id: string;
  numero: string;
  tribunal: string;
  classe: string;
  assunto: string;
  autor: string;
  reu: string;
  advogadoAutor: string;
  advogadoReu: string;
  status: string;
  dataDistribuicao: string;
  ultimoAndamento: string;
  dataUltimoAndamento: string;
  valorCausa: string;
  instancia: string;
}

export const processosMock: Processo[] = [
  {
    id: "1",
    numero: "0001234-56.2024.8.26.0100",
    tribunal: "TJSP",
    classe: "Ação Civil Pública",
    assunto: "Responsabilidade Civil / Indenização por Dano Moral",
    autor: "João Carlos da Silva",
    reu: "Empresa XYZ Ltda",
    advogadoAutor: "Dr. Ricardo Almeida - OAB/SP 123.456",
    advogadoReu: "Dra. Maria Fernanda Costa - OAB/SP 234.567",
    status: "Em andamento",
    dataDistribuicao: "2024-03-15",
    ultimoAndamento: "Intimação das partes para audiência de conciliação",
    dataUltimoAndamento: "2024-12-20",
    valorCausa: "R$ 150.000,00",
    instancia: "1ª Instância",
  },
  {
    id: "2",
    numero: "0005678-90.2024.5.02.0001",
    tribunal: "TRT2",
    classe: "Reclamação Trabalhista",
    assunto: "Rescisão do Contrato de Trabalho",
    autor: "Maria Aparecida Santos",
    reu: "Comércio ABC S.A.",
    advogadoAutor: "Dr. Paulo Roberto Lima - OAB/SP 345.678",
    advogadoReu: "Dr. Fernando Oliveira - OAB/SP 456.789",
    status: "Concluso para julgamento",
    dataDistribuicao: "2024-02-10",
    ultimoAndamento: "Conclusos os autos para prolação de sentença",
    dataUltimoAndamento: "2024-12-18",
    valorCausa: "R$ 85.000,00",
    instancia: "1ª Instância",
  },
  {
    id: "3",
    numero: "1234567-89.2023.8.19.0001",
    tribunal: "TJRJ",
    classe: "Mandado de Segurança",
    assunto: "Atos Administrativos",
    autor: "Construtora Delta Eireli",
    reu: "Prefeitura Municipal do Rio de Janeiro",
    advogadoAutor: "Dra. Ana Paula Mendes - OAB/RJ 567.890",
    advogadoReu: "Procuradoria Municipal",
    status: "Aguardando sentença",
    dataDistribuicao: "2023-11-05",
    ultimoAndamento: "Informações prestadas pela autoridade coatora",
    dataUltimoAndamento: "2024-12-15",
    valorCausa: "R$ 500.000,00",
    instancia: "2ª Instância",
  },
  {
    id: "4",
    numero: "0098765-43.2024.4.01.3400",
    tribunal: "TRF1",
    classe: "Ação Penal",
    assunto: "Crimes contra a Administração Pública",
    autor: "Ministério Público Federal",
    reu: "Carlos Eduardo Pereira",
    advogadoAutor: "MPF",
    advogadoReu: "Dr. Marcos Vinícius Silva - OAB/DF 678.901",
    status: "Em andamento",
    dataDistribuicao: "2024-01-20",
    ultimoAndamento: "Designada audiência de instrução e julgamento",
    dataUltimoAndamento: "2024-12-22",
    valorCausa: "N/A",
    instancia: "1ª Instância",
  },
  {
    id: "5",
    numero: "5432109-87.2024.8.13.0024",
    tribunal: "TJMG",
    classe: "Apelação Cível",
    assunto: "Contratos Bancários",
    autor: "Banco Nacional S.A.",
    reu: "Pedro Henrique Souza ME",
    advogadoAutor: "Dr. Roberto Carlos Junior - OAB/MG 789.012",
    advogadoReu: "Dra. Juliana Martins - OAB/MG 890.123",
    status: "Suspenso",
    dataDistribuicao: "2024-04-08",
    ultimoAndamento: "Processo suspenso por acordo entre as partes",
    dataUltimoAndamento: "2024-12-10",
    valorCausa: "R$ 320.000,00",
    instancia: "2ª Instância",
  },
];

export interface Andamento {
  id: string;
  data: string;
  descricao: string;
  tipo: "movimentacao" | "decisao" | "publicacao" | "intimacao" | "audiencia";
}

export const andamentosMock: Andamento[] = [
  {
    id: "1",
    data: "2024-12-20",
    descricao: "Intimação das partes para audiência de conciliação designada para 15/01/2025 às 14:00h",
    tipo: "intimacao",
  },
  {
    id: "2",
    data: "2024-12-18",
    descricao: "Juntada de petição intermediária pela parte autora",
    tipo: "movimentacao",
  },
  {
    id: "3",
    data: "2024-12-15",
    descricao: "Decisão: Defere o pedido de produção de provas documentais",
    tipo: "decisao",
  },
  {
    id: "4",
    data: "2024-12-10",
    descricao: "Publicado no Diário de Justiça Eletrônico - Edição nº 4521",
    tipo: "publicacao",
  },
  {
    id: "5",
    data: "2024-12-05",
    descricao: "Realizada audiência de instrução - Colhido depoimento das testemunhas",
    tipo: "audiencia",
  },
  {
    id: "6",
    data: "2024-11-28",
    descricao: "Juntada de contestação pela parte ré",
    tipo: "movimentacao",
  },
  {
    id: "7",
    data: "2024-11-20",
    descricao: "Citação da parte ré efetuada com sucesso",
    tipo: "intimacao",
  },
  {
    id: "8",
    data: "2024-11-15",
    descricao: "Decisão: Recebimento da inicial e deferimento da citação",
    tipo: "decisao",
  },
];

export interface Jurisprudencia {
  id: string;
  tribunal: string;
  numeroAcordao: string;
  relator: string;
  dataJulgamento: string;
  ementa: string;
  decisao: string;
}

export const jurisprudenciaMock: Jurisprudencia[] = [
  {
    id: "1",
    tribunal: "STJ",
    numeroAcordao: "REsp 1.234.567/SP",
    relator: "Min. João Roberto Cardoso",
    dataJulgamento: "2024-11-15",
    ementa: "CIVIL E PROCESSUAL CIVIL. RESPONSABILIDADE CIVIL. DANO MORAL. QUANTUM INDENIZATÓRIO. RAZOABILIDADE. A fixação do valor da indenização por danos morais deve observar os princípios da razoabilidade e proporcionalidade, considerando a extensão do dano e as condições econômicas das partes.",
    decisao: "Negou provimento ao recurso especial",
  },
  {
    id: "2",
    tribunal: "TST",
    numeroAcordao: "RR 9876543-21.2023.5.02.0001",
    relator: "Min. Maria Helena Silva",
    dataJulgamento: "2024-10-20",
    ementa: "RECURSO DE REVISTA. HORAS EXTRAS. CARGO DE CONFIANÇA. ART. 62, II, DA CLT. Não configurado o exercício de cargo de confiança quando o empregado não detém poderes de mando e gestão, fazendo jus ao pagamento das horas extraordinárias laboradas.",
    decisao: "Deu provimento ao recurso de revista",
  },
  {
    id: "3",
    tribunal: "STF",
    numeroAcordao: "RE 654.321/RJ",
    relator: "Min. Carlos Eduardo Lima",
    dataJulgamento: "2024-09-10",
    ementa: "CONSTITUCIONAL. TRIBUTÁRIO. ICMS. GUERRA FISCAL. BENEFÍCIOS FISCAIS CONCEDIDOS SEM AUTORIZAÇÃO DO CONFAZ. INCONSTITUCIONALIDADE. É inconstitucional a concessão de benefícios fiscais de ICMS sem a prévia aprovação do Conselho Nacional de Política Fazendária.",
    decisao: "Recurso extraordinário provido",
  },
  {
    id: "4",
    tribunal: "TJSP",
    numeroAcordao: "AC 1234567-89.2024.8.26.0100",
    relator: "Des. Roberto Antônio Ferreira",
    dataJulgamento: "2024-12-05",
    ementa: "CONSUMIDOR. FALHA NA PRESTAÇÃO DE SERVIÇOS. DANO MORAL IN RE IPSA. A falha na prestação de serviços bancários que causa transtornos significativos ao consumidor configura dano moral indenizável, dispensando-se a prova do prejuízo extrapatrimonial.",
    decisao: "Deu parcial provimento à apelação",
  },
];

export interface DiarioPublicacao {
  id: string;
  tribunal: string;
  data: string;
  caderno: string;
  pagina: number;
  conteudo: string;
  palavrasChave: string[];
}

export const diariosMock: DiarioPublicacao[] = [
  {
    id: "1",
    tribunal: "TJSP",
    data: "2024-12-20",
    caderno: "Judicial - 1ª Instância - Capital",
    pagina: 1234,
    conteudo: "Processo nº 0001234-56.2024.8.26.0100 - Intimação para audiência de conciliação. Ficam as partes intimadas para comparecerem à audiência de conciliação designada para o dia 15/01/2025, às 14h00, na Sala 203 do Fórum Central.",
    palavrasChave: ["intimação", "audiência", "conciliação"],
  },
  {
    id: "2",
    tribunal: "TRF3",
    data: "2024-12-20",
    caderno: "Judicial - 1ª Região",
    pagina: 567,
    conteudo: "Processo nº 0098765-43.2024.4.03.6100 - Sentença publicada. Julgo procedente o pedido para condenar a União Federal ao pagamento de indenização no valor de R$ 50.000,00, corrigidos monetariamente.",
    palavrasChave: ["sentença", "indenização", "União Federal"],
  },
  {
    id: "3",
    tribunal: "TST",
    data: "2024-12-19",
    caderno: "Judiciário Trabalhista",
    pagina: 890,
    conteudo: "Processo nº 0005678-90.2024.5.02.0001 - Acórdão publicado. A Turma, por unanimidade, negou provimento ao agravo de instrumento, mantendo a decisão que reconheceu o vínculo empregatício.",
    palavrasChave: ["acórdão", "vínculo empregatício", "agravo"],
  },
];

export interface Alerta {
  id: string;
  processoNumero: string;
  tipo: string;
  descricao: string;
  data: string;
  lido: boolean;
}

export const alertasMock: Alerta[] = [
  {
    id: "1",
    processoNumero: "0001234-56.2024.8.26.0100",
    tipo: "Novo Andamento",
    descricao: "Nova movimentação registrada no processo",
    data: "2024-12-20",
    lido: false,
  },
  {
    id: "2",
    processoNumero: "0005678-90.2024.5.02.0001",
    tipo: "Decisão",
    descricao: "Nova decisão proferida pelo juízo",
    data: "2024-12-18",
    lido: false,
  },
  {
    id: "3",
    processoNumero: "1234567-89.2023.8.19.0001",
    tipo: "Publicação",
    descricao: "Publicação no Diário Oficial",
    data: "2024-12-15",
    lido: true,
  },
  {
    id: "4",
    processoNumero: "0098765-43.2024.4.01.3400",
    tipo: "Intimação",
    descricao: "Intimação para manifestação em 15 dias",
    data: "2024-12-10",
    lido: true,
  },
];

export const dashboardStats = {
  processosAcompanhados: 127,
  novosAndamentos: 23,
  processosPorTribunal: {
    TJSP: 45,
    TJRJ: 28,
    TRF1: 18,
    TST: 22,
    STJ: 14,
  },
  alertasAtivos: 12,
  evolucaoMensal: [
    { mes: "Jul", processos: 85, andamentos: 234 },
    { mes: "Ago", processos: 92, andamentos: 256 },
    { mes: "Set", processos: 98, andamentos: 278 },
    { mes: "Out", processos: 105, andamentos: 312 },
    { mes: "Nov", processos: 118, andamentos: 345 },
    { mes: "Dez", processos: 127, andamentos: 389 },
  ],
};

export interface Pessoa {
  id: string;
  nome: string;
  documento: string;
  tipo: "Pessoa Física" | "Pessoa Jurídica";
  totalProcessos: number;
  processosAtivos: number;
  ultimaAtualizacao: string;
}

export const pessoasMock: Pessoa[] = [
  {
    id: "1",
    nome: "João Carlos da Silva",
    documento: "***.***.123-45",
    tipo: "Pessoa Física",
    totalProcessos: 3,
    processosAtivos: 2,
    ultimaAtualizacao: "2024-12-20",
  },
  {
    id: "2",
    nome: "Empresa XYZ Ltda",
    documento: "12.345.678/0001-90",
    tipo: "Pessoa Jurídica",
    totalProcessos: 15,
    processosAtivos: 8,
    ultimaAtualizacao: "2024-12-18",
  },
  {
    id: "3",
    nome: "Maria Aparecida Santos",
    documento: "***.***.456-78",
    tipo: "Pessoa Física",
    totalProcessos: 1,
    processosAtivos: 1,
    ultimaAtualizacao: "2024-12-15",
  },
  {
    id: "4",
    nome: "Construtora Delta Eireli",
    documento: "98.765.432/0001-10",
    tipo: "Pessoa Jurídica",
    totalProcessos: 28,
    processosAtivos: 12,
    ultimaAtualizacao: "2024-12-10",
  },
];
