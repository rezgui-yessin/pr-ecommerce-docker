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
    <div class="container mt-4" *ngIf="product(); else loading">
      <div class="product-details">
        <div class="image-gallery">
          <img [src]="product()?.imageUrl" [alt]="product()?.name" class="main-image">
        </div>
        
        <div class="info">
          <h1>{{ product()?.name }}</h1>
          <p class="price">\${{ product()?.price | number:'1.2-2' }}</p>
          <p class="description">{{ product()?.description }}</p>
          
          <div class="actions">
            <div class="quantity-controls">
                <button (click)="quantity.set(quantity() - 1)" [disabled]="quantity() <= 1">-</button>
                <span>{{ quantity() }}</span>
                <button (click)="quantity.set(quantity() + 1)">+</button>
            </div>
            <button class="btn-add" (click)="addToCart()">Add to Cart</button>
          </div>
          
          <div class="meta">
             <p>Stock: {{ product()?.stock }}</p>
          </div>
          
           <a routerLink="/products" class="back-link">← Back to Products</a>
        </div>
      </div>
    </div>
    <ng-template #loading>
      <div class="container mt-4 text-center">Loading...</div>
    </ng-template>
  `,
  styles: [`
    .product-details {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
    }
    .main-image {
      width: 100%;
      border-radius: 8px;
    }
    .price {
      font-size: 2rem;
      color: #28a745;
      font-weight: 700;
      margin: 1rem 0;
    }
    .description {
      line-height: 1.6;
      color: #555;
    }
    .actions {
      display: flex;
      gap: 1rem;
      margin: 2rem 0;
    }
    .quantity-controls {
      display: flex;
      align-items: center;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .quantity-controls button {
      background: #f8f9fa;
      border: none;
      padding: 0.5rem 1rem;
      cursor: pointer;
    }
    .quantity-controls span {
      padding: 0 1rem;
      font-weight: bold;
    }
    .btn-add {
      background: #007bff;
      color: white;
      border: none;
      padding: 0.8rem 2rem;
      border-radius: 4px;
      font-weight: bold;
      cursor: pointer;
    }
    .btn-add:hover {
      background: #0056b3;
    }
    .back-link {
        display: inline-block;
        margin-top: 1rem;
        color: #666;
        text-decoration: none;
    }
    @media(max-width: 768px) {
      .product-details { grid-template-columns: 1fr; }
    }
  `]
})
export class ProductDetailsComponent implements OnInit {
  // Using Input Binding with Router in Angular 18 (requires withComponentInputBinding in app config)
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
