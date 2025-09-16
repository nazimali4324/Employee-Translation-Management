import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {
  Cdata:any;
getdata(val: any) {

this.Cdata=val;


//throw new Error('Method not implemented.');
}

  constructor() { }

  ngOnInit(): void {
  }

}
