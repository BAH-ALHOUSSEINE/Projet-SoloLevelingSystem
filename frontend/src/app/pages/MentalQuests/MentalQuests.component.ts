import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { exerciceModel } from '../../model/exerciceModel';
import { UserService } from '../../services/user.service'
@Component({
  standalone: true,
  selector: 'mental-quests',
  imports: [CommonModule],
  templateUrl: './MentalQuests.component.html',
  styleUrls: ['./MentalQuests.component.css']
})

/**
 * Component responsible for handling mental quests and exercises.
 * 
 * @class MentalQuestsComponent
 * @implements OnInit
 * 
 * @property {exerciceModel[]} [exercises] - List of mental exercises.
 * @property {{ [key: string]: boolean }} selectedExercises - Object to track selected exercises.
 * @property {boolean} questdone - Flag indicating if all exercises are completed.
 * 
 * @constructor
 * @param {UserService} userService - Service to handle user-related operations.
 * @param {Router} router - Router service for navigation.
 * 
 * @method ngOnInit - Lifecycle hook that is called after data-bound properties are initialized.
 * @method loadExercises - Loads the exercises from the user service.
 * @method toggleExerciseSelection - Toggles the selection state of a given exercise.
 * @param {string | undefined} exerciseName - The name of the exercise to toggle.
 * @method onCompleteClick - Handles the completion of the quest, checks if all exercises are done and updates the state.
 */
export class MentalQuestsComponent {
  exercises?: exerciceModel[]
    selectedExercises: { [key: string]: boolean } = {}
    questdone: boolean = true
  
    constructor(private userService: UserService, private router: Router) {}
  
    ngOnInit(): void {
      this.loadExercises()
    }
  
    loadExercises(): void {
      this.userService.getExercises().subscribe({
        next: (data) => {
          this.exercises = data.mental?.exercice
          console.log('Exercises:', this.exercises)
  
          // Example call to toggle an exercise's selection:
          this.toggleExerciseSelection('efrfg')
        },
        error: (err) => console.error('Error fetching exercises:', err),
      })
    }
  
    toggleExerciseSelection(exerciseName: string | undefined): void {
      if (!exerciseName || !this.exercises) return
      const index = this.exercises.findIndex(ex => ex.name === exerciseName)
      if (index !== -1) {
        this.exercises[index].etat = true
        console.log(`Exercise ${this.exercises[index].name} state changed to: ${this.exercises[index].etat}`)
      } else {
        console.log('Exercise not found.')
      }
      console.log(this.exercises)
    }
  
    onCompleteClick(): void {
      if (!this.exercises) return
      this.questdone = this.exercises.every(ex => ex.etat)
      if (!this.questdone) {
        alert('Veuillez effectuer toutes les tâches avant de valider le Quest.')
        return
      }
      this.userService.putExercisesmental(this.exercises).subscribe({
        next: (reponse) => {
          this.router.navigate(['/quest-rewards','mental'])
          console.log('Response:', reponse)
        },
        error: (err) => console.error('Error updating exercises:', err)
      })
    }
 
}
