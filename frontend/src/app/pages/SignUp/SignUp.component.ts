import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2'; // Import SweetAlert2

/**
 * @component SignUpComponent
 * @description
 * This component handles the user sign-up process. It includes form fields for username, email, password, 
 * confirm password, race, title, nationality, and location. It also provides a list of countries for the 
 * nationality field.
 * 
 * @property {string} signUpUsername - The username entered by the user.
 * @property {string} signUpEmail - The email entered by the user.
 * @property {string} signUpPassword - The password entered by the user.
 * @property {string} confirmPassword - The password confirmation entered by the user.
 * @property {string} signUpRace - The race entered by the user.
 * @property {string} signUpTitle - The title entered by the user.
 * @property {string} signUpNationality - The nationality selected by the user.
 * @property {string} signUpLocation - The location entered by the user.
 * @property {string[]} countries - List of countries available for selection.
 * 
 * @constructor
 * @param {Router} router - Angular Router for navigation.
 * @param {UserService} userService - Service to handle user-related operations.
 * 
 * @method onSignUp
 * @description
 * Handles the sign-up process. Validates the password and confirm password fields. If they match, it sends 
 * the sign-up data to the user service. On success, it shows a success message and navigates to the sign-in 
 * page. On failure, it shows an error message.
 * 
 * @method goToSignIn
 * @description
 * Navigates the user to the sign-in page.
 */
@Component({
  standalone: true,
  selector: 'app-sign-up',
  imports: [CommonModule, FormsModule], // Include FormsModule here
  templateUrl: './SignUp.component.html',
  styleUrls: ['./SignUp.component.css'],
})
export class SignUpComponent {
  signUpUsername: string = '';
  signUpEmail: string = '';
  signUpPassword: string = '';
  confirmPassword: string = '';
  signUpRace: string = '';
  signUpTitle: string = '';
  signUpNationality: string = '';
  signUpLocation: string = '';

  countries: string[] = ['USA', 'Canada', 'UK', 'France', 'Germany', 'Japan', 'India'];

  constructor(private router: Router, private userService: UserService) {}

  /**
   * Handles the sign-up process for a new user.
   * 
   * This method performs the following steps:
   * 1. Checks if the password and confirm password fields match.
   *    - If they do not match, it displays an error message using Swal.
   * 2. Constructs the sign-up data object with user details.
   * 3. Calls the userService's signUp method to send the sign-up data to the server.
   * 4. Subscribes to the sign-up observable to handle the response:
   *    - On success, it displays a success message using Swal and navigates to the sign-in page.
   *    - On error, it displays an error message using Swal with the error details.
   */
  onSignUp() {
    if (this.signUpPassword !== this.confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Passwords Do Not Match',
        text: 'Please make sure both passwords are the same.',
        confirmButtonText: 'Try Again',
      });
      return;
    }

    const signUpData = {
      username: this.signUpUsername,
      email: this.signUpEmail,
      password: this.signUpPassword,
      race: this.signUpRace,
      title: this.signUpTitle,
      nationality: this.signUpNationality,
      location: this.signUpLocation,
    };

    this.userService.signUp(signUpData).subscribe({
      next: (res) => {
        console.log('Sign Up Success:', res);

        Swal.fire({
          icon: 'success',
          title: 'Sign Up Successful!',
          text: 'Your account has been created successfully.',
          confirmButtonText: 'Go to Sign In',
        }).then(() => {
          this.router.navigate(['/sign-in']);
        });
      },
      error: (err) => {
        console.error('Sign Up Error:', err);

        Swal.fire({
          icon: 'error',
          title: 'Sign Up Failed',
          text: err.error.message || 'An error occurred during sign-up. Please try again.',
          confirmButtonText: 'Try Again',
        });
      },
    });
  }

  goToSignIn() {
    this.router.navigate(['/sign-in']);
  }
}
