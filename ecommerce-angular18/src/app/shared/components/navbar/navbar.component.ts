import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="container">
        <a routerLink="/" class="brand">ngCommerce</a>
        
        <div class="menu-toggle" (click)="toggleMenu()">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </div>

        <div class="nav-links" [class.active]="isMenuOpen">
          <a routerLink="/home" routerLinkActive="active">Home</a>
          <a routerLink="/products" routerLinkActive="active">Products</a>
          <a routerLink="/categories" routerLinkActive="active">Categories</a>
          
          <ng-container *ngIf="authService.currentUser() as user; else guestLinks">
            <a routerLink="/my-orders" routerLinkActive="active">Orders</a>
            <a *ngIf="user.role === 'ADMIN'" routerLink="/admin/dashboard" routerLinkActive="active">Admin</a>
            <div class="user-menu">
               <span>Hi, {{ user.fullName }}</span>
               <button (click)="logout()" class="btn-logout">Logout</button>
            </div>
          </ng-container>

          <ng-template #guestLinks>
            <a routerLink="/auth/login" routerLinkActive="active">Login</a>
            <a routerLink="/auth/register" routerLinkActive="active" class="btn-primary">Register</a>
          </ng-template>

          <a routerLink="/cart" class="cart-link">
            🛒 <span class="badge" *ngIf="cartService.cartCount() > 0">{{ cartService.cartCount() }}</span>
          </a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
      padding: 1rem 0;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .brand {
      font-size: 1.5rem;
      font-weight: 700;
      color: #333;
      text-decoration: none;
    }
    .nav-links {
      display: flex;
      gap: 1.5rem;
      align-items: center;
    }
    .nav-links a {
      text-decoration: none;
      color: #555;
      font-weight: 500;
      transition: color 0.3s;
    }
    .nav-links a:hover, .nav-links a.active {
      color: #007bff;
    }
    .btn-primary {
      background: #007bff;
      color: white !important;
      padding: 0.5rem 1rem;
      border-radius: 4px;
    }
    .btn-logout {
      background: none;
      border: 1px solid #dc3545;
      color: #dc3545;
      padding: 0.3rem 0.8rem;
      border-radius: 4px;
      cursor: pointer;
      margin-left: 0.5rem;
    }
    .cart-link {
      position: relative;
      font-size: 1.2rem;
    }
    .badge {
      position: absolute;
      top: -8px;
      right: -10px;
      background: #dc3545;
      color: white;
      font-size: 0.75rem;
      padding: 0.1rem 0.4rem;
      border-radius: 10px;
    }
    .menu-toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      cursor: pointer;
    }
    .bar {
      width: 25px;
      height: 3px;
      background: #333;
    }
    @media (max-width: 768px) {
      .menu-toggle { display: flex; }
      .nav-links {
        display: none;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        padding: 1rem;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      }
      .nav-links.active { display: flex; }
    }
  `]
})
export class NavbarComponent {
  authService = inject(AuthService);
  cartService = inject(CartService);
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
    this.authService.logout();
    this.isMenuOpen = false;
  }
}
