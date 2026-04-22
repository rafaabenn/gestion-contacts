import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';


@Component({
  selector: 'app-formulaire-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire-contact.html',
  styleUrl: './formulaire-contact.css',
})

export class FormulaireContact {
  /*
  titre: string = 'Formulaire de contact';
  version: string = 'Angular 20';
  //properties for interpolation
  prenom: string ='Ahmed';
  note: number=17;
  notes: number[] = [14,16,18,12,17];
  dateAujourdhui: string = new Date().toLocaleDateString('fr-FR');
  //properties for property binding
  imageUrl: string = 'https://picsum.photos/200/100';
  boutonActif: boolean = false;
  tailleTexte: number = 18;
  classeCSS: string = 'alerte-info';
  //properties for event binding
  compteur: number = 0;
  couleurBouton: string = 'blue';
  texteInput: string = '';

  incrementer(): void{
    this.compteur++;
  }

  decrementer(): void{
    if (this.compteur > 0) {
      this.compteur--;
    }
  }

  reinitialiser(): void{
    this.compteur = 0;
  }

  changerCouleur(c: string): void{
    this.couleurBouton = c;
  }

  onFrappe(event: Event): void{
    const input = event.target as HTMLInputElement;
    this.texteInput = input.value;
  } 
  */

  //properties for two-way binding
  nom: string = '';
  email: string = '';
  telephone: string = '';
  age: number = 0;
}
