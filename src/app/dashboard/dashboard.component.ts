import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../api/api.service';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Department, Employee, Role } from '../exports/constants';
import { Router } from '@angular/router';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { DatePipe, formatDate } from '@angular/common';
import { timeInterval, timeout } from 'rxjs';
import { AuthenticationService } from '../api/auth.service'; 

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUserName: string | undefined;
  employees: Employee[] = [];
  dataToDisplay: Employee[] = [];
  editForm!: FormGroup;
  addForm!: FormGroup;
  departments: Department[] = [];
  deptId: number | undefined = 0;
  updatePhoto!: String;
  selectedFile: File | null = null;


  getAllEmployees(){
    this.apiService.getAllEmployees().subscribe((employees)=>{
      this.dataToDisplay=employees;
    })
  }

  oe: Employee = {
    employeeId: 0,
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    mobileNumber: 0,
    dateOfBirth: null,
    dateOfJoining: null,
    photo: null,
    role: Role.USER,
    department: null,
    deleted: false,
  };
  selectedDept: any;

  onNavigateToEmployeeList(employeeData: Employee[]) {
    console.log('Received employee data:', employeeData);
    this.employees = employeeData;
    this.dataToDisplay = [...this.employees];
    console.log('Data to display:', this.dataToDisplay);
  }

  editEmployee(item: Employee) {
    this.oe = item;
    console.log(this.oe);
    // this.deptId=this.oe.department?.departmentId;
    // this.editForm.get("department")?.setValue(this.deptId);
    // console.log(this.oe.department?.departmentId);
    // this.selectedDept=this.oe.department;
    // this.editForm.patchValue(this.oe);
    this.editForm.patchValue(item);
    this.editForm.get('department')?.setValue(item.department?.departmentId);
    this.editForm.get('dateOfJoining')?.setValue(this.datePipe.transform(this.oe.dateOfJoining, 'yyyy-MM-dd'));
    this.editForm.get('dateOfBirth')?.setValue(this.datePipe.transform(this.oe.dateOfBirth, 'yyyy-MM-dd'));
    console.log(this.editForm.get('department')?.value);
    console.log(this.editForm);
  }
  onEditSubmit() {
    if (this.editForm.valid) {
      const editedEmployeeData: Employee = this.editForm.value;
      editedEmployeeData.employeeId=this.oe.employeeId;
      editedEmployeeData.dateOfBirth=this.datePipe.transform(editedEmployeeData.dateOfBirth,'MM/dd/yyyy');
      editedEmployeeData.dateOfJoining=this.datePipe.transform(editedEmployeeData.dateOfJoining,'MM/dd/yyyy')
      editedEmployeeData.deleted=this.oe.deleted;
      editedEmployeeData.department = this.departments.find(dept =>
        dept.departmentId === (this.editForm.get('department')?.value ?? null)
      ) ?? null;      
     
      editedEmployeeData.role=this.oe.role;
      console.log(editedEmployeeData);
      this.employeeService.updateEmployee(editedEmployeeData).subscribe(
        (response) => {
          console.log('Employee updated successfully:', response);
          this.editForm.patchValue(response);
          this.getAllEmployees();
          this.router.navigate(['/dashboard']);
        },
        (error) => {
          console.error('Error updating employee:', error);

        }
      );
    }
  }

  onAddSubmit(){
    console.log(this.addForm.value);
    if(this.addForm.valid){
      const addEmployeeData: Employee = this.addForm.value;
      addEmployeeData.dateOfBirth=this.datePipe.transform(addEmployeeData.dateOfBirth,'MM/dd/yyyy');
      addEmployeeData.dateOfJoining=this.datePipe.transform(addEmployeeData.dateOfJoining,'MM/dd/yyyy');
      addEmployeeData.department = this.departments.find(dept =>
        dept.departmentId === (this.addForm.get('department')?.value ?? null)
      ) ?? null;  
      console.log(addEmployeeData);
      this.apiService.addEmployee(addEmployeeData).subscribe((data)=>{
        console.log(data);
        console.log("Employee added successfully!!");
        this.getAllEmployees();

      },
      (error)=>{
        console.error('Error Adding employee:', error);
      })
    }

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
    endDate: new FormControl(''),
    date:new FormControl('')
  });
  searchData: Employee[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  // this.dataToDisplay.length>10? 5:10
  constructor(private apiService: EmployeeService,
    private authService: AuthenticationService,
    private router: Router,
    private sanitizer: DomSanitizer,
    private datePipe: DatePipe,
    private fb: FormBuilder,
    private employeeService: EmployeeService) { }

    onFileChange(event: any) {
      const fileInput = event.target;
  
      if (fileInput.files && fileInput.files.length > 0) {
        const file = fileInput.files[0];
        this.getBase64(file).then(
          (base64String) => {
            // Ensure that base64String is a string before using replace
            if (typeof base64String === 'string') {
              this.updatePhoto = base64String.replace(/^data:image\/[a-z]+;base64,/, '');
              this.editForm.get('photo')?.patchValue(this.updatePhoto);
            } else {
              console.error('Invalid base64 string');
              alert('Error converting photo to base64');
            }
          },
          (error) => {
            console.error('Error converting photo to base64:', error);
            alert('Error converting photo to base64');
          }
        );
      }
    }  
    onAddFileChange(event: any) {
      const fileInput = event.target;
  
      if (fileInput.files && fileInput.files.length > 0) {
        const file = fileInput.files[0];
        this.getBase64(file).then(
          (base64String) => {
            // Ensure that base64String is a string before using replace
            if (typeof base64String === 'string') {
              this.updatePhoto = base64String.replace(/^data:image\/[a-z]+;base64,/, '');
              this.addForm.get('photo')?.patchValue(this.updatePhoto);
            } else {
              console.error('Invalid base64 string');
              alert('Error converting photo to base64');
            }
          },
          (error) => {
            console.error('Error converting photo to base64:', error);
            alert('Error converting photo to base64');
          }
        );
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

  createForm() {
    this.editForm = this.fb.group({
      employeeId: [{ value: null, disabled: true }, Validators.required],
      firstName: [null, Validators.required],
      lastName: [null, Validators.required],
      email: [null, [Validators.required, Validators.email]],
      password: [null, Validators.required],
      mobileNumber: [null, Validators.required],
      dateOfBirth: [null],
      dateOfJoining: [null],
      photo: [null],
      department: [null, Validators.required],
    });

    this.addForm = this.fb.group({
      firstName: [null, Validators.required],
      lastName: [null, Validators.required],
      email: [null, [Validators.required, Validators.email]],
      password: [null, Validators.required],
      mobileNumber: [null, Validators.required],
      dateOfBirth: [null],
      dateOfJoining: [null],
      photo: [null],
      department: [null, Validators.required],
    });
  }

  ngOnInit() {
    this.initializeForm();
    this.currentUserName = sessionStorage.getItem('currentUser') || undefined;
   this.getAllEmployees();
    this.employeeService.getDepartments().subscribe((departments) => {
      this.departments = departments;
    });
    this.createForm();

  }
  
 

  initializeForm() {
    this.searchForm = new FormGroup({
      searchTerm: new FormControl('', Validators.required),
      startDate: new FormControl(''),
      endDate: new FormControl(''),
      date:new FormControl('')
    });
  }

  submitSearch() {
    const formData = this.searchForm.value;
    console.log(formData);
    const searchTerm = this.selectedOption === 'Date Range'
      ? `${formData.startDate} - ${formData.endDate}`
      : this.selectedOption==='Date of Joining' ? formData.date : formData.searchTerm;


    // Call the API service based on the selected option and search term
    switch (this.selectedOption) {
      case 'Employee ID':
        this.apiService.getEmployeeById(Number(searchTerm)).subscribe(
          (data: any) => {
            if(data!=null){
              this.searchData=[data];
              this.dataToDisplay=[data];
            }  
            else{
              this.searchData=[];
              this.dataToDisplay=[];
            }  
          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

      case 'Email':
        this.apiService.getEmployeeByEmail(searchTerm).subscribe(
          (data: any) => {
            console.log(data);
            if(data!=null){
              this.searchData=[data];
              this.dataToDisplay=[data];
            }   
            else{
              this.searchData=[];
              this.dataToDisplay=[];

            }       

          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

      case 'First Name':
        this.apiService.getEmployeeByFirstName(searchTerm).subscribe(
          (data: any) => {
            console.log(data);
            if(data!=null){
              this.searchData=[data];
              this.dataToDisplay=[data];
            }  
            else{
              this.searchData=[];
              this.dataToDisplay=[];

            }  

          },
          (error: any) => {
            
            console.error('Error fetching data', error);
          }
        );
        break;

      case 'Last Name':
        this.apiService.getEmployeeByLastName(searchTerm).subscribe(
          (data: any) => {
            console.log(data);
            if(data!=null){
              this.searchData=[data];
              this.dataToDisplay=[data];
            }  
            else{
              this.searchData=[];
              this.dataToDisplay=[];

            }  

          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

      case 'Department':
        this.apiService.getEmployeeByDepartmentId(searchTerm).subscribe(
          (data: any) => {
            console.log(data)
            this.searchData = [...data];
            this.dataToDisplay = [...data];

          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );
        break;

      case 'Date of Joining':
        const date= formData.date;
        console.log(date);
        if(date){
          const formattedDate=this.datePipe.transform(date,'yyyy-MM-dd');
          console.log(formattedDate);
        
        if(formattedDate){
        this.apiService.findByDateOfJoining(formattedDate).subscribe(
          (data: any) => {
            this.searchData = [...data];
            this.dataToDisplay = [...data];
          },
          (error: any) => {
            console.error('Error fetching data', error);
          }
        );}
        }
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
                this.dataToDisplay = [...data];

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
    if (this.searchData.length > 0) {
      this.dataToDisplay = this.searchData;
    } else {
      this.dataToDisplay = []; // Ensure dataToDisplay is an empty array when no data is found
    }
  }
  sortKey: string | null = null;
  reverse: boolean = false;

  sort(key: string) {
    // If the same key is clicked, reverse the order; otherwise, set the key and order as ascending
    this.reverse = key === this.sortKey ? !this.reverse : false;
    this.sortKey = key;

    // Perform sorting based on the selected key and order
    this.dataToDisplay.sort((a, b) => {
      const aValue = a[key] as string | number;
      const bValue = b[key] as string | number;

      if (aValue < bValue) {
        return this.reverse ? 1 : -1;
      } else if (aValue > bValue) {
        return this.reverse ? -1 : 1;
      } else {
        return 0;
      }
    });
  }
  // editEmployee(employeeId: number) {
  //   this.router.navigate(['/edit', employeeId]);
  // }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  uploadFile(): void {
    if (this.selectedFile) {
      this.employeeService.uploadFile(this.selectedFile).subscribe(
        response => {
          console.log(response); 
          alert("Data Stored in DB Successfully");
          this.router.navigate(['/dashboard']);
        },
        error => {
          console.error(error); 
        }
      );
    }
  }

  downloadExcelFile(): void {
    this.employeeService.downloadExcelFile().subscribe(
      data => {
        const blob = new Blob([data], { type: 'application/vnd.ms-excel' });
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = 'employeesData.xlsx';
        link.click();
      },
      error => {
        console.error(error); // Handle error response
      }
    );
  }

  deleteRecord() {
    console.log(this.deleteId);

    this.apiService.deleteEmployee(this.deleteId).subscribe(
      () => {
        console.log("user deleted successfully!!", this.deleteId);
        this.getAllEmployees();
        this.router.navigate(['/dashboard']);
        // Remove the deleted record from searchData
        // this.searchData = this.searchData.filter((employee) => employee.employeeId !== employeeId);
      },
      (error) => {
        console.error('Delete error:', error);
      }
    );
  }
  deleteId: number = 0;
  passId(id: number) {
    this.deleteId = id;

  }


  onPageChange(page: number) {
    // Handle page change
    this.currentPage = page;

  }

  navigateToEmployeeList() {
    this.employeeService.getAllEmployees().subscribe((employeeData:Employee[])=>{
  this.dataToDisplay=employeeData;    }, (error) => {
     console.error('Error fetching employee data:', error);
 })
 }

  logout() {
    this.authService.logout().subscribe(
        () => {
          this.router.navigate(['/login'])
        },
        (error) => {
            console.error('Logout error:', error);
        }
    );
}
}
