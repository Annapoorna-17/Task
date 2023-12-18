// api.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:3050/api'; 

  constructor(private http: HttpClient) { }

  employeeRegister(employee: any): Observable<any> {
    const endpoint = `${this.apiUrl}/employee`;
    return this.http.post(endpoint, employee);
  }

  // GET /employee
  getAllEmployees(): Observable<any> {
    const endpoint = `${this.apiUrl}/employee`;
    return this.http.get(endpoint);
  }

  // GET /employee/{id}
  getEmployeeById(id: number): Observable<any> {
    const endpoint = `${this.apiUrl}/employee/${id}`;
    return this.http.get(endpoint);
  }

  // GET /employee/firstname/{firstName}
  getEmployeeByFirstName(firstName: string): Observable<any> {
    const endpoint = `${this.apiUrl}/employee/firstname/${firstName}`;
    return this.http.get(endpoint);
  }

  // GET /employee/lastname/{lastName}
  getEmployeeByLastName(lastName: string): Observable<any> {
    const endpoint = `${this.apiUrl}/employee/lastname/${lastName}`;
    return this.http.get(endpoint);
  }

  // GET /employee/email/{email}
  getEmployeeByEmail(email: string): Observable<any> {
    const endpoint = `${this.apiUrl}/employee/email/${email}`;
    return this.http.get(endpoint);
  }

  // PUT /employee/update
  updateEmployee(employee: any): Observable<any> {
    const endpoint = `${this.apiUrl}/employee/update`;
    return this.http.put(endpoint, employee);
  }

  // DELETE /employee/delete/{id}
  deleteEmployee(id: number): Observable<any> {
    const endpoint = `${this.apiUrl}/employee/delete/${id}`;
    return this.http.delete(endpoint);
  }
}
