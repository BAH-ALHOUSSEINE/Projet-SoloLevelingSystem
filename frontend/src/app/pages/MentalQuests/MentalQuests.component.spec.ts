import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MentalQuestsComponent } from './MentalQuests.component';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

class MockUserService {
  getExercises = jasmine.createSpy('getExercises').and.returnValue(
    of({
      mental: { exercice: [{ name: 'exercise1', etat: false }, { name: 'exercise2', etat: false }] },
    })
  );
  putExercisesmental = jasmine.createSpy('putExercisesmental').and.returnValue(of({ message: 'Success' }));
}

class MockRouter {
  navigate = jasmine.createSpy('navigate');
}

describe('MentalQuestsComponent', () => {
  let component: MentalQuestsComponent;
  let fixture: ComponentFixture<MentalQuestsComponent>;
  let userService: UserService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MentalQuestsComponent], // Standalone component must be in imports
      providers: [
        { provide: UserService, useClass: MockUserService },
        { provide: Router, useClass: MockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MentalQuestsComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService);
    router = TestBed.inject(Router);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load exercises on initialization', () => {
    spyOn(console, 'log');
    fixture.detectChanges(); // Triggers ngOnInit

    expect(userService.getExercises).toHaveBeenCalled();
    expect(component.exercises).toEqual([
      { name: 'exercise1', etat: false },
      { name: 'exercise2', etat: false },
    ]);
    expect(console.log).toHaveBeenCalledWith('Exercises:', component.exercises);
  });

  it('should toggle exercise selection', () => {
    spyOn(console, 'log');
    component.exercises = [
      { name: 'exercise1', etat: false },
      { name: 'exercise2', etat: false },
    ];

    component.toggleExerciseSelection('exercise1');

    expect(component.exercises[0].etat).toBeTrue();
    expect(console.log).toHaveBeenCalledWith(
      'Exercise exercise1 state changed to: true'
    );
  });

  it('should handle completion when all exercises are done', () => {
    spyOn(window, 'alert');
    component.exercises = [
      { name: 'exercise1', etat: true },
      { name: 'exercise2', etat: true },
    ];

    component.onCompleteClick();

    expect(component.questdone).toBeTrue();
    expect(userService.putExercisesmental).toHaveBeenCalledWith(component.exercises);
    expect(router.navigate).toHaveBeenCalledWith(['/quest-rewards', 'mental']);
  });

  it('should alert if not all exercises are done before completing', () => {
    spyOn(window, 'alert');
    component.exercises = [
      { name: 'exercise1', etat: true },
      { name: 'exercise2', etat: false },
    ];

    component.onCompleteClick();

    expect(component.questdone).toBeFalse();
    expect(window.alert).toHaveBeenCalledWith(
      'Veuillez effectuer toutes les tâches avant de valider le Quest.'
    );
    expect(userService.putExercisesmental).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should handle errors when updating exercises', () => {
    userService.putExercisesmental = jasmine
      .createSpy('putExercisesmental')
      .and.returnValue(throwError(() => new Error('Error updating exercises')));

    spyOn(console, 'error');
    component.exercises = [
      { name: 'exercise1', etat: true },
      { name: 'exercise2', etat: true },
    ];

    component.onCompleteClick();

    expect(userService.putExercisesmental).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith(
      'Error updating exercises:',
      jasmine.any(Error)
    );
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
