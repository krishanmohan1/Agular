import { ProductService } from './../../../services/product';
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, NgClass } from '@angular/common';

@Component({
  selector: 'app-page-info',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, NgClass],
  templateUrl: './page-info.html',
  styleUrls: ['./page-info.css']
})
export class PageInfo implements OnInit {

  service = inject(ProductService);

  products = signal<any[]>([]);

  title = '';
  price: any = '';
  image = '';
  selectedId: number | null = null;
  isLoading = false;
  isSubmitting = false;
  deletingId: number | null = null;
  notification: { message: string; type: 'success' | 'error' } | null = null;

  get isEditing(): boolean {
    return this.selectedId !== null;
  }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.isLoading = true;
    this.service.getProducts().subscribe({
      next: (res: any) => {
        this.products.set(res);
        this.isLoading = false;
      },
      error: () => {
        this.showNotification('Failed to load products.', 'error');
        this.isLoading = false;
      }
    });
  }

  addProduct() {
    if (!this.title || !this.price) return;
    this.isSubmitting = true;

    const data = {
      title: this.title,
      price: Number(this.price),
      description: 'Demo product',
      categoryId: 2,
      images: [this.image || 'https://picsum.photos/400/300']
    };

    this.service.addProduct(data).subscribe({
      next: () => {
        this.loadProducts();
        this.reset();
        this.showNotification('Product added successfully!', 'success');
        this.isSubmitting = false;
      },
      error: () => {
        this.showNotification('Failed to add product.', 'error');
        this.isSubmitting = false;
      }
    });
  }

  selectProduct(p: any) {
    this.selectedId = p.id;
    this.title = p.title;
    this.price = p.price;
    this.image = p.images?.[0] || '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateProduct() {
    if (!this.selectedId) return;
    this.isSubmitting = true;

    const data = {
      title: this.title,
      price: Number(this.price),
      description: 'Updated product',
      categoryId: 2,
      images: [this.image || 'https://picsum.photos/400/300']
    };

    this.service.updateProduct(this.selectedId, data).subscribe({
      next: () => {
        this.loadProducts();
        this.reset();
        this.showNotification('Product updated successfully!', 'success');
        this.isSubmitting = false;
      },
      error: () => {
        this.showNotification('Failed to update product.', 'error');
        this.isSubmitting = false;
      }
    });
  }

  deleteProduct(id: number) {
    this.deletingId = id;
    this.service.deleteProduct(id).subscribe({
      next: () => {
        this.products.set(this.products().filter(p => p.id !== id));
        this.showNotification('Product deleted.', 'success');
        this.deletingId = null;
        if (this.selectedId === id) this.reset();
      },
      error: () => {
        this.showNotification('Failed to delete product.', 'error');
        this.deletingId = null;
      }
    });
  }

  cancelEdit() {
    this.reset();
  }

  reset() {
    this.title = '';
    this.price = '';
    this.image = '';
    this.selectedId = null;
  }

  showNotification(message: string, type: 'success' | 'error') {
    this.notification = { message, type };
    setTimeout(() => (this.notification = null), 3000);
  }

  getImageUrl(images: string[]): string {
    return images?.[0] || 'https://picsum.photos/400/300';
  }
}