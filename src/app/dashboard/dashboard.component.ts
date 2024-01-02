import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../api/api.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Department, Employee, Role } from '../exports/constants';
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
  editForm!: FormGroup;
  departments:Department[]=[];
  oe:Employee={
    employeeId: 0,
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    mobileNumber: 0,
    dateOfBirth: null,
    dateOfJoining: null,
    photo: null,
    role:Role.USER,
    department: null
  };
 
 editEmployee(item:Employee){
  this.oe=item;
  console.log(this.oe);
  this.editForm.patchValue(this.oe);
  this.editForm.get('dateOfJoining')?.setValue(this.datePipe.transform(this.oe.dateOfJoining,'yyyy-MM-dd'));
  this.editForm.get('dateOfBirth')?.setValue(this.datePipe.transform(this.oe.dateOfBirth,'yyyy-MM-dd'));

  console.log(this.editForm)
 }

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
  itemsPerPage: number = 1;

  constructor(private apiService: EmployeeService,
    private router:Router, 
    private sanitizer:DomSanitizer,
    private datePipe:DatePipe,
    private fb:FormBuilder,
    private employeeService:EmployeeService) { }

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
    this.editForm = this.fb.group({
      employeeId:[{value:'',disabled:true},Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: [{ value: ''}, [Validators.required, Validators.email]],
      mobileNumber: ['', Validators.required],
      dateOfBirth: ['2024-01-02', Validators.required],
      dateOfJoining: ['2024-01-02', Validators.required],
      department: [{ value: null }, Validators.required],
      password: [{ value: '' }, Validators.required],
      photo:[{ value: '' }, Validators.required]
    });
    this.employeeService.getDepartments().subscribe((departments) => {
      this.departments = departments;
    });

  }
  onFileChange(event: any) {
    const file = (event.target as HTMLInputElement).files?.[0];
    this.editForm.patchValue({ file });
  }

  onEditSubmit() {
    if (this.editForm.valid) {
      const editedEmployeeData: Employee = this.editForm.value;
      // editedEmployeeData.employeeId=this.oe.employeeId;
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
        }
        } else {
        console.error('Start date and end date are required');
        }
        break;

    

      default:
        console.error('Invalid search option');
        break;
    }
    this.dataToDisplay = this.searchData;
  }
  // editEmployee(employeeId: number) {
  //   this.router.navigate(['/edit', employeeId]);
  // }
  
  deleteRecord() {
    console.log(this.deleteId);
    
    // this.apiService.deleteEmployee(employeeId).subscribe(
    //   () => {
    //    console.log("user deleted successfully!!", employeeId);
    //     // Remove the deleted record from searchData
    //     this.searchData = this.searchData.filter((employee) => employee.employeeId !== employeeId);
    //   },
    //   (error) => {
    //     console.error('Delete error:', error);
    //   }
    // );
  }
  deleteId:number=0;
  passId(id:number){
    this.deleteId=id;

  }
  

  onPageChange(page: number) {
    // Handle page change
    this.currentPage = page;
  }
}
