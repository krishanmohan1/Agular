import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-form-task',
  imports: [FormsModule],
  templateUrl: './form-task.html',
  styleUrl: './form-task.css',
})
export class FormTask {
  handleSubmit(formRef:NgForm){

  }
}
