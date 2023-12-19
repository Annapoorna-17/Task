import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
employeeFirstName: string|undefined;
navigateToEmployeeList() {
throw new Error('Method not implemented.');
}
  title = 'emsapp';
  logout() {
    // Implement your logout logic here
    console.log('Logout clicked');
  }
}
