import { Component, inject,  Input, OnChanges, SimpleChanges } from '@angular/core';
import { DatashareService } from '../../../share/datashare-service';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child implements OnChanges {

  userData:DatashareService=inject(DatashareService);
  injectData:string=''

  @Input() data:string="";
  @Input() pdata:string="";

  getParentChild(){
    console.log(this.data)
    console.log(this.pdata)
  }

  ngOnInit(){
    console.log("This Method Will Work Only One")
    this.injectData=this.userData.dataService
    console.log(this.injectData)
  }

  ngOnChanges(changes: SimpleChanges): void {
      this.getParentChild()
  }

  ngContentInit(){
    
  }

}
