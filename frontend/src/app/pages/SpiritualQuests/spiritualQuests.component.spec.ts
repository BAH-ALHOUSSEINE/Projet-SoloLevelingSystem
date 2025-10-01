import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpiritualQuestsComponent } from './SpiritualQuests.component';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { CommonModule } from '@angular/common';

class MockUserService {
  getExercises = jasmine.createSpy('getExercises').and.returnValue(
    of({
      spiritual: {
        exercice: [
          { name: 'Meditation', etat: false },
          { name: 'Yoga', etat: false },
        ],
      },
    })
  );
  putExercisesspiritual = jasmine.createSpy('putExercisesspiritual').and.returnValue(of({ message: 'Success' }));
}

class MockRouter {
  navigate = jasmine.createSpy('navigate');
}

describe('SpiritualQuestsComponent', () => {
  let component: SpiritualQuestsComponent;
  let fixture: ComponentFixture<SpiritualQuestsComponent>;
  let userService: UserService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpiritualQuestsComponent, CommonModule],
      providers: [
        { provide: UserService, useClass: MockUserService },
        { provide: Router, useClass: MockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SpiritualQuestsComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService);
    router = TestBed.inject(Router);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load spiritual exercises on init', () => {
    fixture.detectChanges(); // Triggers ngOnInit

    expect(userService.getExercises).toHaveBeenCalled();
    expect(component.exercises).toEqual([
      { name: 'Meditation', etat: false },
      { name: 'Yoga', etat: false },
    ]);
  });

  it('should toggle exercise selection', () => {
    fixture.detectChanges(); // Triggers ngOnInit

    component.toggleExerciseSelection('Meditation');
    expect(component.exercises?.[0].etat).toBeTrue();

    component.toggleExerciseSelection('Yoga');
    expect(component.exercises?.[1].etat).toBeTrue();
  });

  it('should handle completing the quest successfully', () => {
    fixture.detectChanges(); // Triggers ngOnInit

    component.exercises?.forEach((exercise) => (exercise.etat = true)); // Mark all exercises as done
    component.onCompleteClick();

    expect(userService.putExercisesspiritual).toHaveBeenCalledWith([
      { name: 'Meditation', etat: true },
      { name: 'Yoga', etat: true },
    ]);
    expect(router.navigate).toHaveBeenCalledWith(['/quest-rewards', 'spiritual']);
  });

  it('should show an alert if not all exercises are completed', () => {
    spyOn(window, 'alert');
    fixture.detectChanges(); // Triggers ngOnInit

    if (component.exercises) {
      component.exercises[0].etat = true; // Mark only one exercise as done
    }
    component.onCompleteClick();

    expect(window.alert).toHaveBeenCalledWith('Veuillez effectuer toutes les tâches avant de valider le Quest.');
    expect(userService.putExercisesspiritual).not.toHaveBeenCalled();
  });
});
