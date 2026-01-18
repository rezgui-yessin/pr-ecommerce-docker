import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/common.service';
import { Product, Category } from '../../../shared/models';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mt-4">
      <div class="header">
        <h2>Product Management</h2>
        <button class="btn-primary" (click)="openModal()">+ Add Product</button>
      </div>

      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let product of products">
            <td>{{ product.id }}</td>
             <td><img [src]="product.imageUrl" class="thumb"></td>
            <td>{{ product.name }}</td>
            <td>\${{ product.price }}</td>
            <td>{{ product.stock }}</td>
            <td>
              <button class="btn-sm btn-edit" (click)="editProduct(product)">Edit</button>
              <button class="btn-sm btn-delete" (click)="deleteProduct(product.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Simple Modal Implementation for speed -->
      <div class="modal" *ngIf="showModal">
        <div class="modal-content">
          <h3>{{ isEditing ? 'Edit Product' : 'Add Product' }}</h3>
          <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
            <div class="form-group">
               <label>Name</label>
               <input type="text" formControlName="name">
            </div>
            <div class="form-group">
               <label>Description</label>
               <textarea formControlName="description"></textarea>
            </div>
             <div class="form-group">
               <label>Price</label>
               <input type="number" formControlName="price">
            </div>
            <div class="form-group">
               <label>Image URL</label>
               <input type="text" formControlName="imageUrl">
            </div>
             <div class="form-group">
               <label>Stock</label>
               <input type="number" formControlName="stock">
            </div>
             <div class="form-group">
               <label>Category</label>
               <select formControlName="categoryId">
                 <option *ngFor="let cat of categories" [value]="cat.id">{{ cat.name }}</option>
               </select>
            </div>
            <div class="actions">
               <button type="button" class="btn-secondary" (click)="closeModal()">Cancel</button>
               <button type="submit" class="btn-primary" [disabled]="productForm.invalid">Save</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .table { width: 100%; border-collapse: collapse; }
    .table th, .table td { padding: 0.8rem; border-bottom: 1px solid #eee; text-align: left; }
    .thumb { width: 40px; height: 40px; object-fit: cover; }
    .btn-primary { background: #007bff; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; }
    .btn-secondary { background: #6c757d; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; margin-right: 0.5rem; }
    .btn-sm { padding: 0.2rem 0.5rem; font-size: 0.8rem; margin-right: 0.5rem; border: none; border-radius: 4px; cursor: pointer; }
    .btn-edit { background: #ffc107; }
    .btn-delete { background: #dc3545; color: white; }
    
    .modal {
       position: fixed; top: 0; left: 0; width: 100%; height: 100%;
       background: rgba(0,0,0,0.5); display: flex; justify-content: center; align-items: center; z-index: 1000;
    }
    .modal-content {
       background: white; padding: 2rem; border-radius: 8px; width: 90%; max-width: 500px;
    }
    .form-group { margin-bottom: 1rem; }
    .form-group input, .form-group textarea, .form-group select {
       width: 100%; padding: 0.5rem; margin-top: 0.5rem; border: 1px solid #ddd; border-radius: 4px;
    }
    .actions { text-align: right; margin-top: 1rem; }
  `]
})
export class AdminProductsComponent implements OnInit {
  productService = inject(ProductService);
  categoryService = inject(CategoryService);
  fb = inject(FormBuilder);

  products: Product[] = [];
  categories: Category[] = [];
  showModal = false;
  isEditing = false;
  currentId: number | null = null;

  productForm = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    imageUrl: ['', Validators.required],
    stock: [0, [Validators.required, Validators.min(0)]],
    categoryId: [0, Validators.required]
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.productService.getProducts().subscribe(data => this.products = data);
    this.categoryService.getCategories().subscribe(data => this.categories = data);
  }

  openModal() {
    this.isEditing = false;
    this.productForm.reset();
    this.showModal = true;
  }

  editProduct(product: Product) {
    this.isEditing = true;
    this.currentId = product.id;
    this.productForm.patchValue(product as any);
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  deleteProduct(id: number) {
    if(confirm('Are you sure?')) {
       this.productService.deleteProduct(id).subscribe(() => this.loadData());
    }
  }

  onSubmit() {
    if (this.productForm.valid) {
      const val = this.productForm.value;
      if (this.isEditing && this.currentId) {
        this.productService.updateProduct(this.currentId, val as any).subscribe(() => {
          this.closeModal();
          this.loadData();
        });
      } else {
        this.productService.createProduct(val as any).subscribe(() => {
          this.closeModal();
          this.loadData();
        });
      }
    }
  }
}
