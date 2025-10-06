import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Emplacement } from '../models/Emplacement';
import { Produit } from '../models/Produit';

@Injectable({
  providedIn: 'root'
})
export class EmplacementService {
  private apiUrl = 'http://localhost:8080/api/emplacements';

  constructor(private http: HttpClient) { }

  getAllEmplacements(): Observable<Emplacement[]> {
    return this.http.get<Emplacement[]>(this.apiUrl);
  }

  getEmplacementById(id: number): Observable<Emplacement> {
    return this.http.get<Emplacement>(`${this.apiUrl}/${id}`);
  }

  getEmplacementsByMagasinId(magasinId: number): Observable<Emplacement[]> {
    return this.http.get<Emplacement[]>(`${this.apiUrl}/magasin/${magasinId}`);
  }

  getProduitsByEmplacementId(id: number): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/${id}/produits`);
  }

  createEmplacement(emplacement: Emplacement): Observable<Emplacement> {
    return this.http.post<Emplacement>(this.apiUrl, emplacement);
  }

  updateEmplacement(id: number, emplacement: Emplacement): Observable<Emplacement> {
    return this.http.put<Emplacement>(`${this.apiUrl}/${id}`, emplacement);
  }

  deleteEmplacement(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}