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

  register(employee:Employee): Observable<any> {
   
    // const formData: FormData = new FormData();
    // formData.append('file', employee.photo);
    // formData.append('request', JSON.stringify(employee));

    // console.log(formData);

    return this.http.post<any>(`${this.baseUrl}/register`, employee);
  }

  

  login(credentials: any): Observable<AuthResponse> {
    return this.http.post<any>(`${this.baseUrl}/login`, credentials).pipe(
      tap((response: any) => {
        const authResponse: AuthResponse = response;
        // Store the token in session storage
        sessionStorage.setItem('token', authResponse.accessToken);
        sessionStorage.setItem('currentUser',authResponse.name);
        sessionStorage.setItem('refreshToken',authResponse.refreshToken);
        this.isAuthenticatedSubject.next(true);
      })
    );
  }

  refreshToken():Observable<AuthResponse>{
    const headers: any = {
      headers: {
        'skipTokenInterceptor': 'true',
        'Authorization': `Bearer ${sessionStorage.getItem('refreshToken')}`
      }
    };
    return this.http.post<any>(`${this.baseUrl}/refreshToken`,{},headers).pipe(
      tap((response: any) => {
        const authResponse: AuthResponse = response;
        // Store the token in session storage
        sessionStorage.setItem('token', authResponse.accessToken);
        sessionStorage.setItem('currentUser',authResponse.name);
        sessionStorage.setItem('refreshToken',authResponse.refreshToken);
        this.isAuthenticatedSubject.next(true);
      })
    );

  }

  logout(): Observable<any> {
    return this.http.post(`${this.baseUrl}/logout`, {}).pipe(
      tap(() => {
        // Clear the token from session storage
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('refreshToken')
        this.isAuthenticatedSubject.next(false);
      })
    );
  }

  forgotPassword(email: string): Observable<any> {

    const params = new HttpParams().set('email', email);
    return this.http.post(`${this.baseUrl}/forgotpassword`, {}, { params });
  }

  resetPassword(resetRequest: ResetPasswordRequest): Observable<any> {
    const url = `${this.baseUrl}/resetPassword`;
    return this.http.put(url, resetRequest);
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  getIsAuthenticatedSubject(): BehaviorSubject<boolean> {
    return this.isAuthenticatedSubject;
  }
}
