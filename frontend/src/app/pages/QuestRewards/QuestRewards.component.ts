import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import Swal from 'sweetalert2'; // Import SweetAlert2

@Component({
  standalone: true,
  selector: 'quest-rewards',
  templateUrl: './QuestRewards.component.html',
  styleUrls: ['./QuestRewards.component.css'],
})
export class QuestRewardsComponent implements OnInit {
  username: string = '';
  race: string = '';
  title: string = '';
  nationality: string = '';
  location: string = '';
  rank: string = '';
  level: number = 1;

  userId: string = '';
  hp: number = 0;
  maxHp: number = 100;
  mp: number = 0;
  maxMp: number = 100;
  stm: number = 0;
  maxStm: number = 100;
  fatigue: number = 0;
  exp: number = 0;
  maxExp: number = 100;

  str: number = 0;
  agi: number = 0;
  vit: number = 0;
  int: number = 0;
  per: number = 0;
  wis: number = 0;

  questType: 'physical' | 'mental' | 'spiritual' = 'physical'; // Default quest type

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  /**
   * Lifecycle hook that is called after data-bound properties of a directive are initialized.
   * Initializes the component by checking if the platform is a browser, retrieves the user ID from local storage,
   * and handles the case where the user ID is missing by showing an error message and redirecting to the sign-in page.
   * If the user ID is present, it logs the user ID, fetches user stats, and retrieves the quest type from the route parameters.
   */
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.userId = localStorage.getItem('userId') || '';
      if (!this.userId) {
        Swal.fire({
          icon: 'error',
          title: 'User ID Missing',
          text: 'Please log in again.',
          confirmButtonText: 'Go to Sign In',
        }).then(() => this.router.navigate(['/sign-in']));
      } else {
        console.log('User ID:', this.userId);
        this.fetchUserStats();
        this.questType = this.route.snapshot.paramMap.get('questType') as 'physical' | 'mental' | 'spiritual';
      }
    }
  }

/**
   * Fetches the user's stats from the backend service and updates the component's properties.
   * 
   * This method makes an HTTP request to retrieve the user's stats based on the `userId`.
   * On a successful response, it updates the component's properties with the received stats.
   * If the request fails, it displays an error message using SweetAlert and logs the error to the console.
   * 
   * @returns {void}
   */
  fetchUserStats(): void {
    this.userService.getUserStats(this.userId).subscribe({
      next: (statsResponse) => {
        this.hp = statsResponse.hp;
        this.mp = statsResponse.mp;
        this.stm = statsResponse.stm;
        this.fatigue = statsResponse.fatigue;
        this.exp = statsResponse.exp;
        this.str = statsResponse.str;
        this.agi = statsResponse.agi;
        this.vit = statsResponse.vit;
        this.int = statsResponse.int;
        this.per = statsResponse.per;
        this.wis = statsResponse.wis;

        console.log('Current User Stats from Backend:', statsResponse);
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Failed to Fetch Stats',
          text: 'Could not retrieve user stats. Please try again later.',
          confirmButtonText: 'OK',
        });
        console.error('Error fetching user stats:', err);
      },
    });
  }

  /**
   * Accepts the rewards for completing a quest and updates the user's stats and level accordingly.
   * 
   * Depending on the type of quest completed (physical, mental, or spiritual), different stats are updated.
   * If the experience points (exp) reach 100, the user levels up and their rank is updated based on the new level.
   * 
   * The updated stats and user data are sent to the server to be saved.
   * 
   * If the stats update is successful, a success message is shown. If the user levels up, an additional request is made to update the user's level and rank.
   * If any request fails, an error message is shown.
   * 
   * @returns {void}
   */
  acceptRewards(): void {
    let updatedStats: any = {};
    let updatedUser: any = {};

    switch (this.questType) {
      case 'physical':
        updatedStats = {
          exp: this.exp + 10,
          hp: Math.max(this.hp - 10, 0),
          stm: Math.max(this.stm - 10, 0),
          fatigue: Math.min(this.fatigue + 10, 100),
          str: Math.min(this.str + 5, 1000),
          vit: Math.min(this.vit + 5, 1000),
          agi: Math.min(this.agi + 5, 1000),
        };
        break;
      case 'mental':
        updatedStats = {
          exp: this.exp + 10,
          stm: Math.max(this.stm - 10, 0),
          fatigue: Math.min(this.fatigue + 10, 100),
          mp: Math.max(this.mp - 10, 0),
          int: Math.min(this.int + 5, 1000),
          per: Math.min(this.per + 5, 1000),
        };
        break;
      case 'spiritual':
        updatedStats = {
          exp: this.exp + 5,
          hp: Math.min(this.hp + 10, 100),
          mp: Math.max(this.mp - 10, 0),
          stm: Math.max(this.stm - 10, 0),
          fatigue: Math.min(this.fatigue + 10, 100),
          wis: Math.min(this.wis + 5, 100),
        };
        break;
    }

    if (updatedStats.exp >= 100) {
      updatedStats.exp = updatedStats.exp - 100;
      updatedUser.level = this.level + 1;

      if (updatedUser.level >= 1 && updatedUser.level <= 10) updatedUser.rank = 'E-Rank';
      else if (updatedUser.level >= 11 && updatedUser.level <= 20) updatedUser.rank = 'D-Rank';
      else if (updatedUser.level >= 21 && updatedUser.level <= 30) updatedUser.rank = 'C-Rank';
      else if (updatedUser.level >= 31 && updatedUser.level <= 40) updatedUser.rank = 'B-Rank';
      else if (updatedUser.level >= 41 && updatedUser.level <= 50) updatedUser.rank = 'A-Rank';
      else if (updatedUser.level >= 51 && updatedUser.level <= 60) updatedUser.rank = 'S-Rank';
    }

    this.userService.updateUserStats(this.userId, updatedStats).subscribe({
      next: () => {
        if (updatedUser.level) {
          this.userService.patchUser(this.userId, updatedUser).subscribe({
            next: () => {
              Swal.fire({
                icon: 'success',
                title: 'Rewards Applied!',
                text: 'Your stats and level have been updated successfully.',
                confirmButtonText: 'Go to Status',
              }).then(() => this.goToStatusPage());
            },
            error: () => {
              Swal.fire({
                icon: 'error',
                title: 'Failed to Update User Data',
                text: 'Level and rank updates failed. Please try again.',
                confirmButtonText: 'OK',
              });
            },
          });
        } else {
          Swal.fire({
            icon: 'success',
            title: 'Rewards Applied!',
            text: 'Your stats have been updated successfully.',
            confirmButtonText: 'Go to Status',
          }).then(() => this.goToStatusPage());
        }
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Failed to Apply Rewards',
          text: 'Could not update stats. Please try again later.',
          confirmButtonText: 'OK',
        });
      },
    });
  }

  /**
   * Declines the quest rewards and displays a warning message using SweetAlert2.
   * After the user confirms the warning, navigates to the status page.
   *
   * @remarks
   * This method uses SweetAlert2 to show a warning dialog with a custom message.
   * Once the user acknowledges the warning, the method `goToStatusPage` is called.
   *
   * @returns {void}
   */
  declineRewards(): void {
    Swal.fire({
      icon: 'warning',
      title: 'Rewards Declined',
      text: 'You have chosen to decline the rewards.',
      confirmButtonText: 'Go to Status',
    }).then(() => this.goToStatusPage());
  }

  goToStatusPage(): void {
    this.router.navigate(['/status']);
  }
}
