import { Component, inject } from '@angular/core';
import { ApidataService } from '../../share/apidata-service'; 

@Component({
  selector: 'app-observable-component',
  imports: [],
  templateUrl: './observable-component.html',
  styleUrl: './observable-component.css',
})
export class ObservableComponent {
  apiService:ApidataService=inject(ApidataService);

  // fetchData(){
  //   this.apiService.getData().subscribe()
  // }

}
