import { Component } from '@angular/core';
import { Child } from '../child/child';
import { DatashareService } from '../../../share/datashare-service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-parent',
  standalone:true,
  imports: [ Child,JsonPipe],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {

  serviceObject:any;
  data:string=""
  constructor(private serviceData:DatashareService){
    // this.data=this.serviceData.getMessgae();
    this.serviceObject=this.serviceData.userObject
  }

  parentData:string='hello child';
  newData:string="second child";


}

