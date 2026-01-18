import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/common.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mt-4">
      <h2 class="section-title">Checkout</h2>
      
      <div class="checkout-layout">
        <div class="shipping-form">
           <h3>Shipping Information</h3>
           <form [formGroup]="checkoutForm" (ngSubmit)="placeOrder()">
              <div class="form-group">
                 <label>Full Name</label>
                 <input type="text" formControlName="fullName" class="form-control">
              </div>
              <div class="form-group">
                 <label>Address</label>
                 <input type="text" formControlName="address" class="form-control">
              </div>
              <div class="form-group">
                 <label>City</label>
                 <input type="text" formControlName="city" class="form-control">
              </div>
              <div class="form-group">
                 <label>Zip Code</label>
                 <input type="text" formControlName="zipCode" class="form-control">
              </div>
              
              <button type="submit" [disabled]="checkoutForm.invalid || isProcessing" class="btn-place-order">
                {{ isProcessing ? 'Processing...' : 'Place Order' }}
              </button>
           </form>
        </div>

        <div class="order-summary">
           <h3>Order Summary</h3>
           <div class="summary-item" *ngFor="let item of cartService.cartItems()">
              <span>{{ item.productName }} x {{ item.quantity }}</span>
              <span>\${{ (item.price * item.quantity) | number:'1.2-2' }}</span>
           </div>
           <div class="total-line">
              <strong>Total</strong>
              <strong>\${{ cartService.cartTotal() | number:'1.2-2' }}</strong>
           </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .checkout-layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
    }
    .form-group { margin-bottom: 1rem; }
    .form-control {
      width: 100%;
      padding: 0.8rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .order-summary {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      height: fit-content;
    }
    .summary-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
    }
    .total-line {
      border-top: 1px solid #ddd;
      padding-top: 1rem;
      margin-top: 1rem;
      display: flex;
      justify-content: space-between;
      font-size: 1.2rem;
    }
    .btn-place-order {
      width: 100%;
      padding: 1rem;
      background: #28a745;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1.1rem;
      font-weight: bold;
      cursor: pointer;
      margin-top: 1rem;
    }
    .btn-place-order:disabled { background: #ccc; }
    @media(max-width: 768px) {
       .checkout-layout { grid-template-columns: 1fr; }
    }
  `]
})
export class CheckoutComponent {
  fb = inject(FormBuilder);
  cartService = inject(CartService);
  orderService = inject(OrderService);
  router = inject(Router);

  checkoutForm = this.fb.group({
    fullName: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    zipCode: ['', Validators.required]
  });

  isProcessing = false;

  placeOrder() {
    if (this.checkoutForm.valid) {
      this.isProcessing = true;
      // Simulate API call
      setTimeout(() => {
        this.cartService.clearCart();
        this.router.navigate(['/orders/confirmation']);
      }, 1500);
    }
  }
}
