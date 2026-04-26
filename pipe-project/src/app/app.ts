import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PipeComponent } from './components/pipe-component/pipe-component';
import { TemplateDriven } from './components/template-driven/template-driven';
import { FormTask } from './components/form-task/form-task';
import { ReactiveForms } from './components/reactive-forms/reactive-forms';
import { Child } from './components/child/child';
import { Parent } from './components/parent/parent';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,PipeComponent,TemplateDriven,FormTask,ReactiveForms,Child, Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pipe-project');
}
