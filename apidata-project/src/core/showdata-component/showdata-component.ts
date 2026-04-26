import { Component, inject, OnChanges, signal } from '@angular/core';
import { ApidataService } from '../../share/apidata-service';

@Component({
  selector: 'app-showdata-component',
  imports: [],
  templateUrl: './showdata-component.html',
  styleUrl: './showdata-component.css',
})
export class ShowdataComponent  {

  apiData:ApidataService=inject(ApidataService);

  // apidata:any=signal([]);

  // ngOnInit(){
  //   // this.getDataservice()
  //   this.postData();
  //   this.deletedata()
  // }
  
  // ngOnChanges(){
    
  // }

  // getDataservice(){
  //   this.apiData.getData().subscribe({
  //     next:(ele)=>{
  //       console.log(ele)
  //       this.apidata.set(ele)
  //     }
  //   })
  // }


  // postData(){
  //   let data = {
      
  // "name": "Krishan Mohan",
  // "email": "krishanmohan@gmail.com",
  // "password": "1234567",
  // "avatar": "https://picsum.photos/800"

  //   }
  //   this.apiData.sendData(data).subscribe({
  //     next:(ele)=>{
  //       console.log(ele)
  //     },
  //     error:(err)=>{
  //       console.log("this is the error ",err)
  //     }
  //   })
  // }


  // id=signal(2);
  // deletedata(){
  //   this.apiData.deleteData(this.id()).subscribe({
  //     next:(ele)=>{
  //       console.log(ele)
  //     },
  //     error: (err) => {
  //     console.error("Delete failed:", err);
  //   }
  //   })
  // }


}
