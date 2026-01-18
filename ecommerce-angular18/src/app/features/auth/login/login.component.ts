import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AuthLayoutComponent } from '../auth-layout.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AuthLayoutComponent],
  template: `
    <app-auth-layout 
      title="Welcome Back" 
      subtitle="Please enter your details to sign in"
    >
      <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
        <!-- Email Input -->
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
          <input 
            type="email" 
            formControlName="email" 
            class="input-field"
            [class.border-red-500]="loginForm.get('email')?.touched && loginForm.get('email')?.invalid"
            placeholder="Enter your email"
          >
          <div *ngIf="loginForm.get('email')?.touched && loginForm.get('email')?.invalid" class="text-red-500 text-xs mt-1">
            Please enter a valid email.
          </div>
        </div>

        <!-- Password Input -->
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Password</label>
          <input 
            type="password" 
            formControlName="password" 
            class="input-field"
            [class.border-red-500]="loginForm.get('password')?.touched && loginForm.get('password')?.invalid"
            placeholder="Min. 8 characters"
          >
          <div *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.invalid" class="text-red-500 text-xs mt-1">
            Password is required.
          </div>
        </div>

        <!-- Forgot Password Link -->
        <div class="flex items-center justify-end">
          <a routerLink="/auth/forgot-password" class="text-sm font-medium text-primary-600 hover:text-primary-500 transition-colors">
            Forgot password?
          </a>
        </div>

        <!-- Submit Button -->
        <button 
          type="submit" 
          [disabled]="loginForm.invalid || isLoading" 
          class="w-full btn-primary flex justify-center items-center py-3"
        >
          <span *ngIf="!isLoading">Sign In</span>
          <span *ngIf="isLoading" class="flex items-center">
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Signing in...
          </span>
        </button>

        <!-- Error Message -->
        <div *ngIf="error" class="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center">
          {{ error }}
        </div>

        <!-- Register Link -->
        <div class="text-center text-sm text-slate-600">
          Don't have an account? 
          <a routerLink="/auth/register" class="font-bold text-primary-600 hover:text-primary-500 transition-colors">
            Create an account
          </a>
        </div>
      </form>
    </app-auth-layout>
  `
})
export class LoginComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  isLoading = false;
  error = '';

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.error = '';
      this.authService.login(this.loginForm.getRawValue() as any).subscribe({
        next: () => {
          const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
          this.router.navigate([returnUrl]);
        },
        error: (err) => {
          this.error = 'Invalid email or password';
          this.isLoading = false;
        }
      });
    }
  }
}
