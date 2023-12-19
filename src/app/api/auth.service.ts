import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthResponse, Employee, ForgetPasswordRequest, ResetPasswordRequest } from '../exports/constants';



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

  register(employee: Employee): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/register`, employee);
  }

  login(credentials: any): Observable<AuthResponse> {
    return this.http.post<any>(`${this.baseUrl}/login`, credentials).pipe(
      tap((response: any) => {
        const authResponse: AuthResponse = response; // Extract AuthResponse from the HTTP response
        // Store the token securely (e.g., in local storage)
        localStorage.setItem('token', authResponse.accessToken);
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
  forgotPassword(email: string): Observable<any> {
    const params = { email };
    return this.http.post(`${this.baseUrl}/forgotPassword`, params);
  }

  resetPassword(resetRequest: ResetPasswordRequest): Observable<any> {
    // Include the token in the URL
    const url = `${this.baseUrl}/resetPassword?token=${resetRequest.token}`;
    return this.http.put(url, { password: resetRequest.password, confirmPassword: resetRequest.confirmPassword });
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }
  getIsAuthenticatedSubject(): BehaviorSubject<boolean> {
    return this.isAuthenticatedSubject;
}
}
