import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsernameValidators } from '../../customeValidator';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.css',
})

export class ReactiveForms {
  form = new FormGroup({
    name: new FormControl('', [Validators.required,UsernameValidators]),
    email: new FormControl('', Validators.required),
    gender: new FormControl('', Validators.required),
    password: new FormControl(
      '',
      [
        Validators.required,
        Validators.minLength(6)
      ],
    ),
    country: new FormControl("",Validators.required),
    skills: new FormArray([])

  });

  country = ['India','Pakistan','England','USA','Russia','China'];

  handleForm(form: FormGroup) {
    console.log(form);
    console.log(form.value);
  
  }


  handleChange(event:Event){
    let input = event.target as HTMLInputElement;
    const skill = this.form.get('skills') as FormArray
    if(input.checked){
      skill.push(new FormControl(input.value))
    }else{
      let index = skill.controls.findIndex(a=>a.value.index === skill.value.index);
      console.log(index)
      skill.removeAt(index);
    }
  }
  
}
