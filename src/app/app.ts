import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CRUDAngular } from "./crud-angular/crud-angular";
import { ProjetoComponent } from "./projeto/projeto";
import { CommonModule } from '@angular/common';
import { Cnebi } from "./cnebi/cnebi";
import { Menu } from "./menu/menu";
import { Header } from "./header/header";
import { Menutop } from "./menutop/menutop";
import { Resumopp } from "./resumopp/resumopp";
import { Lseleitor } from "./lseleitor/lseleitor";
import { Candidato } from "./candidato/candidato";
import { CandPerfil } from "./cand-perfil/cand-perfil";
import { DetalhaI } from "./detalha-i/detalha-i";
import { DetalheII } from "./detalhe-ii/detalhe-ii";
import { DetalhaIII } from "./detalha-iii/detalha-iii";
import { Detalhamento3 } from "./detalhamento3/detalhamento3";
import { EleitorComponent } from "./eleitor/eleitor";

@Component({
  selector: 'app-root',
  imports: [CommonModule, EleitorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('meu-projeto');
}
