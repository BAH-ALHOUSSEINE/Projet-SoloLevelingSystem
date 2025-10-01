import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { exerciceModel } from '../../model/exerciceModel';
import { UserService } from '../../services/user.service';

/**
 * Component representing the Spiritual Quests page.
 * This component is responsible for displaying and managing spiritual exercises.
 */
@Component({
  standalone: true,
  selector: 'spiritual-quests', 
  imports: [CommonModule],
  templateUrl: './SpiritualQuests.component.html',
  styleUrls: ['./SpiritualQuests.component.css']
})
export class SpiritualQuestsComponent {

    /**
     * List of spiritual exercises.
     */
    exercises?: exerciceModel[];

    /**
     * Object to track the selection state of exercises.
     */
    selectedExercises: { [key: string]: boolean } = {};

    /**
     * Flag indicating whether the quest is completed.
     */
    questdone: boolean = true;

    /**
     * Constructor to inject necessary services.
     * @param userService - Service to handle user-related operations.
     * @param router - Router service for navigation.
     */
    constructor(private userService: UserService, private router: Router) {}

    /**
     * Lifecycle hook that is called after data-bound properties are initialized.
     * Loads the exercises when the component is initialized.
     */
    ngOnInit(): void {
        this.loadExercises();
    }

    /**
     * Loads the spiritual exercises from the user service.
     * Subscribes to the service to fetch exercises and logs them.
     */
    loadExercises(): void {
        this.userService.getExercises().subscribe({
            next: (data) => {
                this.exercises = data.spiritual?.exercice;
                console.log('Exercises:', this.exercises);

                // Example call to toggle an exercise's selection:
                this.toggleExerciseSelection('efrfg');
            },
            error: (err) => console.error('Error fetching exercises:', err),
        });
    }

    /**
     * Toggles the selection state of a given exercise.
     * @param exerciseName - The name of the exercise to toggle.
     */
    toggleExerciseSelection(exerciseName: string | undefined): void {
        if (!exerciseName || !this.exercises) return;
        const index = this.exercises.findIndex(ex => ex.name === exerciseName);
        if (index !== -1) {
            this.exercises[index].etat = true;
            console.log(`Exercise ${this.exercises[index].name} state changed to: ${this.exercises[index].etat}`);
        } else {
            console.log('Exercise not found.');
        }
        console.log(this.exercises);
    }

    /**
     * Handles the completion of the quest.
     * Checks if all exercises are completed and updates them via the user service.
     * Navigates to the quest rewards page if successful.
     */
    onCompleteClick(): void {
        if (!this.exercises) return;
        this.questdone = this.exercises.every(ex => ex.etat);
        if (!this.questdone) {
            alert('Veuillez effectuer toutes les tâches avant de valider le Quest.');
            return;
        }
        this.userService.putExercisesspiritual(this.exercises).subscribe({
            next: (reponse) => {
                this.router.navigate(['/quest-rewards','spiritual']);
                console.log('Response:', reponse);
            },
            error: (err) => console.error('Error updating exercises:', err)
        });
    }
}

