import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-splash',
  template: `
    <div class="splash-container">
      <h1>Pokedex</h1>
      <div class="loader"></div>
    </div>
  `,
  styles: [`
    .splash-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background: white;
    }
    .loader {
      margin-top: 20px;
      border: 6px solid #eee;
      border-top: 6px solid #42a5f5;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }
    @keyframes spin { 100% { transform: rotate(360deg); } }
  `]
})
export class SplashComponent {}
