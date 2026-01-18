import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../shared/models';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  template: `
    <div class="hero">
      <div class="container hero-content">
        <h1>Welcome to ngCommerce</h1>
        <p>The best place to find everything you need.</p>
        <a routerLink="/products" class="btn-cta">Shop Now</a>
      </div>
    </div>

    <section class="container mt-4">
      <h2 class="section-title">Featured Products</h2>
      <div class="product-grid" *ngIf="featuredProducts$ | async as products; else loading">
        <app-product-card *ngFor="let product of products" [product]="product"></app-product-card>
      </div>
      <ng-template #loading>
        <p class="text-center">Loading featured products...</p>
      </ng-template>
    </section>
  `,
  styles: [`
    .hero {
      background: linear-gradient(135deg, #007bff 0%, #00d2ff 100%);
      color: white;
      padding: 4rem 0;
      text-align: center;
    }
    .hero h1 {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    .hero p {
      font-size: 1.25rem;
      margin-bottom: 2rem;
    }
    .btn-cta {
      background: white;
      color: #007bff;
      padding: 0.8rem 2rem;
      border-radius: 50px;
      text-decoration: none;
      font-weight: bold;
      transition: transform 0.2s;
      display: inline-block;
    }
    .btn-cta:hover {
      transform: scale(1.05);
    }
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;
    }
  `]
})
export class HomeComponent implements OnInit {
  productService = inject(ProductService);
  featuredProducts$!: Observable<Product[]>;

  ngOnInit() {
    this.featuredProducts$ = this.productService.getFeaturedProducts();
  }
}
