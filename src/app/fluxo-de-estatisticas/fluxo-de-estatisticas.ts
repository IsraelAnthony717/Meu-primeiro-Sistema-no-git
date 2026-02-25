/*import { Component, OnInit } from '@angular/core';
import { FluxoDeEstatisticasService } from '../services/fluxo-de-estatisticas.service';
import { VotingFlow } from '../models/voting-flow.model';

@Component({
  selector: 'app-fluxo-de-estatisticas',
  templateUrl: './fluxo-de-estatisticas.html',
  styleUrls: ['./fluxo-de-estatisticas.css']
})
export class FluxoDeEstatisticasComponent implements OnInit {
  flowData?: VotingFlow;
  selectedDate: string = 'Hoje';

  constructor(private flowService: FluxoDeEstatisticasService) { }

  ngOnInit(): void {
    this.loadFlowData(this.selectedDate);
  }

  loadFlowData(date: string): void {
    this.selectedDate = date;
    this.flowService.getVotingFlow(date).subscribe(data => {
      this.flowData = data;
    });
  }
}
*/
