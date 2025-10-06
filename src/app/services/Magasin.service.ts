import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Magasin } from '../models/Magasin';
import { Emplacement } from '../models/Emplacement';

@Injectable({
  providedIn: 'root'
})
export class MagasinService {
  private apiUrl = 'http://localhost:8080/api/magasins';

  constructor(private http: HttpClient) { }

  getAllMagasins(): Observable<Magasin[]> {
    return this.http.get<Magasin[]>(this.apiUrl);
  }

  getMagasinById(id: number): Observable<Magasin> {
    return this.http.get<Magasin>(`${this.apiUrl}/${id}`);
  }

  getEmplacementsByMagasinId(id: number): Observable<Emplacement[]> {
    return this.http.get<Emplacement[]>(`${this.apiUrl}/${id}/emplacements`);
  }

  createMagasin(magasin: Magasin): Observable<Magasin> {
    return this.http.post<Magasin>(this.apiUrl, magasin);
  }

  updateMagasin(id: number, magasin: Magasin): Observable<Magasin> {
    return this.http.put<Magasin>(`${this.apiUrl}/${id}`, magasin);
  }

  deleteMagasin(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}