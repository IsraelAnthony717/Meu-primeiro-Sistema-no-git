import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CandidatoService } from '../services/candidato.service';

/* =========================
   INTERFACE
========================= */
export interface Candidat {
  id: number;
  nome: string;
  partido: string;
  sigla: string;
  biografia: string;
  tags: string[];
  ativo: boolean;
  avatarGradient: string;
}

@Component({
  selector: 'app-admcandidato',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admcandidato.html',
  styleUrls: ['./admcandidato.css']
})
export class AdmCandidato implements OnInit {

  /* =========================
     ESTADO GERAL
  ========================= */
  loading = false;
  filter = '';

  admin = {
    nome: 'Admin Logado',
    nivel: 'Nível 5 · Supremo'
  };

  sistema = {
    status: 'RESTRITO',
    protocolo: 'V1-SECURE'
  };

  stats = {
    total: 0,
    partidos: 0
  };

  /* =========================
     DADOS
  ========================= */
  candidatos: Candidato[] = [];

  constructor(private candidatoService: CandidatoService) {}

  /* =========================
     CICLO DE VIDA
  ========================= */
  ngOnInit(): void {
    this.carregarCandidatos();
  }

  /* =========================
     API
  ========================= */
  carregarCandidatos(): void {
    this.loading = true;

    this.candidatoService.getCandidatos().subscribe({
      next: (data) => {
        this.candidatos = data;
        this.atualizarStats();
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar candidatos', err);
        this.loading = false;
      }
    });
  }

  /* =========================
     FILTRO REAL (SEARCH)
  ========================= */
  get filteredCandidates(): Candidato[] {
    if (!this.filter.trim()) {
      return this.candidatos;
    }

    const termo = this.filter.toLowerCase();

    return this.candidatos.filter(c =>
      c.nome.toLowerCase().includes(termo) ||
      c.partido.toLowerCase().includes(termo) ||
      c.sigla.toLowerCase().includes(termo) ||
      c.tags.some(tag => tag.toLowerCase().includes(termo))
    );
  }

  /* =========================
     STATS
  ========================= */
  atualizarStats(): void {
    this.stats.total = this.candidatos.length;

    const partidosUnicos = new Set(
      this.candidatos.map(c => c.sigla)
    );

    this.stats.partidos = partidosUnicos.size;
  }

  /* =========================
     AÇÕES
  ========================= */
  logout(): void {
    console.log('Logout executado');
    // futuramente: authService.logout()
  }
}
