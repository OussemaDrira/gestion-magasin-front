import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MagasinListComponent } from './components/magasin/magasin-list/magasin-list.component';
import { MagasinFormComponent } from './components/magasin/magasin-form/magasin-form.component';
import { MagasinDetailComponent } from './components/magasin/magasin-detail/magasin-detail.component';
import { EmplacementListComponent } from './components/emplacement/emplacement-list/emplacement-list.component';
import { EmplacementFormComponent } from './components/emplacement/emplacement-form/emplacement-form.component';

const routes: Routes = [
  { path: '', redirectTo: '/magasins', pathMatch: 'full' },
  { path: 'magasins', component: MagasinListComponent },
  { path: 'magasins/new', component: MagasinFormComponent },
  { path: 'magasins/edit/:id', component: MagasinFormComponent },
  { path: 'magasins/:id', component: MagasinDetailComponent },

  { path: 'emplacements', component: EmplacementListComponent },
  { path: 'emplacements/new', component: EmplacementFormComponent },

  { path: '**', redirectTo: '/magasins' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
