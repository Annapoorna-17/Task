// employee.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthenticationService } from './auth.service';
import { Department, Employee } from '../exports/constants';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl = 'http://localhost:3050/api/employee';
  private deptUrl='http://localhost:3050/api/department'

  constructor(private http: HttpClient, private authService: AuthenticationService) {}

  addEmployee(employee:Employee):Observable<any>{
    return this.http.post(`${this.baseUrl}/addEmployee`,employee);
  }
  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(`${this.deptUrl}`);
  }
  private addAuthorizationHeader(): { headers: { Authorization: string } } {
    const token = sessionStorage.getItem('token');
    return {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };
  }

  getAllEmployees(): Observable<any[]> {
    const options = this.addAuthorizationHeader();
    return this.http.get<any[]>(`${this.baseUrl}`, options);
  }
  uploadFile(file: File): Observable<any> {
    const formData: FormData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.baseUrl}/upload`, formData);
  }

  downloadExcelFile(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/excel`, { responseType: 'blob' });
  }
 

  getEmployeeById(id: number): Observable<any> {
    const options = this.addAuthorizationHeader();
    return this.http.get<any>(`${this.baseUrl}/${id}`, options);
  }

  getEmployeeByDepartmentId(id: number): Observable<any> {
    const options = this.addAuthorizationHeader();
    return this.http.get<any[]>(`${this.baseUrl}/department/${id}`, options);
  }


  getEmployeeByFirstName(firstName: string): Observable<any> {
    const options = this.addAuthorizationHeader();
    return this.http.get<any>(`${this.baseUrl}/firstname/${firstName}`, options);
  }

  getEmployeeByLastName(lastName: string): Observable<any> {
    const options = this.addAuthorizationHeader();
    return this.http.get<any>(`${this.baseUrl}/lastname/${lastName}`, options);
  }

  getEmployeeByEmail(email: string): Observable<any> {
    const options = this.addAuthorizationHeader();
    return this.http.get<any>(`${this.baseUrl}/email/${email}`, options);
  }

  updateEmployee(employee: any): Observable<any> {
    const options = this.addAuthorizationHeader();
    return this.http.put<any>(`${this.baseUrl}/update`, employee, options);
  }

  deleteEmployee(id: number): Observable<void> {
    const options = this.addAuthorizationHeader();
    return this.http.delete<void>(`${this.baseUrl}/delete/${id}`, options);
  }

  findByDateOfJoining(date: string): Observable<any[]> {
    const options = this.addAuthorizationHeader();
    return this.http.get<any[]>(`${this.baseUrl}/date-of-joining/${date}`, options);
  }

  findAllByDateOfJoiningBetween(startDate: string, endDate: string): Observable<any[]> {
    const options = this.addAuthorizationHeader();
    return this.http.get<any[]>(`${this.baseUrl}/date-of-joining-between/${startDate}/${endDate}`, options);
  }
}
