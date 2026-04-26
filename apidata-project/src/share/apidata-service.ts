import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApidataService {


  http:HttpClient=inject(HttpClient);

  // This is get()

  // getData(){
  //   return this.http.get("https://api.escuelajs.co/api/v1/users");
  // }


  // sendData(data:any){
  //   return this.http.post("https://api.escuelajs.co/api/v1/users/",data)
  // }


 
  // deleteData(id:any){
  //   return this.http.delete(`https://api.escuelajs.co/api/v1/categories/${id}`)
  // }


  // // updateData(id:any){
  // //   return this.http.put(`https://api.escuelajs.co/api/v1/categories/${id}`)
  // // }

  sendFormData(data:any){
    return this.http.post(`https://api.escuelajs.co/api/v1/users/`,data);
  }

  updateFormData(id:any,data:any){
    return this.http.put(`https://api.escuelajs.co/api/v1/users/${id}`,data)
  }






  // obs = new Observable((observe)=>{
  //   observe.next(10),
  //   observe.next(20),
  //   observe.next(30)
  // })

  // handleObser(){
  //   this.obs.subscribe({
  //     next:(ele)=>{
  //       console.log(ele)
  //     }
  //   })
  // }
}
