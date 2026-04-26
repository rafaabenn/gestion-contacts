import { Component ,output,EventEmitter} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  imports: [FormsModule,CommonModule],
  templateUrl: './formulaire-contact.html',
  styleUrl: './formulaire-contact.css',
})
export class FormulaireContact {
  /*
  titre: string = 'Formulaire de contact';
  version: string = 'Angular 20';
  prenom :string = 'Ahmed';
  note: number = 17;
  notes:number[]=[14,16,18,12,17];
  dateAujourdhui:string = new Date().toLocaleDateString('fr-FR');
  imageUrl: string = 'https://picsum.photos/200/100';
  boutonActif: boolean = false;
  tailleTexte: number = 18;
  classeCSS: string = 'alerte-info';
  compteur:number = 0;
  couleurBouton: string='';
  texteInput :string= '';

  incrementer(): void{
    this.compteur++;
  }

  decrementer():void{
    if(this.compteur >0) this.compteur--;
  }

  reinitialiser():void {
    this.compteur = 0;
  }

  changerCouleur(c:string) :void{
    this.couleurBouton=c;
  }
  
  onFrappe(event: Event):void{
    const input = event.target as HTMLInputElement;
    this.texteInput = input.value;
  }
*/


  nom:string='';
  email:string='';
  telephone: string='';
  //age:number=0;

  contactSauvegarde = output<Contact>();

  sauvegarder():void{
    if(this.nom.trim() && this.email.trim()){
      this.contactSauvegarde.emit({
        nom: this.nom,
        email:this.email,
        telephone:this.telephone
      });
      this.nom=this.email=this.telephone='';
    }
    else{
      alert('Veillez remplir le nom et l\'email.');
    }
  }




}