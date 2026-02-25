/*import { Component, OnInit } from '@angular/core';
import { HeaderEstatisticasService } from '../services/header-estatisticas.service';
import { HeaderStatistic } from '../models/header-statistic.model';

@Component({
  selector: 'app-header-estatisticas',
  templateUrl: './header-estatisticas.html',
  styleUrls: ['./header-estatisticas.css']
})
export class HeaderEstatisticasComponent implements OnInit {
  // Variável que armazenará os dados vindos do Node.js
  headerData?: HeaderStatistic;

  constructor(private headerService: HeaderEstatisticasService) { }

  ngOnInit(): void {
    // Ao iniciar o componente, procura os dados iniciais na API
    this.headerService.getHeaderStatistics().subscribe({
      next: (data) => {
        this.headerData = data;
      },
      error: (err) => {
        console.error('Erro ao carregar dados do cabeçalho:', err);
      }
    });
  }

  // Método chamado pelos botões de 'tabs' no HTML para mudar o filtro
  changeScope(scope: 'Nacional' | 'Provincial' | 'Municipal'): void {
    this.headerService.updateScope(scope).subscribe({
      next: (data) => {
        this.headerData = data;
      },
      error: (err) => {
        console.error('Erro ao atualizar o escopo:', err);
      }
    });
  }
}
*/
