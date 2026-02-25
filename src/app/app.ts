import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AdmEleitor } from './admeleitor/admeleitor';
import { AdmCandidato } from './admcandidato/admcandidato'; // added import

@Component({
  selector: 'app-root',
  standalone: true,             // if using standalone components
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    AdmCandidato
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('meu-projeto');
}
