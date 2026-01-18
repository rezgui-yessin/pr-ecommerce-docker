import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../../core/services/common.service';
import { Category } from '../../../shared/models';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="header">
        <h2>Category Management</h2>
      </div>

       <div class="add-box">
          <input type="text" [(ngModel)]="newCategoryName" placeholder="New Category Name">
          <button class="btn-primary" (click)="addCategory()">Add</button>
       </div>

      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let cat of categories">
            <td>{{ cat.id }}</td>
            <td>{{ cat.name }}</td>
            <td>
              <button class="btn-sm btn-delete" (click)="deleteCategory(cat.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .header { margin-bottom: 1rem; }
    .add-box { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
    .add-box input { padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; }
    .table { width: 100%; border-collapse: collapse; }
    .table th, .table td { padding: 0.8rem; border-bottom: 1px solid #eee; text-align: left; }
    .btn-primary { background: #007bff; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; }
    .btn-sm { padding: 0.2rem 0.5rem; font-size: 0.8rem; border: none; border-radius: 4px; cursor: pointer; }
    .btn-delete { background: #dc3545; color: white; }
  `]
})
export class AdminCategoriesComponent implements OnInit {
  categoryService = inject(CategoryService);
  categories: Category[] = [];
  newCategoryName = '';

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.categoryService.getCategories().subscribe(data => this.categories = data);
  }

  addCategory() {
    if (this.newCategoryName.trim()) {
      this.categoryService.createCategory({ name: this.newCategoryName } as any).subscribe(() => {
        this.newCategoryName = '';
        this.loadData();
      });
    }
  }

  deleteCategory(id: number) {
    if(confirm('Are you sure?')) {
        this.categoryService.deleteCategory(id).subscribe(() => this.loadData());
    }
  }
}
