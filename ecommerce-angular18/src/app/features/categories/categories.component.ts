import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../core/services/common.service';
import { Category } from '../../shared/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mt-4">
      <h2 class="section-title">Shop by Category</h2>
      <div class="categories-grid" *ngIf="categories$ | async as categories; else loading">
        <a *ngFor="let cat of categories" [routerLink]="['/products']" [queryParams]="{category: cat.id}" class="category-card">
          <div class="category-name">{{ cat.name }}</div>
        </a>
      </div>
      <ng-template #loading>Loading categories...</ng-template>
    </div>
  `,
  styles: [`
    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1.5rem;
    }
    .category-card {
      background: white;
      border: 1px solid #eee;
      border-radius: 8px;
      padding: 2rem;
      text-align: center;
      text-decoration: none;
      color: #333;
      transition: transform 0.2s, background 0.2s;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    .category-card:hover {
      transform: translateY(-5px);
      background: #f8f9fa;
      color: #007bff;
    }
    .category-name {
      font-size: 1.25rem;
      font-weight: 600;
    }
  `]
})
export class CategoriesComponent implements OnInit {
  categoryService = inject(CategoryService);
  categories$!: Observable<Category[]>;

  ngOnInit() {
    this.categories$ = this.categoryService.getCategories();
  }
}
