import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../api/api.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Employee } from '../exports/constants';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  employees: Employee[] = []; 
 


  onNavigateToEmployeeList() {
      this.fetchEmployees();
  }

  fetchEmployees() {
      this.apiService.getAllEmployees().subscribe(
          (data) => {
              this.employees = data;
          },
          (error) => {
              console.error('Error fetching employees:', error);
          }
      );
  }
  searchOptions: string[] = [
    'Employee ID',
    'Email',
    'First Name',
    'Last Name',
    'Department',
    'Date of Joining',
    'Date Range'
  ];
  selectedOption: string = '';
  searchForm: FormGroup = new FormGroup({
    searchTerm: new FormControl('', Validators.required),
    startDate: new FormControl(''),
    endDate: new FormControl('')
  });
  searchData: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;

  constructor(private apiService: EmployeeService,private router:Router) { }

  ngOnInit() {
    this.initializeForm();
  }

  initializeForm() {
    this.searchForm = new FormGroup({
      searchTerm: new FormControl('', Validators.required),
      startDate: new FormControl(''),
      endDate: new FormControl('')
    });
  }

  submitSearch() {
    const formData = this.searchForm.value;
    const searchTerm = this.selectedOption === 'Date Range'
      ? `${formData.startDate} - ${formData.endDate}`
      : formData.searchTerm;

    // Call the API service based on the selected option and search term
    switch (this.selectedOption) {
      case 'Employee ID':
        this.apiService.getEmployeeById(Number(searchTerm)).subscribe(
          (data: any) => {
            this.searchData = [data];
          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

      case 'Email':
        this.apiService.getEmployeeByEmail(searchTerm).subscribe(
          (data: any) => {
            this.searchData = [data];
          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

      case 'First Name':
        this.apiService.getEmployeeByFirstName(searchTerm).subscribe(
          (data: any) => {
            this.searchData = [data];
          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

      case 'Last Name':
        this.apiService.getEmployeeByLastName(searchTerm).subscribe(
          (data: any) => {
            this.searchData = [data];
          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

      // Add cases for other options as needed

      default:
        console.error('Invalid search option');
        break;
    }
  }
  editEmployee(employeeId: number) {
    // Navigate to the employee-edit component with the employee ID
    this.router.navigate(['/employee-edit', employeeId]);
  }
  
  deleteRecord(employeeId: number) {
    // Call the delete API using employeeId
    // Update the table after successful deletion
    this.apiService.deleteEmployee(employeeId).subscribe(
      () => {
        // Remove the deleted record from searchData
        this.searchData = this.searchData.filter((employee) => employee.employeeId !== employeeId);
      },
      (error) => {
        console.error('Delete error:', error);
      }
    );
  }
  

  onPageChange(page: number) {
    // Handle page change
    this.currentPage = page;
  }
}
