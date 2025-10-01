import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { UserService } from '../../services/user.service'; // Adjust path
import { CommonModule } from '@angular/common'; // Import CommonModule
import { Router } from '@angular/router';

/**
 * ProfileDialogComponent is a standalone Angular component that provides a dialog for editing user profiles.
 * It includes a form with fields for username, race, and title, and interacts with a UserService to fetch
 * and update user data.
 * 
 * @component
 * @selector app-profile-dialog
 * @templateUrl ./ProfileDialog.component.html
 * @styleUrls ./ProfileDialog.component.css
 * @imports [
 *   CommonModule,
 *   ReactiveFormsModule,
 *   MatFormFieldModule,
 *   MatInputModule,
 *   MatButtonModule,
 *   MatSelectModule,
 *   MatOptionModule
 * ]
 */
@Component({
  standalone: true,
  selector: 'app-profile-dialog',
  templateUrl: './ProfileDialog.component.html',
  styleUrls: ['./ProfileDialog.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatOptionModule,
  ],
})
export class ProfileDialogComponent implements OnInit {
  profileForm: FormGroup;
  races: string[] = ['Hunter', 'Mage', 'Warrior', 'Assassin', 'Healer'];

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ProfileDialogComponent>,
    private userService: UserService // Inject UserService
  ) {
    this.profileForm = this.fb.group({
      username: [''],
      race: [''],
      title: [''],
    });
  }

  /**
   * Lifecycle hook that is called after data-bound properties of a directive are initialized.
   * This method retrieves the user ID from localStorage and fetches the user data from the server.
   * If the user data is successfully retrieved, it pre-fills the profile form with the user data.
   * If there is an error fetching the user data, it logs the error to the console.
   */
  ngOnInit(): void {
    const userId = localStorage.getItem('userId'); // Retrieve user ID from localStorage or another source
    if (userId) {
      this.userService.getUserById(userId).subscribe({
        next: (user) => {
          // Prefill the form with user data
          this.profileForm.patchValue({
            username: user.username,
            race: user.race,
            title: user.title,
          });
        },
        error: (err) => {
          console.error('Error fetching user data:', err);
        },
      });
    }
  }

  close() {
    this.dialogRef.close();
  }

  /**
   * Handles the form submission for updating the user profile.
   * 
   * This method checks if the profile form is valid. If valid, it retrieves the user ID from local storage
   * and sends the updated profile data to the server using the `userService.updateUserProfile` method.
   * 
   * On successful update, it logs a success message, closes the dialog, and navigates to the status page.
   * If an error occurs during the update, it logs the error message.
   */
  onSubmit() {
    if (this.profileForm.valid) {
      const updatedData = this.profileForm.value;
      const userId = localStorage.getItem('userId'); // Fetch the user ID
  
      if (userId) {
        this.userService.updateUserProfile(userId, updatedData).subscribe({
          next: () => {
            console.log('Profile updated successfully');
            this.dialogRef.close(); // Close the dialog
            this.router.navigate(['/status']);          
          },
          error: (err) => {
            console.error('Error updating profile:', err);
          },
        });
      }
    }
  }
  
}
