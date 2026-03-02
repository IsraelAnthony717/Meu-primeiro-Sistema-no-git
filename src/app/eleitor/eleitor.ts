import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Pessoa } from '../models/Pessoa';
import { Eleitor } from '../models/Eleitor';
import { CandidatoService } from '../services/candidato.service';

@Component({
  selector: 'app-eleitor',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './eleitor.html',
  styleUrls: ['./eleitor.css']
})
export class EleitorComponent implements OnInit {

  // Lista de candidatos (vinda do service compartilhado)
  candidatos: Pessoa[] = [];

  // Dados do eleitor
  eleitorForm = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(3)]),
    tituloEleitor: new FormControl('', [Validators.required, Validators.minLength(12), Validators.maxLength(12)]),
    zona: new FormControl('', [Validators.required]),
    secao: new FormControl('', [Validators.required]),
    cidade: new FormControl('', [Validators.required])
  });

  // Controle de votação
  candidatoSelecionado: number = -1;
  votacaoConfirmada: boolean = false;
  mensagem: string = '';

  constructor(private candidatoService: CandidatoService) {}

  ngOnInit() {
    this.carregarCandidatos();
    // Assinar as mudanças na lista de candidatos
    this.candidatoService.candidatos$.subscribe(candidatos => {
      this.candidatos = candidatos;
    });
  }

  carregarCandidatos() {
    this.candidatos = this.candidatoService.carregarLocal();
  }

  // Selecionar um candidato para votar
  selecionarCandidato(index: number): void {
    if (!this.votacaoConfirmada) {
      this.candidatoSelecionado = index;
    }
  }

  // Confirmar voto
  confirmarVoto(): void {
    if (this.eleitorForm.valid && this.candidatoSelecionado >= 0) {
      // Registrar o voto (aqui você pode incrementar um contador no candidato, se quiser)
      this.candidatoService.votar(this.candidatoSelecionado);

      this.votacaoConfirmada = true;
      this.mensagem = `Voto confirmado para ${this.candidatos[this.candidatoSelecionado].nome}!`;

      // Salvar os dados do eleitor
      const eleitor = this.eleitorForm.value as Eleitor;
      eleitor.candidatoEscolhido = this.candidatoSelecionado;
      eleitor.votou = true;

      // Salvar lista de eleitores no localStorage (opcional)
      this.salvarEleitor(eleitor);

      console.log('Eleitor votou:', eleitor);
    } else {
      alert('Preencha todos os dados do eleitor e selecione um candidato!');
    }
  }

  // Salvar eleitor (opcional)
  salvarEleitor(eleitor: Eleitor): void {
    const eleitores = JSON.parse(localStorage.getItem('eleitores') || '[]');
    eleitores.push(eleitor);
    localStorage.setItem('eleitores', JSON.stringify(eleitores));
  }

  // Resetar votação
  novoVoto(): void {
    this.eleitorForm.reset();
    this.candidatoSelecionado = -1;
    this.votacaoConfirmada = false;
    this.mensagem = '';
  }

  // Verificar se há candidatos
  get temCandidatos(): boolean {
    return this.candidatos.length > 0;
  }

  // Gerar protocolo (usado no HTML)
  getProtocolo(): string {
    return Date.now().toString(36).toUpperCase();
  }
}
