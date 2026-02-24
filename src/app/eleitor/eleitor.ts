import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../services/dashboard';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-eleitor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eleitor.html',
  styleUrls: ['./eleitor.css']
})
export class EleitorComponent implements OnInit {

  erro: string | null = null;
  carregando: boolean = false;

  totalListas: number = 0;
  dados: any = null;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.recarregarDados();
  }

  /** 🔄 Recarrega todos os dados da página */
  recarregarDados() {
    this.carregando = true;
    this.erro = null;

    this.dashboardService.getTotalListas().subscribe({
      next: (res: any) => {
        this.totalListas = res.total;
        this.carregando = false;
      },
      error: (err: any) => {
        this.erro = 'Erro ao carregar dados do servidor!';
        this.carregando = false;
        console.error(err);
      }
    });
  }

  /** 🔢 Formata números grandes (ex: 1200000 → 1.200.000) */
  formatarNumero(valor: number | null | undefined): string {
    if (!valor) return '0';
    return valor.toLocaleString('pt-PT');
  }

  /** 🗳️ Ação do botão votar */
  votarAgora() {
    console.log('Votar agora clicado');
    // futuramente: this.router.navigate(['/votacao']);
  }

  /** 👥 Ver candidatos */
  verCandidatos() {
    console.log('Ver candidatos clicado');
    // futuramente: this.router.navigate(['/candidatos']);
  }

  /** 🚪 Sair do sistema */
  sair() {
    console.log('Sair do sistema');
    // futuramente: limpar token + redirect
  }
}
