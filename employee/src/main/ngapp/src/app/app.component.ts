import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeDataComponent } from './employee/employee-data/employee-data.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,EmployeeDataComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.less'
})
export class AppComponent {
  title = 'ngapp';
}
