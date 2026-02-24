export interface DashboardData {
  // Adapte os campos conforme o backend Node.js
  totalVotos?: number;
  candidatos?: any[];
}

export interface ResumoEleicao {
  // Campos de resumo
  descricao?: string;
  votosTotais?: number;
}

export interface EstatisticasParticipacao {
  // Campos de estatísticas
  participantes?: number;
  percentual?: number;
}

export interface Eleicao {
  // Campos da eleição
  id?: string;
  nome?: string;
}

export interface TempoRestante {
  // Campos de tempo
  minutos?: number;
  segundos?: number;
}

export interface SegurancaVoto {
  // Campos de segurança
  status?: string;
  detalhes?: string;
}
