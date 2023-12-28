import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../api/api.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Employee } from '../exports/constants';
import { Router } from '@angular/router';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUserName: string | undefined;
  employees: Employee[] = []; 
  dataToDisplay:Employee[] = [];
 


  onNavigateToEmployeeList(employeeData: Employee[]) {
    console.log('Received employee data:', employeeData);
    this.employees = employeeData;
    this.dataToDisplay = [...this.employees];
    console.log('Data to display:', this.dataToDisplay);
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
  searchData: Employee[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;

  constructor(private apiService: EmployeeService,
    private router:Router, 
    private sanitizer:DomSanitizer,
    private datePipe:DatePipe) { }

  getPhotoUrl(photo: string | File): SafeUrl {
    if (photo instanceof File) {
      // Handle the case where photo is a File object (e.g., read as base64)
      const reader = new FileReader();
      reader.readAsDataURL(photo);
  
      reader.onload = () => {
        const base64Image = reader.result as string;
        const dataUrl = `data:image/png;base64,${base64Image}`;
        // console.log('Base64 Image:', base64Image);
        // console.log('Data URL:', dataUrl);
        return this.sanitizer.bypassSecurityTrustUrl(dataUrl);
      };
  
      // Return an initial value or handle asynchronous loading
      return 'loading...';
    } else if (typeof photo === 'string') {
      // Handle the case where photo is already a base64-encoded string
      const dataUrl = `data:image/png;base64,${photo}`;
      // console.log('Base64 Image:', photo);
      // console.log('Data URL:', dataUrl);
      return this.sanitizer.bypassSecurityTrustUrl(dataUrl);
    }
  
    // Return a default image URL or handle other cases
    return this.sanitizer.bypassSecurityTrustUrl('../../assets/images/stixis.png');
  }
  

  
  ngOnInit() {
    this.initializeForm();
    this.currentUserName=sessionStorage.getItem('currentUser')||undefined;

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
    console.log(formData);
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

      case 'Department'  :
        this.apiService.getEmployeeByDepartmentId(searchTerm).subscribe(
          (data:any)=>{
            console.log(data)
            this.searchData = [...data];
          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

        case 'Date of Joining'  :
        this.apiService.findByDateOfJoining(searchTerm).subscribe(
          (data:any)=>{
            this.searchData= [data];
          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

        case 'Date Range':
        const startDate = formData.startDate;
        const endDate = formData.endDate;
        console.log(startDate)
        console.log(endDate)

        if (startDate && endDate) {
        const formattedStartDate = this.datePipe.transform(startDate, 'yyyy-MM-dd');
        const formattedEndDate = this.datePipe.transform(endDate, 'yyyy-MM-dd');
        console.log(formattedStartDate)
        console.log(formattedEndDate)

        if (formattedStartDate && formattedEndDate) {
          this.apiService.findAllByDateOfJoiningBetween(formattedStartDate, formattedEndDate).subscribe(
            (data: any) => {
              this.searchData = [...data];
            },
            (error: any) => {
              console.error('Error fetching data', error);
            }
          );
        } else {
          console.error('Invalid start date or end date format');
          // Provide a user-friendly message or take appropriate action
        }
        } else {
        console.error('Start date and end date are required');
        // Provide a user-friendly message or take appropriate action
        }
        break;

    

      default:
        console.error('Invalid search option');
        break;
    }
    this.dataToDisplay = this.searchData;
  }
  editEmployee(employeeId: number) {
    this.router.navigate(['/edit', employeeId]);
  }
  
  deleteRecord(employeeId: number) {
    
    this.apiService.deleteEmployee(employeeId).subscribe(
      () => {
       console.log("user deleted successfully!!", employeeId);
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
