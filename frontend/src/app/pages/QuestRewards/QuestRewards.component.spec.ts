import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuestRewardsComponent } from './QuestRewards.component';
import { UserService } from '../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import Swal, { SweetAlertResult } from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

class MockUserService {
  getUserStats = jasmine.createSpy('getUserStats').and.returnValue(
    of({
      hp: 50,
      mp: 50,
      stm: 50,
      fatigue: 10,
      exp: 90,
      str: 20,
      agi: 20,
      vit: 20,
      int: 20,
      per: 20,
      wis: 20,
    })
  );

  updateUserStats = jasmine.createSpy('updateUserStats').and.returnValue(of(null));
  patchUser = jasmine.createSpy('patchUser').and.returnValue(of(null));
}

class MockActivatedRoute {
  snapshot = { paramMap: { get: jasmine.createSpy('get').and.returnValue('physical') } };
}

class MockRouter {
  navigate = jasmine.createSpy('navigate');
}

describe('QuestRewardsComponent', () => {
  let component: QuestRewardsComponent;
  let fixture: ComponentFixture<QuestRewardsComponent>;
  let userService: UserService;
  let router: Router;
  let route: ActivatedRoute;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestRewardsComponent, CommonModule],
      providers: [
        { provide: UserService, useClass: MockUserService },
        { provide: ActivatedRoute, useClass: MockActivatedRoute },
        { provide: Router, useClass: MockRouter },
        { provide: PLATFORM_ID, useValue: 'browser' },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(QuestRewardsComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService);
    router = TestBed.inject(Router);
    route = TestBed.inject(ActivatedRoute);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should handle missing user ID', async () => {
    spyOn(localStorage, 'getItem').and.returnValue(null);
    const swalSpy = spyOn(Swal, 'fire').and.returnValue(
      Promise.resolve<SweetAlertResult>({
        isConfirmed: true,
        isDenied: false,
        isDismissed: false,
      })
    );

    fixture.detectChanges(); // Triggers ngOnInit
    await fixture.whenStable();

    expect(swalSpy).toHaveBeenCalledWith(
      jasmine.objectContaining({
        icon: 'error',
        title: 'User ID Missing',
        text: 'Please log in again.',
        confirmButtonText: 'Go to Sign In',
      })
    );
    expect(router.navigate).toHaveBeenCalledWith(['/sign-in']);
  });

  it('should handle user stats fetch error', async () => {
    userService.getUserStats = jasmine.createSpy('getUserStats').and.returnValue(throwError(() => new Error('Fetch Error')));
    spyOn(localStorage, 'getItem').and.returnValue('123');
    const swalSpy = spyOn(Swal, 'fire').and.returnValue(
      Promise.resolve<SweetAlertResult>({
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
      })
    );

    fixture.detectChanges(); // Triggers ngOnInit
    await fixture.whenStable();

    expect(userService.getUserStats).toHaveBeenCalledWith('123');
    expect(swalSpy).toHaveBeenCalledWith(
      jasmine.objectContaining({
        icon: 'error',
        title: 'Failed to Fetch Stats',
        text: 'Could not retrieve user stats. Please try again later.',
        confirmButtonText: 'OK',
      })
    );
  });

  it('should apply rewards and update user stats', async () => {
    spyOn(localStorage, 'getItem').and.returnValue('123');
    const swalSpy = spyOn(Swal, 'fire').and.callFake(() => {
      return Promise.resolve<SweetAlertResult>({
        isConfirmed: true,
        isDenied: false,
        isDismissed: false,
      });
    });

    // Simulate level-up scenario
    component.exp = 95; // Set exp close to 100 to trigger a level-up
    fixture.detectChanges(); // Triggers ngOnInit
    component.acceptRewards();
    await fixture.whenStable();

    expect(userService.updateUserStats).toHaveBeenCalled();
    expect(swalSpy).toHaveBeenCalledWith(
      jasmine.objectContaining({
        icon: 'success',
        title: 'Rewards Applied!',
        text: 'Your stats and level have been updated successfully.',
        confirmButtonText: 'Go to Status',
      })
    );
    expect(router.navigate).toHaveBeenCalledWith(['/status']);
  });

  
  it('should decline rewards and navigate to status', async () => {
    const swalSpy = spyOn(Swal, 'fire').and.returnValue(
      Promise.resolve<SweetAlertResult>({
        isConfirmed: true,
        isDenied: false,
        isDismissed: false,
      })
    );

    component.declineRewards();
    await fixture.whenStable();

    expect(swalSpy).toHaveBeenCalledWith(
      jasmine.objectContaining({
        icon: 'warning',
        title: 'Rewards Declined',
        text: 'You have chosen to decline the rewards.',
        confirmButtonText: 'Go to Status',
      })
    );
    expect(router.navigate).toHaveBeenCalledWith(['/status']);
  });
});
