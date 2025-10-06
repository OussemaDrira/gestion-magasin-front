import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Magasin } from 'src/app/models/Magasin';
import { MagasinService } from 'src/app/services/Magasin.service';

@Component({
  selector: 'app-magasin-list',
  templateUrl: './magasin-list.component.html',
  styleUrls: ['./magasin-list.component.css']
})
export class MagasinListComponent implements OnInit {
  magasins: Magasin[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private magasinService: MagasinService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadMagasins();
  }

  loadMagasins(): void {
    this.loading = true;
    this.magasinService.getAllMagasins().subscribe({
      next: (data) => {
        this.magasins = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des magasins', error);
        this.errorMessage = 'Erreur lors du chargement des magasins';
        this.loading = false;
      }
    });
  }

  viewDetails(id: number): void {
    this.router.navigate(['/magasins', id]);
  }

  editMagasin(id: number): void {
    this.router.navigate(['/magasins/edit', id]);
  }

  deleteMagasin(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce magasin ?')) {
      this.magasinService.deleteMagasin(id).subscribe({
        next: () => {
          this.loadMagasins();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression', error);
          alert('Erreur lors de la suppression du magasin');
        }
      });
    }
  }

  addMagasin(): void {
    this.router.navigate(['/magasins/new']);
  }
}