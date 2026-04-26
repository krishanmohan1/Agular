import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DatashareService {
  getMessgae(){
    // console.log("This is the Service Class")
    return "This is Service Class Data"
  }

  dataService:string="";

  userObject:User={
    name:"Krishan Mohan",
    age:21,
    city:"begusarai",
    address:{
      village:"matihani",
      state:"Bihar",
      pincode:851129
    }
  }

}

interface User{
  name:string,
  age:number,
  city:string,
  address:Addres;
}


interface  Addres{
  village:string,
  state:string,
  pincode:number
}