import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private http = inject(HttpClient);
  private API = 'https://api.escuelajs.co/api/v1/products';

  getProducts() {
    return this.http.get(this.API);
  }

  addProduct(data: any) {
    return this.http.post(this.API, data);
  }

  updateProduct(id: number, data: any) {
    return this.http.put(`${this.API}/${id}`, data);
  }

  deleteProduct(id: number) {
    return this.http.delete(`${this.API}/${id}`);
  }
}