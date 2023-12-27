// sidebar.component.ts
import { Component, Output, EventEmitter } from '@angular/core';
import { AuthenticationService } from '../api/auth.service'; // Assuming you have an authentication service
import { Router } from '@angular/router';
import { EmployeeService } from '../api/api.service';
import { Employee } from '../exports/constants';

@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
    @Output() navigateToEmployeeListClicked = new EventEmitter<Employee[]>();
    @Output() logoutClicked = new EventEmitter<void>();

    constructor(private authService: AuthenticationService,private employeeService:EmployeeService,private router:Router) {}

    navigateToEmployeeList() {
       this.employeeService.getAllEmployees().subscribe((employeeData:Employee[])=>{
        this.navigateToEmployeeListClicked.emit(employeeData);
       }, (error) => {
        console.error('Error fetching employee data:', error);
    })
    }

    logout() {
        // Make a request to the backend to log out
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
