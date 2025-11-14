import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { AuthService } from './auth/auth.service';
import { SplashComponent } from './splash/splash.component';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    SplashComponent,
    CommonModule,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pokedex-b3');

  showSplash = true;

  constructor(private auth: AuthService, private router: Router) {
    setTimeout(() => {
      this.showSplash = false;
    }, 1500);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
