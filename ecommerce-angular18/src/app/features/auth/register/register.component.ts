import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AuthLayoutComponent } from '../auth-layout.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AuthLayoutComponent],
  template: `
    <app-auth-layout 
      title="Create Account" 
      subtitle="Start your 30-day free trial today"
    >
      <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-6">
        <!-- Full Name Input -->
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input 
            type="text" 
            formControlName="fullName" 
            class="input-field"
            [class.border-red-500]="registerForm.get('fullName')?.touched && registerForm.get('fullName')?.invalid"
            placeholder="John Doe"
          >
          <div *ngIf="registerForm.get('fullName')?.touched && registerForm.get('fullName')?.invalid" class="text-red-500 text-xs mt-1">
            Name is required.
          </div>
        </div>

        <!-- Email Input -->
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
          <input 
            type="email" 
            formControlName="email" 
            class="input-field"
            [class.border-red-500]="registerForm.get('email')?.touched && registerForm.get('email')?.invalid"
            placeholder="john@example.com"
          >
          <div *ngIf="registerForm.get('email')?.touched && registerForm.get('email')?.invalid" class="text-red-500 text-xs mt-1">
            Valid email is required.
          </div>
        </div>

        <!-- Password Input -->
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Password</label>
          <input 
            type="password" 
            formControlName="password" 
            class="input-field"
            [class.border-red-500]="registerForm.get('password')?.touched && registerForm.get('password')?.invalid"
            placeholder="Min. 6 characters"
          >
          <div *ngIf="registerForm.get('password')?.touched && registerForm.get('password')?.invalid" class="text-red-500 text-xs mt-1">
            Password must be at least 6 characters.
          </div>
        </div>

        <!-- Submit Button -->
        <button 
          type="submit" 
          [disabled]="registerForm.invalid || isLoading" 
          class="w-full btn-primary flex justify-center items-center py-3"
        >
          <span *ngIf="!isLoading">Create Account</span>
          <span *ngIf="isLoading" class="flex items-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Creating...
          </span>
        </button>

        <!-- Error Message -->
        <div *ngIf="error" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center">
          {{ error }}
        </div>

        <!-- Login Link -->
        <div class="text-center text-sm text-slate-600">
          Already have an account? 
          <a routerLink="/auth/login" class="font-bold text-primary-600 hover:text-primary-500 transition-colors">
            Sign in
          </a>
        </div>
      </form>
    </app-auth-layout>
  `
})
export class RegisterComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);

  registerForm = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  isLoading = false;
  error = '';

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.authService.register(this.registerForm.value).subscribe({
        next: () => {
          this.router.navigate(['/auth/login']);
        },
        error: (err) => {
          this.error = 'Registration failed. Try again.';
          this.isLoading = false;
        }
      });
    }
  }
}
