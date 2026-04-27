import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product';

@Component({
  selector: 'app-product-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-component.html',
})
export class ProductComponent implements OnInit {

  products = signal<any[]>([]);

  constructor(private service: ProductService) {}

  ngOnInit() {
    this.service.getProducts().subscribe((res: any) => {
      this.products.set(res);
    });
  }
}