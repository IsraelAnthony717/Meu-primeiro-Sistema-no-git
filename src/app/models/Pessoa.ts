export class Pessoa {
  nome: string;
  idade: number;
  descricao: string;
  partido: string;
  abrevpartido: string;
  cor: string;      // NOVO: cor do partido
  foto: string | null;  // NOVO: foto do candidato (base64)
  votos?: number;

  constructor() {
    this.nome = '';
    this.idade = 0;
    this.descricao = '';
    this.partido = '';
    this.abrevpartido = '';
    this.cor = '#0d59f2'; // Azul padrão
    this.foto = null;
    this.votos = 0;
  }
}
