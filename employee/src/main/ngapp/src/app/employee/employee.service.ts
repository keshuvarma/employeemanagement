
import { Injectable } from '@angular/core';
import { GenericUtil } from '../util/generic-util';
import { HttpClient } from '@angular/common/http';
import { EmployeeDetail } from '../model/employee/employee-detail';
import { Observable } from 'rxjs';
import { ReturnStatus } from '../interface/return-status';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

// private baseUrl = GenericUtil.employeeContextroot + 'homeEmployees/'; 
private baseUrl = '/homeEmployees/';
  constructor(private httpclient :HttpClient) { }

public getAllEmployees():Observable<EmployeeDetail[]>{
  return this.httpclient.get<EmployeeDetail[]>(this.baseUrl+ 'getAllEmployees');
}
 
public updateEmployeeSalary(editSalary: EmployeeDetail): Observable<ReturnStatus>{
  return this.httpclient.post<ReturnStatus>(this.baseUrl+'updateEmployeeSalary', editSalary);
}
}
