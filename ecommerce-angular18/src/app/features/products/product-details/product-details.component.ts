import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../shared/models';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="bg-white min-h-screen py-12" *ngIf="product(); else loading">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav class="mb-8 text-sm">
          <ol class="list-none p-0 inline-flex font-medium text-slate-500">
            <li class="flex items-center">
              <a routerLink="/" class="hover:text-primary-600 transition-colors">Home</a>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li class="flex items-center">
              <a routerLink="/products" class="hover:text-primary-600 transition-colors">Products</a>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mx-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li class="text-primary-600 truncate max-w-[200px]">{{ product()?.name }}</li>
          </ol>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <!-- Image Gallery (Simplified for now with one main image) -->
          <div class="space-y-4">
             <div class="aspect-square bg-gray-100 rounded-2xl overflow-hidden shadow-sm">
               <img 
                 [src]="product()?.imageUrl" 
                 [alt]="product()?.name" 
                 class="w-full h-full object-cover"
                 onerror="this.src='https://placehold.co/600x600?text=No+Image'"
               >
             </div>
             <!-- Thumbnails placeholder -->
             <div class="grid grid-cols-4 gap-4">
               <div *ngFor="let i of [1,2,3,4]" class="aspect-square bg-gray-50 rounded-lg cursor-pointer hover:ring-2 hover:ring-primary-500 transition-all opacity-60 hover:opacity-100">
                  <img [src]="product()?.imageUrl" class="w-full h-full object-cover rounded-lg">
               </div>
             </div>
          </div>
          
          <!-- Product Info -->
          <div class="flex flex-col">
            <h1 class="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">{{ product()?.name }}</h1>
            
            <div class="flex items-center mb-6">
               <div class="flex text-yellow-400">
                 <svg *ngFor="let i of [1,2,3,4,5]" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                 </svg>
               </div>
               <span class="ml-2 text-slate-500 font-medium">(128 reviews)</span>
            </div>

            <p class="text-4xl font-display font-bold text-primary-600 mb-6">\${{ product()?.price | number:'1.2-2' }}</p>

            <div class="prose text-slate-600 mb-8 leading-relaxed">
              <p>{{ product()?.description }}</p>
            </div>
            
            <div class="border-t border-b border-gray-100 py-6 mb-8">
               <div class="flex items-center justify-between mb-4">
                  <span class="font-bold text-slate-900">Availability:</span>
                  <span class="text-green-600 font-medium bg-green-50 px-3 py-1 rounded-full text-sm">
                    {{ (product()?.stock || 0) > 0 ? 'In Stock' : 'Out of Stock' }} ({{ product()?.stock }})
                  </span>
               </div>
            </div>
            
            <div class="mt-auto space-y-4">
              <div class="flex items-center space-x-4">
                 <div class="flex items-center border border-gray-300 rounded-lg">
                    <button (click)="quantity.set(quantity() - 1)" [disabled]="quantity() <= 1" class="px-4 py-3 text-slate-600 hover:bg-gray-50 rounded-l-lg disabled:opacity-50">-</button>
                    <span class="px-4 font-bold text-slate-900 min-w-[3rem] text-center">{{ quantity() }}</span>
                    <button (click)="quantity.set(quantity() + 1)" class="px-4 py-3 text-slate-600 hover:bg-gray-50 rounded-r-lg">+</button>
                 </div>
                 <button 
                  class="flex-1 btn-primary py-3 text-lg shadow-xl shadow-primary-600/20" 
                  (click)="addToCart()"
                  [disabled]="(product()?.stock || 0) === 0"
                 >
                    Add to Cart
                 </button>
              </div>
              <p class="text-center text-xs text-slate-400">Free shipping on orders over $100. 30-day return policy.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ng-template #loading>
      <div class="min-h-screen flex items-center justify-center bg-white">
         <div class="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    </ng-template>
  `
})
export class ProductDetailsComponent implements OnInit {
  @Input() id!: string; 
  
  productService = inject(ProductService);
  cartService = inject(CartService);
  
  product = signal<Product | undefined>(undefined);
  quantity = signal(1);

  ngOnInit() {
    if (this.id) {
        this.productService.getProduct(Number(this.id)).subscribe(p => {
             this.product.set(p);
        });
    }
  }

  addToCart() {
    const p = this.product();
    if (p) {
        this.cartService.addToCart(p, this.quantity());
    }
  }
}
