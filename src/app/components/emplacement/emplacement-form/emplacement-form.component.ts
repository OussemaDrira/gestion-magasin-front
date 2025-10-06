import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Emplacement } from 'src/app/models/Emplacement';
import { Magasin } from 'src/app/models/Magasin';
import { EmplacementService } from 'src/app/services/Emplacement.service';
import { MagasinService } from 'src/app/services/Magasin.service';

@Component({
  selector: 'app-emplacement-form',
  templateUrl: './emplacement-form.component.html',
  styleUrls: ['./emplacement-form.component.css']
})
export class EmplacementFormComponent implements OnInit {
  emplacementForm!: FormGroup;
  magasins: Magasin[] = [];
  isEditMode: boolean = false;
  emplacementId?: number;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private emplacementService: EmplacementService,
    private magasinService: MagasinService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadMagasins();
    this.checkEditMode();
  }

  initForm(): void {
    this.emplacementForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      type: ['', Validators.required],
      magasinId: ['', Validators.required],
      
    });
  }

  loadMagasins(): void {
    this.magasinService.getAllMagasins().subscribe({
      next: (data) => {
        this.magasins = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des magasins', error);
        this.errorMessage = 'Impossible de charger les magasins';
      }
    });
  }

  checkEditMode(): void {
    this.emplacementId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.emplacementId) {
      this.isEditMode = true;
      this.loadEmplacement(this.emplacementId);
    }
  }

  loadEmplacement(id: number): void {
    this.loading = true;
    this.emplacementService.getEmplacementById(id).subscribe({
      next: (emplacement) => {
        this.emplacementForm.patchValue({
          nom: emplacement.nom,
          type: emplacement.type,
          magasinId: emplacement.magasinId,
          
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur', error);
        this.errorMessage = 'Erreur lors du chargement de l\'emplacement';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.emplacementForm.valid) {
      this.loading = true;
      const emplacement: Emplacement = this.emplacementForm.value;

      if (this.isEditMode && this.emplacementId) {
        emplacement.id = this.emplacementId;
        this.emplacementService.updateEmplacement(this.emplacementId, emplacement).subscribe({
          next: () => {
            alert('Emplacement modifié avec succès !');
            this.router.navigate(['/emplacements']);
          },
          error: (error) => {
            console.error('Erreur', error);
            this.errorMessage = 'Erreur lors de la modification';
            this.loading = false;
          }
        });
      } else {
        this.emplacementService.createEmplacement(emplacement).subscribe({
          next: () => {
            alert('Emplacement créé avec succès !');
            this.router.navigate(['/emplacements']);
          },
          error: (error) => {
            console.error('Erreur', error);
            this.errorMessage = 'Erreur lors de la création';
            this.loading = false;
          }
        });
      }
    }
  }

  onCancel(): void {
    this.router.navigate(['/emplacements']);
  }
get nom() { return this.emplacementForm.get('nom'); }
get type() { return this.emplacementForm.get('type'); }
get magasinId() { return this.emplacementForm.get('magasinId'); }
}
