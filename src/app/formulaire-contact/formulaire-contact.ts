// src/app/formulaire-contact/formulaire-contact.component.ts
import { Component, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './formulaire-contact.html',
})
export class FormulaireContactComponent implements OnInit, OnDestroy {

  // ── Propriétés pour l'interpolation (Exercice 2A) ──────────
  prenom: string = 'Ahmed';
  note: number = 17;
  notes: number[] = [14, 16, 18, 12, 17];
  dateAujourdhui: string = new Date().toLocaleDateString('fr-FR');

  // ── Propriétés pour le Property Binding (Exercice 2B) ──────
  imageUrl: string = 'https://picsum.photos/200/100';
  boutonActif: boolean = false;
  tailleTexte: number = 18;
  classeCSS: string = 'alerte-info';

  // ── Propriétés pour l'Event Binding (Exercice 2C) ──────────
  compteur: number = 0;
  couleurBouton: string = 'gris';
  texteInput: string = '';

  // ── Propriétés pour le Two-Way Binding (Exercice 2D) ───────
  nom: string = '';
  email: string = '';
  telephone: string = '';
  age: number = 0;

  // ── @Output pour la communication parent (Exercice 3) ──────
  @Output() contactSauvegarde = new EventEmitter<Contact>();

  // ── Lifecycle Hooks ────────────────────────────────────────
  constructor() {
    console.log('[1] constructor() — FormulaireContact créé');
  }

  ngOnInit(): void {
    console.log('[2] ngOnInit() — FormulaireContact initialisé');
  }

  ngOnDestroy(): void {
    console.log('[3] ngOnDestroy() — FormulaireContact détruit');
  }

  // ── Méthodes Event Binding ─────────────────────────────────
  incrementer(): void {
    this.compteur++;
  }

  decrementer(): void {
    if (this.compteur > 0) this.compteur--;
  }

  reinitialiser(): void {
    this.compteur = 0;
  }

  changerCouleur(c: string): void {
    this.couleurBouton = c;
  }

  onFrappe(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.texteInput = input.value;
  }

  // ── Méthode de sauvegarde (@Output) ───────────────────────
  sauvegarder(): void {
    if (this.nom.trim() && this.email.trim()) {
      this.contactSauvegarde.emit({
        nom: this.nom,
        email: this.email,
        telephone: this.telephone
      });
      // Réinitialiser le formulaire
      this.nom = this.email = this.telephone = '';
      this.age = 0;
    } else {
      alert('Veuillez remplir le nom et l\'email.');
    }
  }
}