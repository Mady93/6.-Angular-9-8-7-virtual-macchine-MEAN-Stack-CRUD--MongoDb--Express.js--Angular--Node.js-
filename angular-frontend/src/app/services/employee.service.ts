import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  EmployeeAPIBaseUrl = 'http://localhost:4000/api/employee/';

  constructor(private http: HttpClient) { }

   handleError(err: HttpErrorResponse): Observable<never> {
    switch (err.status) {
      case 404:
        return throwError(() => new Error('User not found: ' + err.status));
      case 401:
        return throwError(() => new Error('Unauthorized: ' + err.status));
      case 403:
        return throwError(() => new Error('Forbidden: ' + err.status));
      case 500:
        return throwError(() => new Error('Internal Server Error: ' + err.status));
      default:
        return throwError(() => new Error('An error occurred: ' + err.status));
    }
  } 

  getEmployes(): Observable<Employee[]> {
    return this.http.get<any>(this.EmployeeAPIBaseUrl + 'all').pipe(
      catchError((err: HttpErrorResponse) => this.handleError(err)) 
  )}
  

 getEmployeeById(_id: number): Observable<Employee> {

  return this.http.get<any>(this.EmployeeAPIBaseUrl +_id + '/one').pipe(
    catchError((err: HttpErrorResponse) => this.handleError(err))
  );
}


  postEmployee(employee: Employee): Observable<Employee> {
    const headers = { 'Content-Type': 'application/json' };
    const body = JSON.stringify(employee);

    if (
      !employee.name ||
      !employee.email || 
      !employee.designation || 
      !employee.phoneNumber ||
      !employee.gender
    ) {
      return throwError(() => new HttpErrorResponse({ status: 406, statusText: 'Not Acceptable' }));
    }
  
    return this.http.post<Employee>(this.EmployeeAPIBaseUrl + 'create', body, { headers: headers }).pipe(
      catchError((err: HttpErrorResponse) => this.handleError(err))
    );
  }


  putEmployeeById(employee: Employee): Observable<Employee> {
    const headers = { 'content-type': 'application/json' };
    const body = JSON.stringify(employee);
    const addr = this.EmployeeAPIBaseUrl + employee._id + '/update/';
  
    return this.http.put<Employee>(addr, body, { headers: headers }).pipe(
      catchError((err: HttpErrorResponse) => this.handleError(err))
    );
  }
  

  deleteEmployeeById(_id: number): Observable<void> {
    return this.http.delete<void>(this.EmployeeAPIBaseUrl + _id + '/delete').pipe(
      catchError((err: HttpErrorResponse) => this.handleError(err))
    );
   }
}