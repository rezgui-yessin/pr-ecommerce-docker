import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="card">
      <img [src]="product.imageUrl" [alt]="product.name" class="card-img" onerror="this.src='https://placehold.co/300x200?text=No+Image'">
      <div class="card-body">
        <h3 class="card-title" [routerLink]="['/products', product.id]">{{ product.name }}</h3>
        <p class="card-price">\${{ product.price | number:'1.2-2' }}</p>
        <button class="btn-add" (click)="addToCart($event)">Add to Cart</button>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid #eee;
      border-radius: 8px;
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
      background: white;
    }
    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 15px rgba(0,0,0,0.1);
    }
    .card-img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      cursor: pointer;
    }
    .card-body {
      padding: 1rem;
    }
    .card-title {
      font-size: 1.1rem;
      margin: 0 0 0.5rem;
      cursor: pointer;
    }
    .card-title:hover {
      color: #007bff;
    }
    .card-price {
      font-size: 1.25rem;
      font-weight: 700;
      color: #28a745;
      margin-bottom: 1rem;
    }
    .btn-add {
      width: 100%;
      padding: 0.5rem;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background 0.2s;
    }
    .btn-add:hover {
      background: #0056b3;
    }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  
  cartService = inject(CartService);

  addToCart(event: Event) {
    event.stopPropagation();
    this.cartService.addToCart(this.product);
  }
}
