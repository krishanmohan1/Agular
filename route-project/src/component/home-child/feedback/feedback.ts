import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [],
  templateUrl: './feedback.html',
  styleUrl: './feedback.css',
})
export class Feedback {
  route=inject(Router);   // this is also a Inbuilt Service 

  clickBTN(){
    this.route.navigate(['about'],{
      queryParams:{msg:'hello about section'}
    })
  }
}