import { Component,Input, Output, EventEmitter, OnInit, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-liste-contacts',
  imports: [FormsModule],
  templateUrl: './liste-contacts.html',
  styleUrl: './liste-contacts.css',
})
export class ListeContacts implements OnInit, OnChanges, OnDestroy {
    @Input()  contacts: Contact[] = [];
    @Output() contactSupprime = new EventEmitter<number>();

    dateChargement: string = '';
    nombreAjouts: number = 0;
    recherche: string = '';

    constructor() {
      console.log('[1] constructor() appelé');
    }

    ngOnInit(): void {
    console.log('[2] ngOnInit() appelé');
    this.dateChargement = new Date().toLocaleTimeString('fr-FR');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['contacts']) {
      const { previousValue, currentValue, firstChange } = changes['contacts'];
      console.log('ngOnChanges() — premier appel ?', firstChange);
      console.log('  Avant :', previousValue?.length ?? 0, 'contact(s)');
      console.log('  Après :', currentValue?.length ?? 0, 'contact(s)');
      if (!firstChange) this.nombreAjouts++;
    }
  }

  ngOnDestroy(): void {
    console.log('[3] ngOnDestroy() — nettoyage');
  }

  get contactsFiltres(): Contact[] {
    if (!this.recherche.trim()) return this.contacts;
    const terme = this.recherche.toLowerCase();
    return this.contacts.filter(c =>
      c.nom.toLowerCase().includes(terme) ||
      c.email.toLowerCase().includes(terme)
    );
  }

  supprimer(index: number): void {
    if (confirm('Confirmer la suppression ?')) {
      this.contactSupprime.emit(index);
    }
  }

}