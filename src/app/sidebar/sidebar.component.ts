// sidebar.component.ts
import { Component, Output, EventEmitter } from '@angular/core';
import { AuthenticationService } from '../api/auth.service'; // Assuming you have an authentication service
import { Router } from '@angular/router';

@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
    @Output() navigateToEmployeeListClicked = new EventEmitter<void>();
    @Output() logoutClicked = new EventEmitter<void>();

    constructor(private authService: AuthenticationService,private router:Router) {}

    navigateToEmployeeList() {
        this.navigateToEmployeeListClicked.emit();
    }

    logout() {
        // Make a request to the backend to log out
        this.authService.logout().subscribe(
            () => {
              this.router.navigate(['/login'])
                // Clear token and update authentication status
                // localStorage.removeItem('token');
                // this.authService.getIsAuthenticatedSubject().next(false); 
            },
            (error) => {
                console.error('Logout error:', error);
            }
        );
    }
}
