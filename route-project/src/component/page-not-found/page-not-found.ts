// import { Component, inject, signal } from '@angular/core';
// import { NgFor } from '@angular/common';
// import { ProductService } from '../../services/product';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-page-info',
//   standalone: true,
//   imports: [NgFor, FormsModule],
//   templateUrl: './page-info.html',
//   styleUrls: ['./page-info.css'],
// })
// export class PageInfo {

//   service = inject(ProductService);

//   products = signal<any[]>([]);

//   title = '';
//   price = '';

//   ngOnInit() {
//     this.loadProducts();
//   }

//   loadProducts() {
//     this.service.getProducts().subscribe((res: any) => {
//       this.products.set(res);
//     });
//   }

//   addProduct() {
//     const newProduct = {
//       title: this.title,
//       price: Number(this.price),
//       description: 'test product',
//       categoryId: 1,
//       images: ['https://placeimg.com/640/480/any']
//     };

//     this.service.addProduct(newProduct).subscribe(() => {
//       this.loadProducts();
//       this.title = '';
//       this.price = '';
//     });
//   }

//   deleteProduct(id: number) {
//     this.service.deleteProduct(id).subscribe(() => {
//       this.loadProducts();
//     });
//   }
// }