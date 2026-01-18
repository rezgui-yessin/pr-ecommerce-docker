import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container mt-4">
      <h2 class="section-title">Admin Dashboard</h2>
      <div class="dashboard-grid">
        <a routerLink="/admin/products" class="dashboard-card">
           <h3>Products</h3>
           <p>Manage catalog</p>
        </a>
        <a routerLink="/admin/categories" class="dashboard-card">
           <h3>Categories</h3>
           <p>Manage categories</p>
        </a>
        <a routerLink="/admin/orders" class="dashboard-card">
           <h3>Orders</h3>
           <p>View and process orders</p>
        </a>
        <a routerLink="/admin/users" class="dashboard-card">
           <h3>Users</h3>
           <p>Manage users</p>
        </a>
       </div>
    </div>
  `,
  styles: [`
    .dashboard-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
    }
    .dashboard-card {
      background: #007bff;
      color: white;
      padding: 2rem;
      border-radius: 8px;
      text-decoration: none;
      text-align: center;
      transition: transform 0.2s;
    }
    .dashboard-card:hover { transform: translateY(-5px); background: #0056b3; }
    .dashboard-card h3 { margin: 0; font-size: 1.5rem; }
    .dashboard-card p { margin: 0.5rem 0 0; opacity: 0.8; }
  `]
})
export class AdminDashboardComponent {}
