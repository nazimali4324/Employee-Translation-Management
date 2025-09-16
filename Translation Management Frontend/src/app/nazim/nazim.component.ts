import { Component, EventEmitter, OnInit } from '@angular/core';

@Component({
  selector: 'app-nazim',
  templateUrl: './nazim.component.html',
  styleUrls: ['./nazim.component.css'],
  //inputs:['pdata']
  outputs:['childevent']
})
export class NazimComponent implements OnInit {
  //pdata:any;
childevent=new EventEmitter();


  constructor() { }

  ngOnInit(): void {
  }

  onchange(val:any){

//console.log(val);
this.childevent.emit(val);

  }


}
