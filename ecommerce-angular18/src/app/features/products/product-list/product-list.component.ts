import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CategoryService } from '../../../core/services/common.service';
import { Product, Category } from '../../../shared/models';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';
import { Observable, combineLatest, map, BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  template: `
    <div class="bg-gray-50 min-h-screen pb-12">
      <!-- Header -->
      <div class="bg-white border-b border-slate-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 class="text-3xl font-display font-bold text-slate-900">All Products</h1>
          <p class="text-slate-500 mt-2">Explore our premium collection of electronics and accessories.</p>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div class="flex flex-col lg:flex-row gap-8">
          
          <!-- Sidebar Filters -->
          <aside class="w-full lg:w-64 flex-shrink-0">
             <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-6 sticky top-24">
                <div class="mb-8">
                  <h3 class="font-bold text-slate-900 mb-4 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Search
                  </h3>
                  <input 
                    type="text" 
                    [(ngModel)]="searchTerm" 
                    (ngModelChange)="onSearch()" 
                    placeholder="Search products..." 
                    class="input-field bg-gray-50 text-sm"
                  >
                </div>

                <div>
                   <h3 class="font-bold text-slate-900 mb-4 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                    Categories
                  </h3>
                   <div class="space-y-2">
                      <button 
                        (click)="filterCategory(null)"
                        [class.text-primary-600]="selectedCategory === null"
                        [class.font-semibold]="selectedCategory === null"
                        [class.bg-primary-50]="selectedCategory === null"
                        class="w-full text-left px-3 py-2 rounded-lg text-slate-600 hover:bg-gray-50 hover:text-primary-600 transition-colors flex items-center justify-between group"
                      >
                        All Categories
                        <span *ngIf="selectedCategory === null" class="w-1.5 h-1.5 rounded-full bg-primary-600"></span>
                      </button>
                      
                      <button 
                        *ngFor="let cat of categories$ | async" 
                        (click)="filterCategory(cat.id)"
                        [class.text-primary-600]="selectedCategory === cat.id"
                        [class.font-semibold]="selectedCategory === cat.id"
                        [class.bg-primary-50]="selectedCategory === cat.id"
                        class="w-full text-left px-3 py-2 rounded-lg text-slate-600 hover:bg-gray-50 hover:text-primary-600 transition-colors flex items-center justify-between group"
                      >
                        {{ cat.name }}
                        <span *ngIf="selectedCategory === cat.id" class="w-1.5 h-1.5 rounded-full bg-primary-600"></span>
                      </button>
                   </div>
                </div>
             </div>
          </aside>

          <!-- Product Grid -->
          <div class="flex-1">
             <div class="mb-6 flex items-center justify-between">
                <p class="text-slate-500 text-sm">Showing results</p>
                <!-- Sort Dropdown placeholder could go here -->
             </div>

             <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" *ngIf="filteredProducts$ | async as products">
                <app-product-card *ngFor="let product of products" [product]="product"></app-product-card>
                
                <div *ngIf="products.length === 0" class="col-span-full py-12 text-center">
                   <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                   </div>
                   <h3 class="text-lg font-bold text-slate-900">No products found</h3>
                   <p class="text-slate-500 mt-2">Try adjusting your search or filters.</p>
                   <button (click)="resetFilters()" class="mt-4 text-primary-600 font-medium hover:underline">Clear all filters</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  `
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

  resetFilters() {
    this.searchTerm = '';
    this.selectedCategory = null;
    this.searchSubject.next('');
    this.categorySubject.next(null);
  }
}
