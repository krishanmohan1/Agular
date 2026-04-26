import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApidataService } from '../../share/apidata-service';

@Component({
  selector: 'app-formdata-component',
  imports: [ReactiveFormsModule],
  templateUrl: './formdata-component.html',
  styleUrl: './formdata-component.css',
})
export class FormdataComponent {

  formDataService:ApidataService=inject(ApidataService);

  form = new FormGroup({
    name:new FormControl(""),
    email:new FormControl(""),
    avatar:new FormControl(""),
    password:new FormControl(""),
  })


  handleForm(form:any){
    console.log(form)
    console.log(form.value)

    this.formDataService.sendFormData(this.form.value).subscribe({
      next:(ele)=>{
        console.log("data sent ",ele)
      },
      error:(err)=>{
        console.log("there is error",err)
      }
    })
  }

  updateFormdata(){
    let data = {
      "email": "krishan@mail.com",
      "name": "BabaTillu"
    }
  }

}
