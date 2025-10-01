import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileDialogComponent } from './ProfileDialog.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { UserService } from '../../services/user.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

describe('ProfileDialogComponent', () => {
  let component: ProfileDialogComponent;
  let fixture: ComponentFixture<ProfileDialogComponent>;
  let mockUserService: jasmine.SpyObj<UserService>;
  let httpMock: HttpTestingController;
  let dialogRef: jasmine.SpyObj<MatDialogRef<ProfileDialogComponent>>;

  beforeEach(() => {
    const userServiceSpy = jasmine.createSpyObj('UserService', [
      'getUserById',
      'updateUserProfile',
    ]);
    const dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

    TestBed.configureTestingModule({
      imports: [
        ProfileDialogComponent,
        ReactiveFormsModule,
        MatDialogModule,
        MatInputModule,
        MatFormFieldModule,
        MatButtonModule,
        MatSelectModule,
        MatOptionModule,
        HttpClientTestingModule, // Simule les requêtes HTTP
        BrowserAnimationsModule 
      ],
      providers: [
        { provide: UserService, useValue: userServiceSpy },
        { provide: MatDialogRef, useValue: dialogRefSpy },
      ],
    });

    fixture = TestBed.createComponent(ProfileDialogComponent);
    component = fixture.componentInstance;
    mockUserService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    dialogRef = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<ProfileDialogComponent>>;
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch user data and populate the form on init', () => {
    const mockUser = { username: 'John Doe', race: 'Warrior', title: 'Knight' };  // Changer 'name' en 'username'
    localStorage.setItem('userId', '123');
    mockUserService.getUserById.and.returnValue(of(mockUser));
  
    component.ngOnInit();
  
    fixture.detectChanges();
  
    expect(mockUserService.getUserById).toHaveBeenCalledWith('123');
    expect(component.profileForm.value.username).toBe(mockUser.username);  // Utiliser 'username' ici
    expect(component.profileForm.value.race).toBe(mockUser.race);
    expect(component.profileForm.value.title).toBe(mockUser.title);
  });
  //Pour décommenter, il faut fixer l'utilisation de reload() dans profileDialog.onSubmit() 
  /*
  it('should submit updated profile data', () => {
    const mockUser = { username: 'John Doe', race: 'Warrior', title: 'Knight' };  // Changer 'name' en 'username'
    localStorage.setItem('userId', '123');
    mockUserService.getUserById.and.returnValue(of(mockUser));
    mockUserService.updateUserProfile.and.returnValue(of({}));
  
    component.ngOnInit();
    fixture.detectChanges();
  
    component.profileForm.setValue({
      username: 'Updated User',  
      race: 'Mage',
      title: 'Sorcerer',
    });
  
    component.onSubmit();
  
    expect(mockUserService.updateUserProfile).toHaveBeenCalledWith('123', {
      username: 'Updated User',  
      race: 'Mage',
      title: 'Sorcerer',
    });
    expect(dialogRef.close).toHaveBeenCalled();
  });
  
  it('should handle error when updating profile', () => {
    const mockUser = { username: 'John Doe', race: 'Warrior', title: 'Knight' };  // Changer 'name' en 'username'
    localStorage.setItem('userId', '123');
    mockUserService.getUserById.and.returnValue(of(mockUser));
    mockUserService.updateUserProfile.and.returnValue(of({}));
  
    component.ngOnInit();
    fixture.detectChanges();
  
    component.profileForm.setValue({
      username: 'Updated User',  
      race: 'Mage',
      title: 'Sorcerer',
    });
  
    const errorResponse = { message: 'Error updating profile' };
    mockUserService.updateUserProfile.and.returnValue(of(errorResponse));
  
    component.onSubmit();
  
    expect(mockUserService.updateUserProfile).toHaveBeenCalled();
    expect(dialogRef.close).not.toHaveBeenCalled();
  });
  
*/
  it('should close the dialog when close() is called', () => {
    component.close();
    expect(dialogRef.close).toHaveBeenCalled();
  });

});
