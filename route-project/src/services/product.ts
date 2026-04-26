import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private http = inject(HttpClient);
  private API = 'https://api.escuelajs.co/api/v1/products';

  getProducts():any{
    return this.http.get(this.API);
  }
}