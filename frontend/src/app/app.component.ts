import { Component, Inject, OnInit } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { UserService } from './services/user.service'; // adjust your path
import { ProfileDialogComponent } from './pages/ProfileDialog/ProfileDialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  loggedIn: boolean = false; // Track login state

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    private userService: UserService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.checkLoginStatus();

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.checkLoginStatus();
      }
    });
  }

  checkLoginStatus(): void {
    if (isPlatformBrowser(this.platformId)) {
      const userId = localStorage.getItem('userId');
      this.loggedIn = !!userId;
    }
  }

  isLoggedIn(): boolean {
    return this.loggedIn;
  }

  disconnect(): void {
    this.userService.logout().subscribe({
      next: () => {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.removeItem('userId');
        }
        this.loggedIn = false;
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Logout Error:', err);
        if (isPlatformBrowser(this.platformId)) {
          localStorage.removeItem('userId');
        }
        this.loggedIn = false;
        this.router.navigate(['/']);
      },
    });
  }

  openProfileDialog(): void {
    const dialogRef = this.dialog.open(ProfileDialogComponent, {
      width: '400px',
    });
  
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const userId = localStorage.getItem('userId');
        if (userId) {
          this.userService.updateUserProfile(userId, result).subscribe({
            next: () => {
              console.log('Profile updated successfully');
              // Fetch updated user data
              this.refreshUserData(userId);
            },
            error: (err) => {
              console.error('Error updating profile:', err);
            },
          });
        }
      }
    });
  }
  
  refreshUserData(userId: string): void {
    this.userService.getUserById(userId).subscribe({
      next: (updatedUser) => {
        console.log('Updated user data:', updatedUser);
        // Update frontend UI/state with the new user data if needed
      },
      error: (err) => {
        console.error('Error fetching updated user data:', err);
      },
    });
  }
}
