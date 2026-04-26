import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Obscomp } from '../core/obscomp/obscomp';
import { ShowdataComponent } from '../core/showdata-component/showdata-component';
import { FormdataComponent } from '../core/formdata-component/formdata-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ShowdataComponent, FormdataComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('apidata-project');
}
