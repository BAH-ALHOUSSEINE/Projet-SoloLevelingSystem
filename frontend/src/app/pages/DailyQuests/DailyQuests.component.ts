import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { exerciceModel } from '../../model/exerciceModel';

/**
 * Component representing the daily quests page.
 */
@Component({
  standalone: true,
  selector: 'daily-quests',
  imports: [CommonModule],
  templateUrl: './DailyQuests.component.html',
  styleUrls: ['./DailyQuests.component.css'],
})
export class DailyQuestsComponent {
  /**
   * List of exercises.
   */
  exercises?: exerciceModel[];

  /**
   * Indicates if the physical quest is completed.
   */
  questphysique?: boolean;

  /**
   * Indicates if the mental quest is completed.
   */
  questmental?: boolean;

  /**
   * Indicates if the spiritual quest is completed.
   */
  questspiritual?: boolean;

  /**
   * Progress of the physical quest.
   */
  physicalProgress: string = '[0/4]';

  /**
   * Progress of the mental quest.
   */
  mentalProgress: string = '[0/4]';

  /**
   * Progress of the spiritual quest.
   */
  spiritualProgress: string = '[0/4]';

  /**
   * Constructor for DailyQuestsComponent.
   * @param userService - Service to fetch user data.
   * @param router - Router for navigation.
   */
  constructor(private userService: UserService, private router: Router) {}

  /**
   * Lifecycle hook that is called after data-bound properties of a directive are initialized.
   */
  ngOnInit() {
    this.loadExercises();
  }

  /**
   * Loads the exercises from the user service.
   */
  loadExercises(): void {
    this.userService.getExercises().subscribe({
      next: (data) => {
        this.questphysique = data.physique?.etat || false;
        this.questmental = data.mental?.etat || false;
        this.questspiritual = data.spiritual?.etat || false;

        this.updateQuestProgress(); // Update all progress dynamically
      },
      error: (err) => console.error('Error fetching exercises:', err),
    });
  }
  goToStatus(): void{ 
    this.router.navigate(['/status']);
  }
  updateQuestProgress(): void {
    // Update physical progress
    this.physicalProgress = this.questphysique ? '[4/4]' : '[0/4]';

    // Update mental progress
    this.mentalProgress = this.questmental ? '[4/4]' : '[0/4]';

    // Update spiritual progress
    this.spiritualProgress = this.questspiritual ? '[4/4]' : '[0/4]';
  }

  /**
   * Checks if all quests are completed.
   * @returns True if all quests are completed, otherwise false.
   */
  isAllQuestsCompleted(): boolean {
    return !!this.questphysique && !!this.questmental && !!this.questspiritual;
  }
  
  /**
   * Navigates to the physical quests page if the physical quest is not completed.
   * Otherwise, shows an alert.
   */
  goToPhysicalQuests() {
    if (!this.questphysique) {
      this.router.navigate(['/physical-quests']);
    } else {
      alert('Cette partie est déjà finie, veuillez choisir un autre Quest.');
    }
  }

  /**
   * Navigates to the mental quests page if the mental quest is not completed.
   * Otherwise, shows an alert.
   */
  goToMentalQuests() {
    if (!this.questmental) {
      this.router.navigate(['/mental-quests']);
    } else {
      alert('Cette partie est déjà finie, veuillez choisir un autre Quest.');
    }
  }

  /**
   * Navigates to the spiritual quests page if the spiritual quest is not completed.
   * Otherwise, shows an alert.
   */
  goToSpiritualQuests() {
    if (!this.questspiritual) {
      this.router.navigate(['/spiritual-quests']);
    } else {
      alert('Cette partie est déjà finie, veuillez choisir un autre Quest.');
    }
  }
}
