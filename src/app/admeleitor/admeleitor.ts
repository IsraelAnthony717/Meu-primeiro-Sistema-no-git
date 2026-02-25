import { Component, OnInit } from '@angular/core';
import { DataService } from '../services/data.service';
import { Eleitor, EleitorStats } from '../shared/interfaces/eleitor.interface';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EleitorService } from '../services/eleitor.service';

@Component({
  selector: 'app-admeleitor',
  standalone: true,
  imports:[CommonModule, FormsModule],
  providers:[EleitorService],
  templateUrl: './admeleitor.html',
  styleUrls: ['./admeleitor.css']
})
export class AdmEleitor implements OnInit {
toggleAdvancedFilters(): void {
  this.showAdvancedFilters = !this.showAdvancedFilters;
}
  eleitores: Eleitor[] = [];
  allEleitores: Eleitor[] = [];
  eleitorStats: EleitorStats | undefined;
  searchQuery: string = '';
  selectedProvincia: string = 'Todas as Províncias';
  provincias: string[] = ['Todas as Províncias', 'Luanda', 'Huíla', 'Benguela', 'Huambo'];

  // UI state
  newEleitorFormVisible = false;
  newEleitor: Partial<Eleitor> = {};
  biError: string = '';
  showAdvancedFilters = false;
  municipioFilter: string = '';
  statusFilter: string = '';

  constructor(private dataService: DataService, private eleitorService: EleitorService) { }



  ngOnInit(): void {
  this.carregarDados();
}

carregarDados(): void {
  this.eleitorService.getStats().subscribe(s => this.eleitorStats = s);
  this.eleitorService.getEleitores().subscribe(e => {
    this.allEleitores = e;
    this.eleitores = [...e];
  });
}

onSearch(): void {
  // local filtering based on entered criteria
  const q = this.searchQuery.trim().toLowerCase();
  this.eleitores = this.allEleitores.filter(el => {
    const matchesText = !q || el.nomeCompleto.toLowerCase().includes(q) || el.bi.toLowerCase().includes(q);
    const matchesProv = this.selectedProvincia === 'Todas as Províncias' || el.provincia === this.selectedProvincia;
    const matchesMun = !this.municipioFilter || el.municipio.toLowerCase().includes(this.municipioFilter.toLowerCase());
    const matchesStatus = !this.statusFilter || el.statusVoto === this.statusFilter;
    return matchesText && matchesProv && matchesMun && matchesStatus;
  });
}

onProvinciaChange(): void {
  // when the province selection changes, just re-run the search
  this.onSearch();
}

getIniciais(nome: string): string {
  if (!nome) return '';
  const parts = nome.split(' ').filter(p => p.length > 0);
  return parts.map(p => p[0].toUpperCase()).join('');
}


// called when the "+ Novo Registro" button is clicked
addNewRegistro(): void {
    this.newEleitorFormVisible = true;
  }
  selectProvincia(prov: string): void {
    if (prov && this.selectedProvincia !== prov) {
      this.selectedProvincia = prov;
      this.onSearch();
    }
  }



  // chamado ao salvar novo eleitor
  saveNewEleitor(): void {
    if (!this.newEleitor.nomeCompleto) return;
    // validação do BI antes de prosseguir
    if (this.newEleitor.bi && !this.validateBI(this.newEleitor.bi)) {
      this.biError = 'Número de BI inválido';
      return;
    }
    this.biError = '';
    this.saving = true;
    const eleitor: Eleitor = {
      nomeCompleto: this.newEleitor.nomeCompleto,
      bi: this.newEleitor.bi || '',
      provincia: this.newEleitor.provincia || '',
      municipio: this.newEleitor.municipio || '',
      mesaVoto: this.newEleitor.mesaVoto || '',
      statusVoto: 'Pendente',
      registradoEm: new Date().toISOString()
    };
    this.eleitorService.createEleitor(eleitor).subscribe({
      next: () => {
        this.carregarDados(); // Recarrega lista e stats do backend
        this.newEleitorFormVisible = false;
        this.newEleitor = {};
        this.saving = false;
      },
      error: () => {
        alert('Erro ao salvar eleitor. Tente novamente.');
        this.saving = false;
      }
    });
  }

  // valida formato básico de BI
  validateBI(bi: string): boolean {
    // exemplo genérico: pelo menos 5 caracteres alfanuméricos
    const pattern = /^[0-9A-Za-z]{5,}$/;
    return pattern.test(bi);
  }

cancelNewEleitor(): void {
  this.newEleitorFormVisible = false;
  this.newEleitor = {};
}

  // Feedback visual de salvamento
  saving: boolean = false;
  // Lógica de paginação (a ser implementada no HTML e aqui)
  // currentPage: number = 1;
  // itemsPerPage: number = 10;
  // totalPages: number = 0;
  // paginatedEleitores: Eleitor[] = [];

  // updatePagination(): void {
  //   this.totalPages = Math.ceil(this.eleitores.length / this.itemsPerPage);
  //   const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  //   const endIndex = startIndex + this.itemsPerPage;
  //   this.paginatedEleitores = this.eleitores.slice(startIndex, endIndex);
  // }

  // goToPage(page: number): void {
  //   if (page >= 1 && page <= this.totalPages) {
  //     this.currentPage = page;
  //     this.updatePagination();
  //   }
  // }
}
