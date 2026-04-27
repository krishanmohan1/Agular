  import { HttpClient } from '@angular/common/http';
  import { inject, Injectable } from '@angular/core';

  export interface Product {
    id?: number;
    title: string;
    price: number;
    description: string;
    categoryId: number;
    images: string[];
  }

  @Injectable({
    providedIn: 'root',
  })
  export class ProductService {

    private http = inject(HttpClient);
    private API = 'https://api.escuelajs.co/api/v1/products';

    getProducts() {
      return this.http.get<Product[]>(`${this.API}?offset=0&limit=20`);
    }

    addProduct(data: Product) {
      return this.http.post<Product>(this.API, data);
    }

    updateProduct(id: number, data: Product) {
      return this.http.patch<Product>(`${this.API}/${id}`, data);
    }

    deleteProduct(id: number) {
      return this.http.delete(`${this.API}/${id}`);
    }
  }