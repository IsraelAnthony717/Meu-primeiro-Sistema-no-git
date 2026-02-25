/*import { Component, OnInit } from '@angular/core';
import { ContadorEstatisticaService } from '../services/contador-estatistica.service';
import { StatisticCard } from '../models/statistic-card.model';

@Component({
  selector: 'app-contador-estatistica',
  templateUrl: './contador-estatistica.html',
  styleUrls: ['./contador-estatistica.css']
})
export class ContadorEstatisticaComponent implements OnInit {
  cards: StatisticCard[] = [];

  constructor(private contadorService: ContadorEstatisticaService) { }

  ngOnInit(): void {
    this.contadorService.getStatisticCards().subscribe(data => {
      this.cards = data;
    });
  }
}
*/
