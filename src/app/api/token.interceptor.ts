import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse 
} from '@angular/common/http';
import { Observable,throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthenticationService } from './auth.service';


@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(private authService: AuthenticationService) { }
  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const token = sessionStorage.getItem('token');
    if (request.headers.get('skipTokenInterceptor') === 'true') {
      return next.handle(request); // Skip the interceptor for this request
    }
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 403) {
          // Token forbidden, attempt to refresh token
          return this.authService.refreshToken().pipe(
            switchMap(() => {
              // Retry the original request with the new token
              const newToken = sessionStorage.getItem('token');
              request = request.clone({
                setHeaders: {
                  Authorization: `Bearer ${newToken}`
                }
              });
              return next.handle(request);
            }),
            catchError((refreshError) => {
              // Handle refresh token error
              this.authService.logout(); // Log out the user or perform other actions
              return throwError(refreshError);
            })
          );
        } else {
          return throwError(error);
        }
      })
    );
  };
  }

