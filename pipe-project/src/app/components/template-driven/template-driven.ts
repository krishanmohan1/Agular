import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-driven',
  imports: [FormsModule],
  templateUrl: './template-driven.html',
  styleUrl: './template-driven.css',
})
export class TemplateDriven {
  handleForm(formRef: NgForm) {
    {
      console.log(formRef);
      console.log(formRef.value);
    }
  }

  countryData: Country[] = [
    { countryName: 'usa', countryCode: 'usa' },
    { countryName: 'india', countryCode: 'ind' },
    { countryName: 'pakistan', countryCode: 'pak' },
    { countryName: 'russia', countryCode: 'russia' },
    { countryName: 'china', countryCode: 'china' },
  ];

  skill: string[] = [];
  handleCheck(value: Event) {
    let value1 = (value.target as HTMLInputElement).value;
    if ((value.target as HTMLInputElement).checked) {
      this.skill.push(value1);
    } else {
      this.skill = this.skill.filter((skill) => skill !== value1);
    }
  }
}

interface Country {
  countryName: string;
  countryCode: string;
}
