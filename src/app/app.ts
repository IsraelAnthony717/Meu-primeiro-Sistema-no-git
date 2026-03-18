import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet,], // <-- use o nome da classe
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('meu-projeto');
}



/*@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AdmCandidato, EleitorComponent], // <-- use o nome da classe
  template: `
    <div style="display: flex; gap: 2rem; padding: 1rem;">
      <button (click)="mostrar = 'admin'">Admin</button>
      <button (click)="mostrar = 'eleitor'">Eleitor</button>
    </div>
    <app-admcandidato *ngIf="mostrar === 'admin'"></app-admcandidato>
    <app-eleitor *ngIf="mostrar === 'eleitor'"></app-eleitor>
  `
})
export class App {
  mostrar: 'admin' | 'eleitor' = 'admin';
}*/

