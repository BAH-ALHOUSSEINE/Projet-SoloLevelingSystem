import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { HomeComponent } from './Home.component';
import { CommonModule } from '@angular/common';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    // Crée un mock pour le service Router
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [CommonModule, HomeComponent],
      providers: [{ provide: Router, useValue: routerSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to sign-in page on goToSignIn()', () => {
    component.goToSignIn();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/sign-in']);
  });

  it('should navigate to sign-up page on goToSignUp()', () => {
    component.goToSignUp();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/sign-up']);
  });
});
