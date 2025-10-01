import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DailyQuestsComponent } from './DailyQuests.component';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

class MockUserService {
  getExercises = jasmine.createSpy('getExercises').and.returnValue(
    of({
      physique: { etat: false },
      mental: { etat: true },
      spiritual: { etat: false },
    })
  );
}

class MockRouter {
  navigate = jasmine.createSpy('navigate');
}

describe('DailyQuestsComponent', () => {
  let component: DailyQuestsComponent;
  let fixture: ComponentFixture<DailyQuestsComponent>;
  let userService: UserService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyQuestsComponent],
      providers: [
        { provide: UserService, useClass: MockUserService },
        { provide: Router, useClass: MockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DailyQuestsComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService);
    router = TestBed.inject(Router);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load exercises and update quest progress on initialization', () => {
    spyOn(component, 'updateQuestProgress').and.callThrough();
    fixture.detectChanges();

    expect(userService.getExercises).toHaveBeenCalled();
    expect(component.questphysique).toBeFalse();
    expect(component.questmental).toBeTrue();
    expect(component.questspiritual).toBeFalse();
    expect(component.updateQuestProgress).toHaveBeenCalled();
    expect(component.physicalProgress).toBe('[0/4]');
    expect(component.mentalProgress).toBe('[4/4]');
    expect(component.spiritualProgress).toBe('[0/4]');
  });

  it('should handle errors when loading exercises', () => {
    userService.getExercises = jasmine
      .createSpy('getExercises')
      .and.returnValue(throwError(() => new Error('Error fetching exercises')));

    spyOn(console, 'error');
    fixture.detectChanges();

    expect(userService.getExercises).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith(
      'Error fetching exercises:',
      jasmine.any(Error)
    );
  });

  it('should navigate to physical quests if not completed', () => {
    component.questphysique = false;
    component.goToPhysicalQuests();

    expect(router.navigate).toHaveBeenCalledWith(['/physical-quests']);
  });

  it('should alert when physical quests are already completed', () => {
    spyOn(window, 'alert');
    component.questphysique = true;
    component.goToPhysicalQuests();

    expect(router.navigate).not.toHaveBeenCalled();
    expect(window.alert).toHaveBeenCalledWith(
      'Cette partie est déjà finie, veuillez choisir un autre Quest.'
    );
  });

  it('should navigate to mental quests if not completed', () => {
    component.questmental = false;
    component.goToMentalQuests();

    expect(router.navigate).toHaveBeenCalledWith(['/mental-quests']);
  });

  it('should alert when mental quests are already completed', () => {
    spyOn(window, 'alert');
    component.questmental = true;
    component.goToMentalQuests();

    expect(router.navigate).not.toHaveBeenCalled();
    expect(window.alert).toHaveBeenCalledWith(
      'Cette partie est déjà finie, veuillez choisir un autre Quest.'
    );
  });

  it('should navigate to spiritual quests if not completed', () => {
    component.questspiritual = false;
    component.goToSpiritualQuests();

    expect(router.navigate).toHaveBeenCalledWith(['/spiritual-quests']);
  });

  it('should alert when spiritual quests are already completed', () => {
    spyOn(window, 'alert');
    component.questspiritual = true;
    component.goToSpiritualQuests();

    expect(router.navigate).not.toHaveBeenCalled();
    expect(window.alert).toHaveBeenCalledWith(
      'Cette partie est déjà finie, veuillez choisir un autre Quest.'
    );
  });
});
