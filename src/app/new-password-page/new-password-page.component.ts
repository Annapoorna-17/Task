// forgot-password.component.ts

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthenticationService } from '../api/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ResetPasswordRequest } from '../exports/constants';

@Component({
  selector: 'app-new-password',
  templateUrl: './new-password-page.component.html',
  styleUrls: ['./new-password-page.component.css']
})
export class NewPasswordComponent implements OnInit {
  resetForm!: FormGroup;

  constructor(private route: ActivatedRoute, private fb: FormBuilder, private authService: AuthenticationService) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const token = params['token'];
      this.initForm(token);
    });
  }

  private initForm(token: string) {
    this.resetForm = this.fb.group({
      token: [token, Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.resetForm.valid) {
      const resetRequest: ResetPasswordRequest = this.resetForm.value;
      this.authService.resetPassword(resetRequest).subscribe(
        response => {
          // Handle success
        },
        error => {
          // Handle error
        }
      );
    }
  }
}
