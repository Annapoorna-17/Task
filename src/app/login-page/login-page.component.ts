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

      // Create an AuthRequest object
      const authRequest: AuthRequest = {
        email,
        password
      };

      // Call the login API
      this.authService.login(authRequest).subscribe(
        (response: AuthResponse) => {
          // Handle the successful login response
          console.log('Login successful:', response);

          // Access the values from the AuthResponse
          const accessToken = response.accessToken;
          const refreshToken = response.refreshToken;
          console.log(sessionStorage.getItem('token'));

          this.route.navigate(['/dashboard']);
        },
        (error) => {
          // Handle the login error
          console.error('Login error:', error);
          // You can show an error message or perform other error handling
        }
      );
    }
  }

  onReset(){
    this.loginForm.reset();
  }
}
