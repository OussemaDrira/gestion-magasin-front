import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MagasinListComponent } from './components/magasin/magasin-list/magasin-list.component';
import { MagasinDetailComponent } from './components/magasin/magasin-detail/magasin-detail.component';
import { MagasinFormComponent } from './components/magasin/magasin-form/magasin-form.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EmplacementListComponent } from './components/emplacement/emplacement-list/emplacement-list.component';
import { ProduitListComponent } from './components/produit/produit-list/produit-list.component';
import { EmplacementFormComponent } from './components/emplacement/emplacement-form/emplacement-form.component';


@NgModule({
  declarations: [
    AppComponent,
    MagasinListComponent,
    MagasinDetailComponent,
    MagasinFormComponent,
    EmplacementListComponent,
    ProduitListComponent,
    EmplacementFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,        
    ReactiveFormsModule,     
    FormsModule
    
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
