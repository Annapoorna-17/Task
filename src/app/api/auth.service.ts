import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthResponse, ResetPasswordRequest } from '../exports/constants';



@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private baseUrl = 'http://localhost:3050/api/auth';
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());

  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient) {}

  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  login(credentials: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, credentials).pipe(
      tap((response : AuthResponse) => {
        // Store the token securely (e.g., in local storage)
        localStorage.setItem('token', response.accessToken);
        this.isAuthenticatedSubject.next(true);
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.baseUrl}/logout`, {}).pipe(
      tap(() => {
        // Clear the token
        localStorage.removeItem('token');
        this.isAuthenticatedSubject.next(false);
      })
    );
  }

  resetPassword(resetRequest: ResetPasswordRequest): Observable<any> {
    // Include the token in the URL
    const url = `${this.baseUrl}/resetPassword?token=${resetRequest.token}`;
    return this.http.put(url, { password: resetRequest.password, confirmPassword: resetRequest.confirmPassword });
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }
}
