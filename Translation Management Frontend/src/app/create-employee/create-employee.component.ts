import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-employee',
  templateUrl: './create-employee.component.html',
  styleUrls: ['./create-employee.component.css']
})
export class CreateEmployeeComponent implements OnInit {
  employee = {
    firstName: '',
    lastName: '',
    email: ''
  };

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  saveEmployee(): void {
    this.employeeService.createEmployee(this.employee).subscribe({
      next: (response) => {
        console.log('✅ Employee created successfully!', response);
        this.router.navigate(['/employees']); // redirect to employee list
      },
      error: (error) => {
        console.error('❌ Error creating employee:', error);
      }
    });
  }
}
