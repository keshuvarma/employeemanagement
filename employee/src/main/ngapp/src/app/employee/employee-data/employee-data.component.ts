// import { Component, viewChild } from '@angular/core';
// import { MatDialog } from '@angular/material/dialog';
// import { EmployeeService } from '../employee.service';
// import { Subscription } from 'rxjs';
// import { MatPaginator} from '@angular/material/paginator';
// import {MatSort} from '@angular/material/sort';
// import {MatTableDataSource} from '@angular/material/table';
// import { EmployeeDetail } from '../../model/employee/employee-detail';
// import { EditSalaryComponent } from '../edit-salary/edit-salary.component';

// @Component({
//   selector: 'app-employee-data',
//   standalone: true,
//   imports: [],
//   templateUrl: './employee-data.component.html',
//   styleUrl: './employee-data.component.less'
// })
// export class EmployeeDataComponent {
// employeeTablecolumns:string[];
// employeeTabledatasource:any;
// private subscription: Subscription;
// employeelist:any;

// @viewChild(MatPaginator) paginator:MatPaginator;
// @viewChild(MatSort) sort:MatSort;

// constructor(
//   public matDialog:MatDialog,
//   private employeeService:EmployeeService
// ){
// this.employeeTablecolumns = ['empno','ename','sal','hiredate','actions'];
// }

// ngonInit():void{
//   this.fetchEmployees();
// }

// private fetchEmployees(){
// this.subscription = this.employeeService.getEmployees().subscribe(
//   (response)=>{
//     this.setUptable(response);
//   this.employeelist = response;
// },
// (error)=> {
//   console.log('error while fetching employees'+error);
// })
// }

// private setUptable(emplist: EmployeeDetail[]){
//   this.employeeTabledatasource = new MatTableDataSource<EmployeeDetail>(emplist);
//   this.employeeTabledatasource.paginator = this.paginator;
//   this.employeeTabledatasource.sort = this.sort;
// }

// public openEditDialog(injectData){
//   const dialogRef = this.matDialog.open(
//     EditSalaryComponent,{
//       data:injectData,
//       width:'40%',
//       height:'auto'
//      });
// }
// }
import { Component, ViewChild, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EmployeeService } from '../employee.service';
import { Subscription } from 'rxjs';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { EmployeeDetail } from '../../model/employee/employee-detail';
import { EditSalaryComponent } from '../edit-salary/edit-salary.component';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-data',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './employee-data.component.html',
  styleUrls: ['./employee-data.component.less']
})
export class EmployeeDataComponent implements OnInit {
  employeeTablecolumns: string[] ;
  employeeTabledatasource = new MatTableDataSource<EmployeeDetail>([]);
  private subscription: Subscription;
  employeelist: any;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  constructor(
    public matDialog: MatDialog,
    private employeeService: EmployeeService
  ) {
    this.employeeTablecolumns= ['empno', 'ename', 'sal', 'hiredate', 'actions'];
  }

  ngOnInit(): void {
    this.fetchEmployees();
  }

  private fetchEmployees() {
    this.subscription = this.employeeService.getAllEmployees().subscribe(
      (response) => {
        this.employeelist = response;
        this.setUptable(response);
      },
      (error) => {
        console.error('Error while fetching employees: ', error);
      }
    );
  }

  private setUptable(emplist: EmployeeDetail[]){
   this.employeeTabledatasource = new MatTableDataSource<EmployeeDetail>(emplist);
   this.employeeTabledatasource.paginator = this.paginator;
   this.employeeTabledatasource.sort = this.sort;
 }

  public openEditDialog(injectData: EmployeeDetail): void {
    this.matDialog.open(EditSalaryComponent, {
      data: injectData,
      width: '70%',
      height: 'auto',
      
    });
  }
}
