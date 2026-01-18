import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/common.service';
import { Product, Category } from '../../../shared/models';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { Observable, combineLatest, map, startWith, BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  template: `
    <div class="container mt-4">
      <div class="filters">
        <input type="text" [(ngModel)]="searchTerm" (ngModelChange)="onSearch()" placeholder="Search products..." class="form-control mb-4">
        
        <div class="categories mb-4">
          <button 
            [class.active]="selectedCategory === null"
            (click)="filterCategory(null)" 
            class="btn-category">All</button>
          <button 
            *ngFor="let cat of categories$ | async" 
            [class.active]="selectedCategory === cat.id"
            (click)="filterCategory(cat.id)" 
            class="btn-category">{{ cat.name }}</button>
        </div>
      </div>

      <div class="product-grid" *ngIf="filteredProducts$ | async as products">
        <app-product-card *ngFor="let product of products" [product]="product"></app-product-card>
        <div *ngIf="products.length === 0" class="no-results">
          No products found.
        </div>
      </div>
    </div>
  `,
  styles: [`
    .filters {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .form-control {
      padding: 0.8rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      width: 100%;
      max-width: 400px;
    }
    .categories {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .btn-category {
      background: white;
      border: 1px solid #ddd;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-category:hover, .btn-category.active {
      background: #007bff;
      color: white;
      border-color: #007bff;
    }
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 2rem;
    }
    .no-results {
      grid-column: 1 / -1;
      text-align: center;
      padding: 2rem;
      color: #777;
    }
  `]
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  products$!: Observable<Product[]>;
  categories$!: Observable<Category[]>;
  filteredProducts$!: Observable<Product[]>;

  searchTerm = '';
  selectedCategory: number | null = null;
  
  private searchSubject = new BehaviorSubject<string>('');
  private categorySubject = new BehaviorSubject<number | null>(null);

  ngOnInit() {
    this.products$ = this.productService.getProducts();
    this.categories$ = this.categoryService.getCategories();

    this.filteredProducts$ = combineLatest([
      this.products$,
      this.searchSubject,
      this.categorySubject
    ]).pipe(
      map(([products, search, categoryId]) => {
        return products.filter(product => {
          const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
          const matchesCategory = categoryId === null || product.categoryId === categoryId;
          return matchesSearch && matchesCategory;
        });
      })
    );
  }

  onSearch() {
    this.searchSubject.next(this.searchTerm);
  }

  filterCategory(id: number | null) {
    this.selectedCategory = id;
    this.categorySubject.next(id);
  }
}
