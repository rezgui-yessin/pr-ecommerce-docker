import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container text-center mt-4">
      <div class="success-icon">✓</div>
      <h2>Order Placed Successfully!</h2>
      <p>Thank you for your purchase. You will receive an email confirmation shortly.</p>
      <a routerLink="/my-orders" class="btn-primary">View My Orders</a>
      <a routerLink="/" class="btn-link">Continue Shopping</a>
    </div>
  `,
  styles: [`
    .success-icon {
      font-size: 4rem;
      color: #28a745;
      margin-bottom: 1rem;
    }
    .btn-primary {
      display: inline-block;
      background: #007bff;
      color: white;
      padding: 0.8rem 2rem;
      border-radius: 4px;
      text-decoration: none;
      margin: 1rem;
    }
    .btn-link {
        display: block;
        color: #007bff;
        text-decoration: none;
        margin-top: 1rem;
    }
  `]
})
export class OrderConfirmationComponent {}
