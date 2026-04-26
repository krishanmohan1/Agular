import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'addSalary',
})
export class AddSalaryPipe implements PipeTransform {
  transform(value: number): number {
    return  value + 1000;
  }
}
