import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpRequest } from '@angular/common/http';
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
    return !!sessionStorage.getItem('token');
  }

  register(employee: Employee): Observable<any> {
    const formData: FormData = new FormData();
    formData.append('request', JSON.stringify(employee));
    formData.append('photo', employee.photo);
    const headers = new HttpHeaders().set('Skip-Token-Interceptor', 'true');

    // Create a new HttpRequest with HttpHeaders
    const request = new HttpRequest('POST', `${this.baseUrl}/register`, formData, {
      headers: headers,
      reportProgress: true,
      responseType: 'json'
    });

    return this.http.request(request);

  }

  

  login(credentials: any): Observable<AuthResponse> {
    return this.http.post<any>(`${this.baseUrl}/login`, credentials).pipe(
      tap((response: any) => {
        const authResponse: AuthResponse = response;
        // Store the token in session storage
        sessionStorage.setItem('token', authResponse.accessToken);
        sessionStorage.setItem('currentUser',authResponse.name);
        this.isAuthenticatedSubject.next(true);
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post(`${this.baseUrl}/logout`, {}).pipe(
      tap(() => {
        // Clear the token from session storage
        sessionStorage.removeItem('token');
        this.isAuthenticatedSubject.next(false);
      })
    );
  }

  forgotPassword(email: string): Observable<any> {

    const params = new HttpParams().set('email', email);

    // Make the HTTP POST request with the email as a parameter
    return this.http.post(`${this.baseUrl}/forgotpassword`, {}, { params });
  }

  resetPassword(resetRequest: ResetPasswordRequest): Observable<any> {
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
