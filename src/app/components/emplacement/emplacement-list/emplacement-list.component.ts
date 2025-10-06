import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Emplacement } from 'src/app/models/Emplacement';
import { Magasin } from 'src/app/models/Magasin';
import { EmplacementService } from 'src/app/services/Emplacement.service';
import { MagasinService } from 'src/app/services/Magasin.service';

@Component({
  selector: 'app-emplacement-list',
  templateUrl: './emplacement-list.component.html',
  styleUrls: ['./emplacement-list.component.css']
})
export class EmplacementListComponent implements OnInit {
  emplacements: Emplacement[] = [];
  magasins: Magasin[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private emplacementService: EmplacementService,
    private magasinService: MagasinService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadEmplacements();
    this.loadMagasins();
  }

  loadEmplacements(): void {
    this.loading = true;
    this.emplacementService.getAllEmplacements().subscribe({
      next: (data) => {
        this.emplacements = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur', error);
        this.errorMessage = 'Erreur lors du chargement des emplacements';
        this.loading = false;
      }
    });
  }

  loadMagasins(): void {
    this.magasinService.getAllMagasins().subscribe({
      next: (data) => {
        this.magasins = data;
      }
    });
  }

  getMagasinName(magasinId: number): string {
    const magasin = this.magasins.find(m => m.id === magasinId);
    return magasin ? magasin.nom : 'N/A';
  }

  viewDetails(id: number): void {
    this.router.navigate(['/emplacements', id]);
  }

  editEmplacement(id: number): void {
    this.router.navigate(['/emplacements/edit', id]);
  }

  deleteEmplacement(id: number): void {
    if (confirm('Supprimer cet emplacement ?')) {
      this.emplacementService.deleteEmplacement(id).subscribe({
        next: () => {
          this.loadEmplacements();
          alert('Emplacement supprimé !');
        },
        error: () => alert('Erreur lors de la suppression')
      });
    }
  }

  addEmplacement(): void {
    this.router.navigate(['/emplacements/new']);
  }
}
