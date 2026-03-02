import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Pessoa } from '../models/Pessoa';

@Injectable({
  providedIn: 'root'
})
export class CandidatoService {
  private apiUrl = 'http://localhost:3000/candidatos'; // Ajuste para sua URL
  private storageKey = 'candidatos'; // Para armazenamento local

  constructor(private http: HttpClient) { }

  // ========== MÉTODOS COM API ==========

  listar(): Observable<Pessoa[]> {
    return this.http.get<Pessoa[]>(this.apiUrl);
  }

  criar(candidato: Partial<Pessoa>): Observable<Pessoa> {
    return this.http.post<Pessoa>(this.apiUrl, candidato);
  }

  atualizar(id: number, candidato: Partial<Pessoa>): Observable<Pessoa> {
    return this.http.put<Pessoa>(`${this.apiUrl}/${id}`, candidato);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  buscarPorId(id: number): Observable<Pessoa> {
    return this.http.get<Pessoa>(`${this.apiUrl}/${id}`);
  }

  // ========== MÉTODOS PARA ARMAZENAMENTO LOCAL ==========

  salvarLocal(candidatos: Pessoa[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(candidatos));
  }

  carregarLocal(): Pessoa[] {
    const dados = localStorage.getItem(this.storageKey);
    return dados ? JSON.parse(dados) : [];
  }

  adicionarLocal(candidato: Pessoa): Pessoa[] {
    const candidatos = this.carregarLocal();
    candidatos.push(candidato);
    this.salvarLocal(candidatos);
    return candidatos;
  }

  atualizarLocal(index: number, candidato: Pessoa): Pessoa[] {
    const candidatos = this.carregarLocal();
    if (candidatos[index]) {
      candidatos[index] = candidato;
      this.salvarLocal(candidatos);
    }
    return candidatos;
  }

  removerLocal(index: number): Pessoa[] {
    const candidatos = this.carregarLocal();
    if (index >= 0 && index < candidatos.length) {
      candidatos.splice(index, 1);
      this.salvarLocal(candidatos);
    }
    return candidatos;
  }

  votar(index: number): void {
  const candidatos = this.carregarLocal();
  if (candidatos[index]) {
    // Se não existir campo votos, inicializa
    if (!candidatos[index].votos) candidatos[index].votos = 0;
    candidatos[index].votos++;
    this.salvarLocal(candidatos);
    this.candidatosSubject.next(candidatos); // Notifica componentes
  }
}
}
