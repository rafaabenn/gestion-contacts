import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-liste-contacts',
  imports: [CommonModule],
  templateUrl: './liste-contacts.html',
  styleUrl: './liste-contacts.css',
})
export class ListeContacts {
    contacts: Contact[] = [];
  
}