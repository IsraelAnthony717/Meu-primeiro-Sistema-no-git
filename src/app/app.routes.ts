import { Router, Routes } from '@angular/router';
import { Casa } from './casa/casa';
import { Didatos } from './didatos/didatos';
import { Resultados } from './resultados/resultados';
import { Como } from './como/como';
import { AdmCandidato } from './admcandidato/admcandidato';
import { EleitorComponent } from './eleitor.component/eleitor.component';
import { AlertaComponent } from './alerta/alerta';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Casa },
  { path: 'didatos', component: Didatos },
  { path: 'resultados', component: Resultados },
  { path: 'como', component: Como },
  { path: 'admcandidato', component: AdmCandidato },
  { path: 'eleitor.component', component: EleitorComponent },
  { path: 'alerta', component: AlertaComponent }
];



/*import { Routes } from '@angular/router';

export const routes: Routes = [];*/
