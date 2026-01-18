import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <h2 class="section-title">My Profile</h2>
      <div class="profile-card" *ngIf="authService.currentUser() as user">
        <div class="profile-row">
           <label>Name:</label>
           <span>{{ user.fullName }}</span>
        </div>
        <div class="profile-row">
           <label>Email:</label>
           <span>{{ user.email }}</span>
        </div>
        <div class="profile-row">
           <label>Role:</label>
           <span>{{ user.role }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-card {
      max-width: 500px;
      margin: 0 auto;
      background: white;
      padding: 2rem;
      border: 1px solid #eee;
      border-radius: 8px;
    }
    .profile-row {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #f5f5f5;
      padding: 1rem 0;
    }
    .profile-row:last-child { border-bottom: none; }
    label { font-weight: bold; color: #555; }
  `]
})
export class ProfileComponent {
  authService = inject(AuthService);
}
