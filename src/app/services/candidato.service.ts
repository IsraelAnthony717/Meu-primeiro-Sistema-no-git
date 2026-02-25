import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Candidato, CandidatoStats } from '../shared/interfaces/candidato.interface';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class CandidatoService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getCandidatos(): Observable<Candidato[]> {
    return this.http.get<Candidato[]>(`${this.api}/candidatos`);
  }

  getStats(): Observable<CandidatoStats> {
    return this.http.get<CandidatoStats>(`${this.api}/candidatos/stats`);
  }

  searchCandidatos(query: string): Observable<Candidato[]> {
    let params = new HttpParams().set('q', query || '');
    return this.http.get<Candidato[]>(`${this.api}/candidatos/search`, { params });
  }

  createCandidato(candidato: Candidato): Observable<Candidato> {
    return this.http.post<Candidato>(`${this.api}/candidatos`, candidato);
  }
}
