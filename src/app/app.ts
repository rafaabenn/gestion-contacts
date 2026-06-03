// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { Contact } from './contact.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormulaireContactComponent, ListeContactsComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  mesContacts: Contact[] = [];

  // Statistiques calculées
  get nombreContacts(): number {
    return this.mesContacts.length;
  }

  get messageStatut(): string {
    if (this.mesContacts.length === 0) return 'Carnet vide';
    if (this.mesContacts.length === 1) return '1 contact';
    return `${this.mesContacts.length} contacts`;
  }

  // constructor vide (pas de service ici dans le TP2)
  constructor() {}

  ngOnInit(): void {
    // Pré-remplir avec 2 contacts de démo
    this.mesContacts = [
      { nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' },
      { nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' },
    ];
    console.log('AppComponent initialisé avec', this.mesContacts.length, 'contacts');
  }

  // Reçoit le contact émis par FormulaireContact via @Output
  ajouterContact(contact: Contact): void {
    this.mesContacts = [...this.mesContacts, contact]; // nouveau tableau !
    console.log('Contact ajouté :', contact);
  }

  // Reçoit l'index émis par ListeContacts via @Output
  supprimerContact(index: number): void {
    this.mesContacts = this.mesContacts.filter((_, i) => i !== index);
    console.log(`Contact ${index} supprimé. Reste : ${this.mesContacts.length}`);
  }
}