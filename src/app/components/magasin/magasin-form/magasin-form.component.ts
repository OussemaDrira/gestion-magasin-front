import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MagasinService } from 'src/app/services/Magasin.service';

@Component({
  selector: 'app-magasin-form',
  templateUrl: './magasin-form.component.html',
  styleUrls: ['./magasin-form.component.css']
})
export class MagasinFormComponent implements OnInit {
  magasinForm!: FormGroup;
  isEditMode = false;
  magasinId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private magasinService: MagasinService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Créer le formulaire
    this.magasinForm = this.fb.group({
      nom: ['', Validators.required],
      adresse: ['', Validators.required],
      dateOuverture: ['', Validators.required]
    });

    // Vérifier si mode édition
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.magasinId = +id;
      this.chargerMagasin();
    }
  }

  chargerMagasin(): void {
    if (this.magasinId) {
      this.magasinService.getMagasinById(this.magasinId).subscribe(data => {
        this.magasinForm.patchValue(data);
      });
    }
  }

  onSubmit(): void {
    if (this.magasinForm.valid) {
      if (this.isEditMode && this.magasinId) {
        // Modifier
        this.magasinService.updateMagasin(this.magasinId, this.magasinForm.value).subscribe({
          next: () => {
            alert('Magasin modifié !');
            this.router.navigate(['/magasins']);
          },
          error: () => alert('Erreur !')
        });
      } else {
        // Créer
        this.magasinService.createMagasin(this.magasinForm.value).subscribe({
          next: () => {
            alert('Magasin créé !');
            this.router.navigate(['/magasins']);
          },
          error: () => alert('Erreur !')
        });
      }
    }
  }

  annuler(): void {
    this.router.navigate(['/magasins']);
  }
}