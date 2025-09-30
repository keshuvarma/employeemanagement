import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { FormBuilder, FormGroup, Validators,ReactiveFormsModule  } from '@angular/forms';
import { GenericUtil } from '../../util/generic-util';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';


@Component({
  selector: 'app-edit-salary',
  standalone: true,
  imports: [MatFormFieldModule,MatInputModule,MatDialogModule, MatIconModule, MatButtonModule,ReactiveFormsModule ],
  templateUrl: './edit-salary.component.html',
  styleUrl: './edit-salary.component.less'
})
export class EditSalaryComponent {

  public editSalaryForm: FormGroup;
  constructor(
    public dialogRef: MatDialogRef<EditSalaryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private employeeService: EmployeeService,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
   this.setupdialogform();
  }

private setupdialogform(){
  this.editSalaryForm = this.formBuilder.group({
    empno:[this.data.empno,[Validators.required]],
    sal:[this.data.sal,[Validators.required,Validators.minLength(4),Validators.maxLength(7), GenericUtil.validNumberInput()]]
  });
}
onSubmit(){
  if(this.editSalaryForm.valid){
    this.employeeService.updateEmployeeSalary(this.editSalaryForm.value).subscribe({
      next:(response)=>{
        this.dialogRef.close();
      },
      error:(error)=>{
        console.log("error");
      }
    });
  }
}

}
