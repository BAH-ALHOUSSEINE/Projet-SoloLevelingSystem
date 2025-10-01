import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserService } from './user.service';

describe('UserService', () => {
    let service: UserService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [UserService]
        });
        service = TestBed.inject(UserService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should sign up a user', () => {
        const mockData = { username: 'test', password: '123456' };
        service.signUp(mockData).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/signUp`);
        expect(req.request.method).toBe('POST');
        req.flush(mockData);
    });

    it('should sign in a user', () => {
        const mockData = { email: 'test@example.com', password: '123456' };
        service.signIn(mockData.email, mockData.password).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/signIn`);
        expect(req.request.method).toBe('POST');
        req.flush(mockData);
    });

    it('should get session for a user', () => {
        const userId = '123';
        service.getSession(userId).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/session/${userId}`);
        expect(req.request.method).toBe('GET');
        req.flush({ userId });
    });

    it('should get exercises', () => {
        service.getExercises().subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/exercises`);
        expect(req.request.method).toBe('GET');
        req.flush([]);
    });

    it('should update exercises', () => {
        const exercises = { exercise: 'test' };
        service.putExercises(exercises).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/exercises`);
        expect(req.request.method).toBe('PUT');
        req.flush(exercises);
    });

    it('should update mental exercises', () => {
        const exercises = { exercise: 'test' };
        service.putExercisesmental(exercises).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/exercisesmental`);
        expect(req.request.method).toBe('PUT');
        req.flush(exercises);
    });

    it('should update spiritual exercises', () => {
        const exercises = { exercise: 'test' };
        service.putExercisesspiritual(exercises).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/exercisesspiritual`);
        expect(req.request.method).toBe('PUT');
        req.flush(exercises);
    });

    it('should get user by id', () => {
        const userId = '123';
        service.getUserById(userId).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/users/${userId}`);
        expect(req.request.method).toBe('GET');
        req.flush({ userId });
    });

    it('should get user stats', () => {
        const userId = '123';
        service.getUserStats(userId).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/stats/${userId}`);
        expect(req.request.method).toBe('GET');
        req.flush({ userId });
    });

    it('should update user stats', () => {
        const userId = '123';
        const updatedStats = { level: 2 };
        service.updateUserStats(userId, updatedStats).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/stats/${userId}`);
        expect(req.request.method).toBe('PATCH');
        req.flush(updatedStats);
    });

    it('should patch user data', () => {
        const userId = '123';
        const updatedData = { name: 'new name' };
        service.patchUser(userId, updatedData).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/user/${userId}`);
        expect(req.request.method).toBe('PATCH');
        req.flush(updatedData);
    });

    it('should log out a user', () => {
        service.logout().subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/logout`);
        expect(req.request.method).toBe('POST');
        req.flush({});
    });

    it('should update user profile', () => {
        const userId = '123';
        const updatedProfile = { username: 'new name', race: 'human', title: 'warrior' };
        service.updateUserProfile(userId, updatedProfile).subscribe(response => {
            expect(response).toBeTruthy();
        });

        const req = httpMock.expectOne(`${service['apiUrl']}/api/user/${userId}`);
        expect(req.request.method).toBe('PATCH');
        req.flush(updatedProfile);
    });
});