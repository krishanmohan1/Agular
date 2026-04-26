import { Feedback } from './../home-child/feedback/feedback';
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-about-component',
  imports: [],
  templateUrl: './about-component.html',
  styleUrl: './about-component.css',
})
export class AboutComponent {
  route = inject(ActivatedRoute); // this is inbuilt Service

  Feedback:string='';
  ngOnInit(){
    // route.queryParams returns Observable 
    this.route.queryParams.subscribe((param)=>{
      this.Feedback=param['msg'];   // this is index signature
      console.log(param['msg'])
    })
  }
}
