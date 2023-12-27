import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Employee, Department } from '../exports/constants';
import { EmployeeService } from '../api/api.service';
import { AuthenticationService } from '../api/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup-page',
  templateUrl: './signup-page.component.html',
  styleUrls: ['./signup-page.component.css'],
})
export class SignupPageComponent implements OnInit {
  signupForm!: FormGroup;
  departments!: Department[];

  constructor(private fb: FormBuilder, private employeeService: EmployeeService,private authService:AuthenticationService,private router: Router ) {}

  ngOnInit() {
    this.signupForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      mobileNumber: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      dateOfJoining: ['', Validators.required],
      photo:['', Validators.required],
      department: [null, Validators.required],
    });

    this.employeeService.getDepartments().subscribe((departments) => {
      this.departments = departments;
    });
  }
  photo!: File;
  onSubmit() {
    if (this.signupForm.valid) {
      const formData: Employee = this.signupForm.value;
      formData.dateOfBirth = this.formatDate(formData.dateOfBirth);
      formData.dateOfJoining = this.formatDate(formData.dateOfJoining);

      this.authService.register(formData).subscribe(
        (response) => {
          console.log('Registration successful:', response);
          this.router.navigate(['/login']);
        },
        (error) => {
          console.error('Registration error:', error);
          // Handle error (show error message, etc.)
        }
      );
    }
  }

  private formatDate(date: Date): Date {
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();

    return new Date(year, month, day);
  }
}
