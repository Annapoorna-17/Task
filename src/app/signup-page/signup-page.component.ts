import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Employee, Department } from '../../app/exports/constants';


@Component({
  selector: 'app-signup-page',
  templateUrl: './signup-page.component.html',
  styleUrls: ['./signup-page.component.css']
})
export class SignupPageComponent implements OnInit {
  
  signupForm!: FormGroup;
  departments!: Department[];   
  constructor(private fb: FormBuilder) {}
  
    ngOnInit() {
      // Initialize the form
      this.signupForm = this.fb.group({
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required],
        confirmPassword: ['', Validators.required],
        mobileNumber: ['', Validators.required],
        dateOfBirth: ['', Validators.required],
        dateOfJoining: ['', Validators.required],
        department: [null, Validators.required],
      });
  
      // Fetch departments from the backend (mocked here)
      this.departments = [
        { departmentName: 'IT' },
        { departmentName: 'HR' },
        { departmentName: 'Finance' },
      ];
    }
  
    onSubmit() {
      // Handle form submission here
      if (this.signupForm.valid) {
        const formData: Employee = this.signupForm.value;
        // Convert date format to dd-MM-yy before sending to the backend
        formData.dateOfBirth = this.formatDate(formData.dateOfBirth);
        formData.dateOfJoining = this.formatDate(formData.dateOfJoining);
  
        // TODO: Send formData to the backend
        console.log(formData);
      }
    }
  
    // private formatDate(date: Date): string {
    //   const dd = String(date.getDate()).padStart(2, '0');
    //   const mm = String(date.getMonth() + 1).padStart(2, '0');
    //   const yy = String(date.getFullYear()).slice(-2);
  
    //   return `${dd}-${mm}-${yy}`;
    // }
    private formatDate(date: Date): Date {
      const year = date.getFullYear();
      const month = date.getMonth();
      const day = date.getDate();
      
      // Create a new Date object with the same year, month, and day
      return new Date(year, month, day);
    }
    
  }
  

