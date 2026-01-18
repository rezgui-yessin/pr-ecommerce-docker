import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '../../../core/config/api.config';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <h2 class="section-title">User Management</h2>
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <!-- Mock data directly here for simplicity if service not fully implemented for getAllUsers -->
          <tr>
            <td>1</td>
            <td>John Doe</td>
            <td>john&#64;example.com</td>
            <td>USER</td>
            <td><button class="btn-sm btn-delete">Delete</button></td>
          </tr>
          <tr>
            <td>2</td>
            <td>Admin User</td>
            <td>admin&#64;example.com</td>
            <td>ADMIN</td>
            <td><button class="btn-sm btn-delete">Delete</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .table { width: 100%; border-collapse: collapse; }
    .table th, .table td { padding: 0.8rem; border-bottom: 1px solid #eee; text-align: left; }
    .btn-delete { background: #dc3545; color: white; border: none; border-radius: 4px; padding: 0.2rem 0.5rem; cursor: pointer; }
  `]
})
export class AdminUsersComponent {
  // Would typically use a UserService here
}
