import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Department, Employee } from '../exports/constants';
import { EmployeeService } from '../api/api.service';

@Component({
  selector: 'app-employee-edit',
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.css'],
})
export class EditEmployeeComponent implements OnInit {
  editForm!: FormGroup;
  departments: Department[] = []; // Assuming you have a list of departments
  oe:any=null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
    
  ) {}

  ngOnInit() {
    // Initialize the form
    this.editForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: [{ value: '', disabled: true }, [Validators.required, Validators.email]],
      mobileNumber: ['', Validators.required],
      dateOfBirth: [{ value: '', disabled: true }, Validators.required],
      dateOfJoining: [{ value: '', disabled: true }, Validators.required],
      department: [{ value: null, disabled: true }, Validators.required],
      password: [{ value: '', disabled: true }, Validators.required],
  
    });
    this.editForm.addControl('photo', this.fb.control(null, Validators.required));

    this.employeeService.getDepartments().subscribe((departments) => {
      this.departments = departments;
    });
    // Load employee data for editing
    this.route.params.subscribe((params) => {
      const employeeId = +params['id']; // Assuming the route parameter is 'id'
      this.loadEmployeeData(employeeId);
    });

    // Load departments for dropdown
    this.employeeService.getDepartments().subscribe(
      (departments) => {
        this.departments = departments;
      },
      (error) => {
        console.error('Error loading departments:', error);
      }
    );
  }


  loadEmployeeData(employeeId: number) {
    // Use your EmployeeService to get employee data by ID
    console.log(employeeId)
    this.employeeService.getEmployeeById(employeeId).subscribe(
      (employee: Employee) => {
       this.oe=employee;
        console.log(employee);
        this.editForm.patchValue(employee);
        
      },
      (error) => {
        console.error('Error loading employee data:', error);
        // Handle error (show error message, etc.)
      }
    );
  }
  onFileChange(event: any) {
    const file = (event.target as HTMLInputElement).files?.[0];
    this.editForm.patchValue({ file });
  }

  onSubmit() {
    if (this.editForm.valid) {
      const editedEmployeeData: Employee = this.editForm.value;
     
    editedEmployeeData.employeeId=this.oe.employeeId;
    editedEmployeeData.email=this.oe.email;
    editedEmployeeData.department=this.oe.department;
    editedEmployeeData.role=this.oe.role;
    editedEmployeeData.dateOfBirth=this.oe.dateOfBirth;
    editedEmployeeData.dateOfJoining=this.oe.dateOfJoining;
    editedEmployeeData.password=this.oe.password;

    console.log(editedEmployeeData)
      this.employeeService.updateEmployee(editedEmployeeData).subscribe(
        (response) => {
          console.log('Employee updated successfully:', response);
          // Redirect to the employee list or any other page
          this.router.navigate(['/dashboard']);
        },
        (error) => {
          console.error('Error updating employee:', error);
          // Handle error (show error message, etc.)
        }
      );
    }
  }
}
