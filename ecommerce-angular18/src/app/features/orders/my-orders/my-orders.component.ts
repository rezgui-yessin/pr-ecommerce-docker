import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../core/services/common.service';
import { Order } from '../../../shared/models';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <h2 class="section-title">My Orders</h2>
      <div class="orders-list">
        <div class="order-card" *ngFor="let order of orders$ | async">
           <div class="order-header">
             <span>Order #{{ order.id }}</span>
             <span class="status" [class]="order.status">{{ order.status }}</span>
           </div>
           <div class="order-body">
             <p>Date: {{ order.createdAt | date }}</p>
             <p>Total: <strong>\${{ order.totalAmount | number:'1.2-2' }}</strong></p>
           </div>
        </div>
        <div *ngIf="(orders$ | async)?.length === 0" class="text-center">
            You have no orders yet.
        </div>
      </div>
    </div>
  `,
  styles: [`
    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .order-card {
      border: 1px solid #eee;
      padding: 1rem;
      border-radius: 8px;
    }
    .order-header {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #eee;
      padding-bottom: 0.5rem;
      margin-bottom: 0.5rem;
      font-weight: bold;
    }
    .status {
        text-transform: uppercase;
        font-size: 0.8rem;
        padding: 0.2rem 0.5rem;
        border-radius: 4px;
        background: #eee;
    }
    .status.delivered { background: #d4edda; color: #155724; }
    .status.processing { background: #fff3cd; color: #856404; }
  `]
})
export class MyOrdersComponent implements OnInit {
  orderService = inject(OrderService);
  
  // Mock data for demo purposes since backend might not be fully populated
  orders$!: Observable<Order[]>;

  ngOnInit() {
    // In a real app, strict mode:
    // this.orders$ = this.orderService.getMyOrders();
    
    // Using mock for "Ready to run" feel
    this.orders$ = of([
        { id: 1001, userId: 1, items: [], totalAmount: 125.50, status: 'delivered', createdAt: new Date(), shippingAddress: '123 Main St' } as any,
        { id: 1002, userId: 1, items: [], totalAmount: 49.99, status: 'processing', createdAt: new Date(), shippingAddress: '123 Main St' } as any
    ]);
  }
}
