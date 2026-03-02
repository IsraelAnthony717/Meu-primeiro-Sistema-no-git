import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Pessoa } from '../models/Pessoa';
import { CandidatoService } from '../services/candidato.service';
import { EleitorComponent } from "../eleitor/eleitor";

@Component({
  selector: 'app-admcandidato',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, EleitorComponent],
  templateUrl: './admcandidato.html',
  styleUrls: ['./admcandidato.css']
})
export class AdmCandidato implements OnInit {

  // Objeto de formulário ATUALIZADO com cor e foto
  formulario = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(4)]),
    descricao: new FormControl('', [Validators.required, Validators.minLength(20)]),
    idade: new FormControl(null, [Validators.required, Validators.min(35)]),
    partido: new FormControl('', [Validators.required, Validators.minLength(4)]),
    abrevpartido: new FormControl('', [Validators.required, Validators.maxLength(4)]),
    // NOVOS CAMPOS
    cor: new FormControl('#0d59f2', [Validators.required]),
    foto: new FormControl(null)
  });

  // Preview da imagem
  imagePreview: string | ArrayBuffer | null = null;
  imagemSelecionada: File | null = null;

  // Visibilidade de botões
  botaos: boolean = true;

  // Vetor de candidatos
  vetor: Pessoa[] = [];

  // Armazenar índice da pessoa selecionada
  indice: number = -1;

  constructor(private candidatoService: CandidatoService) {}

  ngOnInit() {
    this.carregarCandidatos();
  }

  // Carregar candidatos do localStorage
  carregarCandidatos() {
    this.vetor = this.candidatoService.carregarLocal();
  }

  // Método para lidar com seleção de arquivo
  onFileSelected(event: any): void {
    const file: File = event.target.files[0];

    if (file) {
      this.imagemSelecionada = file;

      // Criar preview
      const reader = new FileReader();
      reader.onload = (e) => {
        this.imagePreview = e.target?.result || null;
      };
      reader.readAsDataURL(file);
    }
  }

  // Função de cadastro
  cadastrar() {
    if (this.formulario.valid) {
      // Se tiver imagem selecionada, converter para base64
      if (this.imagemSelecionada) {
        const reader = new FileReader();
        reader.onload = (e) => {
          // Adicionar a foto ao formulário
          this.formulario.patchValue({
            foto: e.target?.result as string
          });
          this.salvarCandidato();
        };
        reader.readAsDataURL(this.imagemSelecionada);
      } else {
        this.salvarCandidato();
      }
    }
  }

  // Método auxiliar para salvar
  salvarCandidato() {
    const novoCandidato = this.formulario.value as Pessoa;

    // Usar o service para adicionar
    this.vetor = this.candidatoService.adicionarLocal(novoCandidato);

    this.limparFormulario();
    console.log('Candidato cadastrado:', novoCandidato);
  }

  // Método para limpar formulário
  limparFormulario() {
    this.formulario.reset({
      cor: '#0d59f2' // Mantém a cor padrão
    });
    this.imagePreview = null;
    this.imagemSelecionada = null;
    this.botaos = true;
    this.indice = -1;
  }

  // Função de seleção
  selecionar(indice: number) {
    this.indice = indice;

    this.formulario.setValue({
      nome: this.vetor[indice].nome,
      idade: this.vetor[indice].idade,
      descricao: this.vetor[indice].descricao,
      partido: this.vetor[indice].partido,
      abrevpartido: this.vetor[indice].abrevpartido,
      cor: this.vetor[indice].cor || '#0d59f2',
      foto: this.vetor[indice].foto || null
    });

    // Se tiver foto, mostrar preview
    if (this.vetor[indice].foto) {
      this.imagePreview = this.vetor[indice].foto;
    }

    this.botaos = false;
  }

  // Função de alteração
  alterar() {
    if (this.indice >= 0) {
      if (this.imagemSelecionada) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.formulario.patchValue({
            foto: e.target?.result as string
          });
          this.executarAlteracao();
        };
        reader.readAsDataURL(this.imagemSelecionada);
      } else {
        this.executarAlteracao();
      }
    }
  }

  executarAlteracao() {
    const candidatoAtualizado = this.formulario.value as Pessoa;

    // Usar o service para atualizar
    this.vetor = this.candidatoService.atualizarLocal(this.indice, candidatoAtualizado);

    this.limparFormulario();
  }

  // Função de remoção
  remover() {
    if (this.indice >= 0) {
      // Usar o service para remover
      this.vetor = this.candidatoService.removerLocal(this.indice);
      this.limparFormulario();
    }
  }

  // Função de cancelamento
  cancelar() {
    this.limparFormulario();
  }
}
