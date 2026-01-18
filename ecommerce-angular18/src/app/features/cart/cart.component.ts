import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mt-4">
      <h2 class="section-title">Shopping Cart</h2>

      <div *ngIf="cartService.cartItems().length > 0; else emptyCart" class="cart-container">
        <div class="cart-items">
          <div class="cart-item" *ngFor="let item of cartService.cartItems()">
            <img [src]="item.imageUrl" [alt]="item.productName" class="item-img">
            <div class="item-details">
              <h3>{{ item.productName }}</h3>
              <p class="price">\${{ item.price | number:'1.2-2' }}</p>
            </div>
            <div class="item-quantity">
              <button (click)="updateQuantity(item.productId, item.quantity - 1)" [disabled]="item.quantity <= 1">-</button>
              <span>{{ item.quantity }}</span>
              <button (click)="updateQuantity(item.productId, item.quantity + 1)">+</button>
            </div>
            <div class="item-total">
              \${{ (item.price * item.quantity) | number:'1.2-2' }}
            </div>
            <button class="btn-remove" (click)="removeItem(item.productId)">×</button>
          </div>
        </div>

        <div class="cart-summary">
          <h3>Summary</h3>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>\${{ cartService.cartTotal() | number:'1.2-2' }}</span>
          </div>
          <div class="summary-row total">
            <span>Total</span>
            <span>\${{ cartService.cartTotal() | number:'1.2-2' }}</span>
          </div>
          <a routerLink="/checkout" class="btn-checkout">Proceed to Checkout</a>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="text-center empty-cart">
            <p>Your cart is empty.</p>
            <a routerLink="/products" class="btn-shop">Start Shopping</a>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .cart-container {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
    }
    .cart-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      border-bottom: 1px solid #eee;
      padding: 1rem 0;
    }
    .item-img {
      width: 80px;
      height: 80px;
      object-fit: cover;
      border-radius: 4px;
    }
    .item-details { flex: 1; }
    .item-details h3 { margin: 0 0 0.5rem; font-size: 1.1rem; }
    .item-quantity {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .item-quantity button {
      width: 25px;
      height: 25px;
      border: 1px solid #ddd;
      background: #f8f9fa;
      cursor: pointer;
    }
    .btn-remove {
      background: none;
      border: none;
      color: #dc3545;
      font-size: 1.5rem;
      cursor: pointer;
    }
    .cart-summary {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      height: fit-content;
    }
    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
    }
    .total {
       font-weight: bold;
       font-size: 1.2rem;
       border-top: 1px solid #ddd;
       padding-top: 1rem;
    }
    .btn-checkout {
      display: block;
      width: 100%;
      padding: 1rem;
      background: #28a745;
      color: white;
      text-align: center;
      text-decoration: none;
      border-radius: 4px;
      font-weight: bold;
      margin-top: 1rem;
    }
    .empty-cart { padding: 4rem 0; }
    .btn-shop {
        display: inline-block;
        margin-top: 1rem;
        padding: 0.8rem 2rem;
        background: #007bff;
        color: white;
        text-decoration: none;
        border-radius: 4px;
    }
    @media(max-width: 768px) {
      .cart-container { grid-template-columns: 1fr; }
    }
  `]
})
export class CartComponent {
  cartService = inject(CartService);

  updateQuantity(id: number, qty: number) {
    this.cartService.updateQuantity(id, qty);
  }

  removeItem(id: number) {
    this.cartService.removeFromCart(id);
  }
}
