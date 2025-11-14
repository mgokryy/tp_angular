import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <div class="center" style="margin-top: 50px;">
      <h1>404 - Page introuvable</h1>
      <p>Le chemin demandé n'existe pas.</p>
      <a routerLink="/pokemon/all" class="btn">Retour à la liste</a>
    </div>
  `
})
export class NotFoundComponent {}
