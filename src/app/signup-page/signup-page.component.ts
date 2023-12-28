import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Employee, Department } from '../exports/constants';
import { EmployeeService } from '../api/api.service';
import { AuthenticationService } from '../api/auth.service';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-signup-page',
  templateUrl: './signup-page.component.html',
  styleUrls: ['./signup-page.component.css'],
})
export class SignupPageComponent implements OnInit {
  signupForm!: FormGroup;
  departments!: Department[];
  photo!: String;
  selectedDepartment: Department | null = null;


  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private authService: AuthenticationService,
    private router: Router,
    private datePipe: DatePipe
  ) {}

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
      photo: ['', Validators.required],
      department: [null, Validators.required],
    });

    this.employeeService.getDepartments().subscribe((departments) => {
      this.departments = departments;
    });
  }
  onDepartmentSelected() {
    // This method is called when the department is selected in the form
    this.selectedDepartment = this.signupForm.get('department')?.value as Department;
    console.log('Selected Department ID:', this.selectedDepartment?.departmentId);
    console.log('Selected Department Object:', this.selectedDepartment);
  }
  onFileSelected(event: any) {
    const fileInput = event.target;

    if (fileInput.files && fileInput.files.length > 0) {
      const file = fileInput.files[0];
      this.getBase64(file).then(
        (base64String) => {
          // Ensure that base64String is a string before using replace
          if (typeof base64String === 'string') {
            this.photo = base64String.replace(/^data:image\/[a-z]+;base64,/, '');
          } else {
            console.error('Invalid base64 string');
            alert('Error converting photo to base64');
            // Handle error (show error message, etc.)
          }
        },
        (error) => {
          console.error('Error converting photo to base64:', error);
          alert('Error converting photo to base64');
          // Handle error (show error message, etc.)
        }
      );
    }
  }

 onSubmit() {
  if (this.signupForm.valid) {
    const formData: Employee = { ...this.signupForm.value };

    // Format dateOfBirth and dateOfJoining without timestamp
    formData.dateOfBirth = this.datePipe.transform(formData!.dateOfBirth, 'dd/MM/yyyy');
    formData.dateOfJoining = this.datePipe.transform(formData.dateOfJoining, 'dd/MM/yyyy');

    // Check if the photo is not empty
    if (this.photo) {
      formData.photo = this.photo as string; // Assign the base64 string without the header
    } else {
      alert('Please select a valid image file');
      return; // Exit the method if photo is not provided
    }

    // Extract the entire department object from the selected department
    formData.department = this.selectedDepartment;
    console.log(formData)
    // Now you have the complete formData object, including the department property
    // this.authService.register(formData).subscribe(
    //   (response) => {
    //     console.log('Registration successful:', response);
    //     this.router.navigate(['/login']);
    //   },
    //   (error) => {
    //     console.error('Registration error:', error);
    //     alert('Registration Error');
    //     // Handle error (show error message, etc.)
    //   }
    // );
  }
}

  private getBase64(file: File): Promise<string | ArrayBuffer | null> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  onReset() {
    this.signupForm.reset();
  }
}
