import { Component, OnInit } from '@angular/core';
import { DataService } from '../services/data.service';
import { Candidato, CandidatoStats } from '../shared/interfaces/candidato.interface';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CandidatoService } from '../services/candidato.service';

@Component({
  selector: 'app-admcandidato',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admcandidato.html',
  styleUrls: ['./admcandidato.css']
})
export class AdmCandidato implements OnInit {
  candidatos: Candidato[] = [];
  allCandidatos: Candidato[] = [];
  candidatoStats: CandidatoStats | undefined;
  searchQuery: string = '';

  // UI state
  newCandidateFormVisible = false;
  newCandidate: Partial<Candidato> = {};
  saving = false;
  nameError: string = '';

  constructor(private dataService: DataService, private candidatoService: CandidatoService) { }

  ngOnInit(): void {
    this.loadCandidatoStats();
    this.loadCandidatos();
  }

  loadCandidatoStats(): void {
    this.candidatoService.getStats().subscribe(stats => {
      this.candidatoStats = stats;
    });
  }

  loadCandidatos(): void {
    this.candidatoService.getCandidatos().subscribe(candidatos => {
      this.allCandidatos = candidatos;
      this.candidatos = [...candidatos];
    });
  }

  onSearch(): void {
    const q = this.searchQuery.trim().toLowerCase();
    this.candidatos = this.allCandidatos.filter(c => {
      return !q || c.nome.toLowerCase().includes(q) || c.partidoSigla.toLowerCase().includes(q) || c.partidoNome.toLowerCase().includes(q);
    });
  }
}
