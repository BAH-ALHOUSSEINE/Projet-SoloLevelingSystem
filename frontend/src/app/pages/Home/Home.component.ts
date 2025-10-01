import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

/**
 * HomeComponent is the main component for the home page.
 * It provides navigation to the sign-in and sign-up pages.
 *
 * @component
 * @selector app-home
 * @imports CommonModule
 * @templateUrl ./Home.component.html
 * @styleUrls ./Home.component.css
 */
@Component({
  standalone: true,
  selector: 'app-home', 
  imports: [CommonModule],
  templateUrl: './Home.component.html',
  styleUrls: ['./Home.component.css']
})
export class HomeComponent {
  constructor(private router: Router) {}

  goToSignIn() {
    this.router.navigate(['/sign-in']);
  }

  goToSignUp() {
    this.router.navigate(['/sign-up']);
  }
}
