import { Component, signal } from '@angular/core';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';


@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  imports: [FormulaireContact],
  template: `
  <h1>Gestionnaire de Contacts</h1>
  <app-formulaire-contact></app-formulaire-contact>
  
  `
})
export class App {
  title = 'gestion-contacts';
}
