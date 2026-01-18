import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../core/services/common.service';
import { Order } from '../../../shared/models';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <h2 class="section-title">Order Management</h2>
      
      <table class="table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer ID</th>
            <th>Total</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let order of orders">
            <td>{{ order.id }}</td>
            <td>{{ order.userId }}</td>
            <td>\${{ order.totalAmount }}</td>
            <td>
                <span class="status-badge" [class]="order.status">{{ order.status }}</span>
            </td>
            <td>{{ order.createdAt | date:'short' }}</td>
            <td>
              <select (change)="updateStatus(order, $event)">
                <option [selected]="order.status === 'pending'" value="pending">Pending</option>
                <option [selected]="order.status === 'processing'" value="processing">Processing</option>
                <option [selected]="order.status === 'shipped'" value="shipped">Shipped</option>
                <option [selected]="order.status === 'delivered'" value="delivered">Delivered</option>
                <option [selected]="order.status === 'cancelled'" value="cancelled">Cancelled</option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .table { width: 100%; border-collapse: collapse; }
    .table th, .table td { padding: 0.8rem; border-bottom: 1px solid #eee; text-align: left; }
    select { padding: 0.3rem; border-radius: 4px; border: 1px solid #ddd; }
    .status-badge { padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.8rem; text-transform: uppercase; }
    .status-badge.pending { background: #ffeeba; color: #856404; }
    .status-badge.processing { background: #b8daff; color: #004085; }
    .status-badge.shipped { background: #c3e6cb; color: #155724; }
    .status-badge.delivered { background: #d4edda; color: #155724; }
    .status-badge.cancelled { background: #f8d7da; color: #721c24; }
  `]
})
export class AdminOrdersComponent implements OnInit {
  orderService = inject(OrderService);
  orders: Order[] = [];

  ngOnInit() {
    this.orderService.getAllOrders().subscribe(data => this.orders = data);
  }

  updateStatus(order: Order, event: Event) {
    const newStatus = (event.target as HTMLSelectElement).value;
    // In real app, call service to update status
    order.status = newStatus as any;
    alert(`Order #${order.id} status updated to ${newStatus}`);
  }
}
