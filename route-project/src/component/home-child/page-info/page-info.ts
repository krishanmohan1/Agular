import { ProductService, Product } from './../../../services/product';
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

  products = signal<Product[]>([]);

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
      next: (res) => {
        this.products.set(res || []);
        this.isLoading = false;
      },
      error: () => {
        this.showNotification('Failed to load products', 'error');
        this.isLoading = false;
      }
    });
  }

  submit() {
    if (!this.title.trim() || !this.price || this.price <= 0) {
      this.showNotification('Enter valid data', 'error');
      return;
    }

    this.isSubmitting = true;

    const data: Product = {
      title: this.title,
      price: Number(this.price),
      description: 'Product from dashboard',
      categoryId: 1,
      images: [this.image || 'https://picsum.photos/400/300']
    };

    const req = this.isEditing
      ? this.service.updateProduct(this.selectedId!, data)
      : this.service.addProduct(data);

    req.subscribe({
      next: () => {
        this.loadProducts();
        this.reset();
        this.showNotification(this.isEditing ? 'Updated!' : 'Added!', 'success');
      },
      error: () => this.showNotification('Operation failed', 'error'),
      complete: () => (this.isSubmitting = false)
    });
  }

  selectProduct(p: Product) {
    this.selectedId = p.id!;
    this.title = p.title;
    this.price = p.price;
    this.image = p.images?.[0] || '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteProduct(id: number) {
    this.deletingId = id;

    this.service.deleteProduct(id).subscribe({
      next: () => {
        this.products.set(this.products().filter(p => p.id !== id));
        this.showNotification('Deleted!', 'success');
        this.deletingId = null;
      },
      error: () => {
        this.showNotification('Delete failed', 'error');
        this.deletingId = null;
      }
    });
  }

  reset() {
    this.title = '';
    this.price = '';
    this.image = '';
    this.selectedId = null;
  }

  cancelEdit() {
    this.reset();
  }

  showNotification(message: string, type: 'success' | 'error') {
    this.notification = { message, type };
    setTimeout(() => (this.notification = null), 2500);
  }

  getImage(images: any): string {

  const fallback = 'https://picsum.photos/400/300';

  if (!images) return fallback;

  let url: any = images;

  // if array → take first element
  if (Array.isArray(images)) {
    url = images[0];
  }

  // if still array inside string → parse
  if (typeof url === 'string') {
    try {
      if (url.startsWith('[')) {
        const parsed = JSON.parse(url);
        url = Array.isArray(parsed) ? parsed[0] : parsed;
      }
    } catch {}
  }

  // final validation
  if (typeof url === 'string' && url.startsWith('http')) {
    return url;
  }

  return fallback;
}

onImgError(event: any) {
  event.target.src = 'https://picsum.photos/400/300';
}

}