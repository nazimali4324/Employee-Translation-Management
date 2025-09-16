import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ali',
  templateUrl: './ali.component.html',
  styleUrls: ['./ali.component.css']
})
export class AliComponent implements OnInit {

isvalid: boolean=true;
changevalue(valid: boolean){
  this.isvalid=valid;
}

  constructor() { }

  ngOnInit(): void {
  }

}
