import { Component, OnInit } from '@angular/core';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';
import { ListeContacts } from './liste-contacts/liste-contacts';
import { Contact } from './contact.interface';

@Component({
  selector: 'app-root',
  imports: [FormulaireContact, ListeContacts],
  template: `
    <header>
      <h1>🔍 Gestionnaire de Contacts</h1>
      <span>{{ messageStatut }}</span>
    </header>

    <app-formulaire-contact
      (contactSauvegarde)="ajouterContact($event)">
    </app-formulaire-contact>

    <app-liste-contacts
      [contacts]="mesContacts"
      (contactSupprime)="supprimerContact($event)">
    </app-liste-contacts>
  `
})
export class App implements OnInit {
  mesContacts: Contact[] = [];

  ngOnInit(): void {
    this.mesContacts = [
      { nom: 'Rafaa Bennour',  email: 'rafaa.bennour@example.com',  telephone: '0600000001' },
      { nom: 'Yahya Larza',  email: 'yahya.larza@example.com', telephone: '0600000002' },
    ];
    console.log('App initialisé avec', this.mesContacts.length, 'contacts');
  }

  ajouterContact(contact: Contact): void {
    this.mesContacts = [...this.mesContacts, contact];  // new ref → triggers ngOnChanges
  }

  supprimerContact(index: number): void {
    this.mesContacts = this.mesContacts.filter((_, i) => i !== index);
  }

  get messageStatut(): string {
    const n = this.mesContacts.length;
    if (n === 0) return 'Carnet vide';
    return n === 1 ? '1 contact' : `${n} contacts`;
  }
}