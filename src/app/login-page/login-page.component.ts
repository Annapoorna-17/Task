import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from '../api/auth.service';
import { AuthRequest, AuthResponse } from '../exports/constants'; 
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthenticationService, private route:Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;

      const authRequest: AuthRequest = {
        email,
        password
      };

      this.authService.login(authRequest).subscribe(
        (response: AuthResponse) => {
          console.log('Login successful:', response);

          const accessToken = response.accessToken;
          const refreshToken = response.refreshToken;
          console.log(sessionStorage.getItem('token'));

          this.route.navigate(['/dashboard']);
        },
        (error) => {
          console.error('Login error:', error);
        }
      );
    }
  }

  onReset(){
    this.loginForm.reset();
  }
}
