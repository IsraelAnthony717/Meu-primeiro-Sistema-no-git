import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Candidato } from '../admcandidato/admcandidato';

@Injectable({
  providedIn: 'root'
})
export class CandidatoService {

  // URL do backend Node.js
  private readonly API_URL = 'http://localhost:3000/api/candidatos';

  constructor(private http: HttpClient) {}

  /* =========================
     GET — LISTAR CANDIDATOS
  ========================= */
  getCandidatos(): Observable<Candidato[]> {
    return this.http.get<Candidato[]>(this.API_URL);
  }

  /* =========================
     POST — CRIAR CANDIDATO
  ========================= */
  criarCandidato(candidato: Candidato): Observable<Candidato> {
    return this.http.post<Candidato>(this.API_URL, candidato);
  }

  /* =========================
     PUT — ATUALIZAR
  ========================= */
  atualizarCandidato(id: number, candidato: Partial<Candidato>): Observable<Candidato> {
    return this.http.put<Candidato>(`${this.API_URL}/${id}`, candidato);
  }

  /* =========================
     DELETE — REMOVER
  ========================= */
  removerCandidato(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
