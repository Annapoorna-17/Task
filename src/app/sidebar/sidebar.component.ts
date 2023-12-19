import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Output() navigateToEmployeeListClicked = new EventEmitter<void>();

  @Output() logoutClicked = new EventEmitter<void>();

  navigateToEmployeeList() {
    this.navigateToEmployeeListClicked.emit();
  }
  logout() {
    this.logoutClicked.emit();
  }
}