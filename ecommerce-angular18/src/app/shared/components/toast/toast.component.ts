import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-24 right-4 z-[100] flex flex-col gap-2">
      <div 
        *ngFor="let toast of toastService.toasts$ | async"
        class="min-w-[300px] p-4 rounded-lg shadow-lg text-white transform transition-all duration-300 animate-slide-in flex items-center justify-between"
        [ngClass]="{
          'bg-green-500': toast.type === 'success',
          'bg-red-500': toast.type === 'error',
          'bg-blue-500': toast.type === 'info'
        }"
      >
        <div class="flex items-center">
            <span class="mr-2" *ngIf="toast.type === 'success'">✓</span>
            <span class="mr-2" *ngIf="toast.type === 'error'">✕</span>
            <span class="mr-2" *ngIf="toast.type === 'info'">ℹ</span>
            <span class="font-medium">{{ toast.message }}</span>
        </div>
        <button (click)="toastService.remove(toast.id)" class="ml-4 text-white hover:text-gray-200">
           ✕
        </button>
      </div>
    </div>
  `,
  styles: [`
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(100%); }
      to { opacity: 1; transform: translateX(0); }
    }
    .animate-slide-in {
      animation: slideIn 0.3s ease-out forwards;
    }
  `]
})
export class ToastComponent {
  toastService = inject(ToastService);
}
