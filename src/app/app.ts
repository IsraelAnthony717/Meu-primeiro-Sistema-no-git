import { Component, signal } from '@angular/core';

import { CommonModule } from '@angular/common';

import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AdmEleitor } from './admeleitor/admeleitor';
import { AdmCandidato } from './admcandidato/admcandidato';
import { RouterOutlet } from "@angular/router";
import { Israelexe5 } from "./ReactiveFomrsModule/israelexe5";

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, HttpClientModule, AdmCandidato, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('meu-projeto');
}
