// new-password-page.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from '../api/auth.service';
import { ResetPasswordRequest } from '../exports/constants';

@Component({
  selector: 'app-new-password',
  templateUrl: './new-password-page.component.html',
  styleUrls: ['./new-password-page.component.css']
})
export class NewPasswordComponent implements OnInit {
  resetPasswordForm!: FormGroup;
  token: String=''; 

  constructor(
    private route: ActivatedRoute,
    private redirect:Router,
    private fb: FormBuilder,
    private authService: AuthenticationService
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      console.log(params['token']);
      this.token = params['token'];
      console.log(this.token);
      this.initForm();
    });
  }

  private initForm() {
    this.resetPasswordForm = this.fb.group(
      {
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      },
      { validator: this.passwordMatchValidator('password', 'confirmPassword') }
    );
  }

  onSubmit() {
    if (this.resetPasswordForm.valid) {
      const resetRequest: ResetPasswordRequest = {
        token: this.token, 
        password: this.resetPasswordForm.value.password,
        confirmPassword: this.resetPasswordForm.value.confirmPassword,
      };
      console.log(resetRequest);

      this.authService.resetPassword(resetRequest).subscribe(
        (response) => {
          alert("password reset successfull, kindly login!!");
          this.redirect.navigate(['/login']);
        },
        (error) => {
          alert("link expired, regenerate again!!");
          this.redirect.navigate(['/forgot-password']);
        }
      );
    }
  }

  onReset() {
    this.resetPasswordForm.reset();
  }

  // Custom validator for password match
  passwordMatchValidator(controlName: string, matchingControlName: string) {
    return (formGroup: FormGroup) => {
      const control = formGroup.controls[controlName];
      const matchingControl = formGroup.controls[matchingControlName];

      if (control.value !== matchingControl.value) {
        matchingControl.setErrors({ mismatch: true });
      } else {
        matchingControl.setErrors(null);
      }
    };
  }
}
