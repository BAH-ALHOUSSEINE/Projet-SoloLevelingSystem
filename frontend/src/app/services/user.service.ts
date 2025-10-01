import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'

/**
 * @description Service for handling user-related operations.
 */
@Injectable({ providedIn: 'root' })
export class UserService {
  /**
   * @description Base URL for the API.
   */
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  /**
   * @description Sign up a new user.
   * @param data - The user data for sign up.
   * @returns An Observable of the HTTP response.
   */
  signUp(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/signUp`, data, { withCredentials: true });
  }

  /**
   * @description Sign in an existing user.
   * @param email - The user's email.
   * @param password - The user's password.
   * @returns An Observable of the HTTP response.
   */
  signIn(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/signIn`, { email, password }, { withCredentials: true });
  }

  /**
   * @description Get the session information for a user.
   * @param userId - The ID of the user.
   * @returns An Observable of the HTTP response.
   */
  getSession(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/session/${userId}`, { withCredentials: true });
  }

  /**
   * @description Get the list of exercises.
   * @returns An Observable of the HTTP response.
   */
  getExercises(): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/exercises`, { withCredentials: true });
  }

  /**
   * @description Update the list of exercises.
   * @param exercises - The updated exercises data.
   * @returns An Observable of the HTTP response.
   */
  putExercises(exercises: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/api/exercises`, { exercises }, { withCredentials: true });
  }

  /**
   * @description Update the list of mental exercises.
   * @param exercises - The updated mental exercises data.
   * @returns An Observable of the HTTP response.
   */
  putExercisesmental(exercises: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/api/exercisesmental`, { exercises }, { withCredentials: true });
  }

  /**
   * @description Update the list of spiritual exercises.
   * @param exercises - The updated spiritual exercises data.
   * @returns An Observable of the HTTP response.
   */
  putExercisesspiritual(exercises: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/api/exercisesspiritual`, { exercises }, { withCredentials: true });
  }

  /**
   * @description Get user information by user ID.
   * @param userId - The ID of the user.
   * @returns An Observable of the HTTP response.
   */
  getUserById(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/users/${userId}`, { withCredentials: true });
  }

  /**
   * @description Get user statistics by user ID.
   * @param userId - The ID of the user.
   * @returns An Observable of the HTTP response.
   */
  getUserStats(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/stats/${userId}`, { withCredentials: true });
  }

  /**
   * @description Update user statistics by user ID.
   * @param userId - The ID of the user.
   * @param updatedStats - The updated statistics data.
   * @returns An Observable of the HTTP response.
   */
  updateUserStats(userId: string, updatedStats: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/api/stats/${userId}`, updatedStats, { withCredentials: true });
  }

  /**
   * @description Update user information by user ID.
   * @param userId - The ID of the user.
   * @param updatedData - The updated user data.
   * @returns An Observable of the HTTP response.
   */
  patchUser(userId: string, updatedData: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/api/user/${userId}`, updatedData, { withCredentials: true });
  }

  /**
   * @description Log out the current user.
   * @returns An Observable of the HTTP response.
   */
  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/api/logout`, {}, { withCredentials: true });
  }

  /**
   * @description Update user profile information by user ID.
   * @param userId - The ID of the user.
   * @param updatedProfile - The updated profile data.
   * @returns An Observable of the HTTP response.
   */
  updateUserProfile(userId: string, updatedProfile: { username: string; race: string; title: string }): Observable<any> {
    return this.http.patch(`${this.apiUrl}/api/user/${userId}`, updatedProfile, { withCredentials: true });
  }
}
