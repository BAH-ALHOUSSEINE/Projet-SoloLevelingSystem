import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import Swal from 'sweetalert2'; // Import SweetAlert2

/**
 * SignInComponent is responsible for handling the sign-in process for users.
 * 
 * This component provides the necessary form fields for users to enter their email and password,
 * and handles the sign-in logic by interacting with the UserService. It also provides navigation
 * to the sign-up page for users who do not have an account.
 * 
 * @component
 * @selector app-sign-in
 * @imports [CommonModule, FormsModule]
 * @templateUrl ./SignIn.component.html
 * @styleUrls ./SignIn.component.css
 */
@Component({
  standalone: true,
  selector: 'app-sign-in',
  imports: [CommonModule, FormsModule],
  templateUrl: './SignIn.component.html',
  styleUrls: ['./SignIn.component.css'],
})
export class SignInComponent {
  signInEmail: string = '';
  signInPassword: string = '';
  errorMessage: string = '';

  constructor(private router: Router, private userService: UserService) {}

  /**
   * Handles the sign-in process for the user.
   * 
   * This method calls the `signIn` method of the `userService` with the provided email and password.
   * On successful sign-in, it logs the success message, stores the user ID in local storage,
   * displays a success alert, and navigates to the dashboard.
   * On failure, it logs the error message and displays an error alert.
   * 
   * @returns {void}
   */
  onSignIn(): void {
    this.userService
      .signIn(this.signInEmail, this.signInPassword)
      .subscribe({
        next: (res) => {
          console.log('Sign In Success:', res);
          localStorage.setItem('userId', res.userId);

          // Show success alert
          Swal.fire({
            icon: 'success',
            title: 'Welcome back!',
            text: 'You have successfully signed in.',
            confirmButtonText: 'Go to Dashboard',
          }).then(() => {
            // Navigate after the alert is closed
            this.router.navigate(['/status']);
          });
        },
        error: (err) => {
          console.error('Sign In Error:', err);

          // Show error alert
          Swal.fire({
            icon: 'error',
            title: 'Sign In Failed',
            text: err.error?.message || 'Error during sign in. Please try again.',
            confirmButtonText: 'Try Again',
          });
        },
      });
  }

  goToSignUp() {
    this.router.navigate(['/sign-up']);
  }
}
