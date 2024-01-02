import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Department, Employee } from '../exports/constants';
import { EmployeeService } from '../api/api.service';
import { timeInterval } from 'rxjs';

@Component({
  selector: 'app-employee-edit',
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.css'],
})
export class EditEmployeeComponent implements OnInit {
  editForm!: FormGroup;
  departments: Department[] = []; 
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
      employeeId:[{value:'',disabled:true},Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: [{ value: ''}, [Validators.required, Validators.email]],
      mobileNumber: ['', Validators.required],
      dateOfBirth: [{ value: '' }, Validators.required],
      dateOfJoining: [{ value: '' }, Validators.required],
      department: [{ value: null }, Validators.required],
      password: [{ value: '' }, Validators.required],
      photo:[{ value: '' }, Validators.required]
    });
    this.employeeService.getDepartments().subscribe((departments) => {
      this.departments = departments;
    });
    // Load employee data for editing
    this.route.params.subscribe((params) => {
      const employeeId = +params['id'];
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
    // Use EmployeeService to get employee data by ID
    console.log(employeeId)
    this.employeeService.getEmployeeById(employeeId).subscribe(
      (employee: Employee) => {
       this.oe=employee;
        console.log(employee);
        this.editForm.patchValue(employee);
        
      },
      (error) => {
        console.error('Error loading employee data:', error);
   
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
      console.log(editedEmployeeData)
     
   

    // console.log(editedEmployeeData)
    //   this.employeeService.updateEmployee(editedEmployeeData).subscribe(
    //     (response) => {
    //       console.log('Employee updated successfully:', response);
    //       this.editForm.patchValue(response);
          
    //       this.router.navigate(['/dashboard']);
    //     },
    //     (error) => {
    //       console.error('Error updating employee:', error);

    //     }
    //   );
    }
  }
}
