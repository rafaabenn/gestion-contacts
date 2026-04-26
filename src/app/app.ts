import { Component} from '@angular/core';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';
import { ListeContacts } from './liste-contacts/liste-contacts';  
import { Contact } from './contact.interface';
@Component({
  selector: 'app-root',
  templateUrl:'./app.html',
  imports:[FormulaireContact,ListeContacts],
  styleUrl: './app.css'
})
export class App {
  title='gestion-contacts';
}