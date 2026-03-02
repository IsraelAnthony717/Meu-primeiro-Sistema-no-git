export interface Candidato {
  id?: string | number;
  nome: string;
  status: string;
  partidoSigla: string;
  partidoNome: string;
  descricao: string;
  tags: string[];
  avatar: string;
}

export interface CandidatoStats {
  totalRegistrados: number;
  totalPartidos: number;
}
