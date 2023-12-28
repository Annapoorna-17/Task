import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ForgetPasswordRequest } from '../exports/constants';
import { AuthenticationService } from '../api/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-forgot-password-page',
  templateUrl: './forgot-password-page.component.html',
  styleUrls: ['./forgot-password-page.component.css']
})
export class ForgotPasswordPageComponent implements OnInit {

  forgetPasswordForm!: FormGroup;

  constructor(private fb: FormBuilder, private authApi: AuthenticationService) {}

  ngOnInit() {
    // Initialization logic can be placed here if needed
    this.forgetPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit() {
    if (this.forgetPasswordForm.valid) {
      const email = this.forgetPasswordForm.value.email;

      this.authApi.forgotPassword(email).subscribe(
        response => {
          console.log('check your email for the reset Link', response);
           },
        error => {
          console.error('Forgot Password Request Failed', error);
        }
      );
    }
  }

  onReset() {
    this.forgetPasswordForm.reset();

    Object.keys(this.forgetPasswordForm.controls).forEach(key => {
      this.forgetPasswordForm.get(key)!.setErrors(null);
      this.forgetPasswordForm.get(key)!.markAsPristine();
      this.forgetPasswordForm.get(key)!.markAsUntouched();
    });
    }
}
