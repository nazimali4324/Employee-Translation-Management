import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  searchEmployees(query: string) {
    throw new Error('Method not implemented.');
  }
  private baseURL = 'http://localhost:8080/api/v1/employees';

  constructor(private httpClient: HttpClient) {}

  getEmployees(): Observable<any[]> {
    return this.httpClient.get<any[]>(this.baseURL);
  }

  createEmployee(employee: any): Observable<any> {
    return this.httpClient.post(this.baseURL, employee);
  }

  getEmployeeById(id: number): Observable<any> {
    return this.httpClient.get(`${this.baseURL}/${id}`);
  }

  updateEmployee(id: number, employee: any): Observable<any> {
    return this.httpClient.put(`${this.baseURL}/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<any> {
    return this.httpClient.delete(`${this.baseURL}/${id}`);
  }


  // Method for searching employees, returns Observable<Employee[]>
  // searchEmployees(query: string): Observable<Employee[]> {
  //   return this.http.get<Employee[]>(`${this.apiUrl}/search?query=${query}`);
  }

