/*import { Component, OnInit } from '@angular/core';
import { DistribuicaoParticipacaoEstatisticasService } from '../services/distribuicao-participacao-estatisticas.service';
import { GenderDistribution } from '../models/gender-distribution.model';
import { AgeDistribution } from '../models/age-distribution.model';

@Component({
  selector: 'app-distribuicao-participacao-de-estatisticas',
  templateUrl: './distribuicao-participacao-de-estatisticas.html',
  styleUrls: ['./distribuicao-participacao-de-estatisticas.css']
})
export class DistribuicaoParticipacaoEstatisticasComponent implements OnInit {
  genderData?: GenderDistribution;
  ageData?: AgeDistribution;

  constructor(private service: DistribuicaoParticipacaoEstatisticasService) { }

  ngOnInit(): void {
    this.service.getGenderDistribution().subscribe(data => {
      this.genderData = data;
    });

    this.service.getAgeDistribution().subscribe(data => {
      this.ageData = data;
    });
  }
}
*/
