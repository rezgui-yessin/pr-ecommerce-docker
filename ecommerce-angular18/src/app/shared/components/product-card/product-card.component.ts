import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-card transition-all duration-300 overflow-hidden h-full flex flex-col">
      <!-- Image Container -->
      <div class="relative aspect-square overflow-hidden bg-gray-100">
        <img 
          [src]="product.imageUrl" 
          [alt]="product.name" 
          class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          onerror="this.src='https://placehold.co/300x300?text=No+Image'"
        >
        <!-- Badge (Optional - Logic can be added later) -->
        <!-- <div class="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">Sale</div> -->
        
        <!-- Quick Action Overlay -->
        <div class="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center">
            <button 
              (click)="addToCart($event)"
              class="w-full bg-white/95 backdrop-blur-sm text-slate-900 font-semibold py-3 rounded-xl shadow-lg hover:bg-primary-600 hover:text-white transition-all duration-200 flex items-center justify-center transform active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Add to Cart
            </button>
        </div>
      </div>

      <!-- Content -->
      <div class="p-4 flex flex-col flex-grow">
        <div class="mb-2">
           <p class="text-xs text-slate-500 font-medium uppercase tracking-wider">Collection</p>
        </div>
        <h3 class="text-lg font-bold text-slate-900 mb-1 group-hover:text-primary-600 transition-colors line-clamp-2" [routerLink]="['/products', product.id]">
          <a class="focus:outline-none">
            <span aria-hidden="true" class="absolute inset-0 z-0"></span>
            {{ product.name }}
          </a>
        </h3>
        <div class="mt-auto flex items-center justify-between">
          <p class="text-xl font-display font-bold text-slate-900">\${{ product.price | number:'1.2-2' }}</p>
          <div class="flex items-center text-yellow-500 text-sm">
             <svg class="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>
             <span class="ml-1 text-slate-400 font-medium">(4.5)</span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  cartService = inject(CartService);

  addToCart(event: Event) {
    event.stopPropagation(); // Prevent navigation to detail page
    // Logic to open mini-cart or toast notification can go here
    this.cartService.addToCart(this.product);
  }
}
