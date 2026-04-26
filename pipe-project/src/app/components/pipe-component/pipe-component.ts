import { CurrencyPipe, JsonPipe, LowerCasePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { ReversePipePipe } from '../reverse-pipe-pipe';
import { AddSalaryPipe } from '../add-salary-pipe';
@Component({
  selector: 'app-pipe-component',
  imports: [TitleCasePipe,LowerCasePipe,CurrencyPipe,UpperCasePipe,SlicePipe,JsonPipe,ReversePipePipe,AddSalaryPipe],
  templateUrl: './pipe-component.html',
  styleUrl: './pipe-component.css',
})

export class PipeComponent {
  userdata:User[]=[{name:"krishan mohan",age:21,city:"LPU",des:"Hey i am  dev",salary:2121212},
    {name:"kamal nayan",age:22,city:"CU",des:"Hey i am  dev",salary:8635522},
    {name:"umakant singh",age:20,city:"JU",des:"Hey i am  dev",salary:535858},
    {name:"pushkar kumar",age:23,city:"ABS",des:"Hey i am  dev",salary:58555}
  ];

  handleInput(val:Event){
    let value1 = <HTMLInputElement> val.target ;
    this.userdata[0].name=value1.value;
  }
}

interface User{
  name:string,
  age:number,
  city:string,
  des:string,
  salary:number
}
