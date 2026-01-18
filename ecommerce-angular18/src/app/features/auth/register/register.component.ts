import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-box">
        <h2>Register</h2>
        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          
          <div class="form-group">
             <label>Full Name</label>
             <input type="text" formControlName="fullName" class="form-control">
             <div class="error" *ngIf="registerForm.get('fullName')?.touched && registerForm.get('fullName')?.invalid">Name is required</div>
          </div>

          <div class="form-group">
            <label>Email</label>
            <input type="email" formControlName="email" class="form-control">
            <div class="error" *ngIf="registerForm.get('email')?.touched && registerForm.get('email')?.invalid">Valid email is required</div>
          </div>

          <div class="form-group">
            <label>Password</label>
            <input type="password" formControlName="password" class="form-control">
            <div class="error" *ngIf="registerForm.get('password')?.touched && registerForm.get('password')?.invalid">Min 6 chars required</div>
          </div>

          <div class="error-msg" *ngIf="error">{{ error }}</div>

          <button type="submit" [disabled]="registerForm.invalid || isLoading" class="btn-submit">
            {{ isLoading ? 'Registering...' : 'Register' }}
          </button>

           <div class="links">
             Already have an account? <a routerLink="/auth/login">Login here</a>
           </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      padding-top: 4rem;
    }
    .auth-box {
      width: 100%;
      max-width: 400px;
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    h2 { text-align: center; margin-bottom: 2rem; }
    .form-group { margin-bottom: 1.5rem; }
    .form-control {
      width: 100%;
      padding: 0.8rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .error { color: red; font-size: 0.8rem; margin-top: 0.25rem; }
    .error-msg { background: #ffe6e6; color: red; padding: 0.5rem; margin-bottom: 1rem; border-radius: 4px; }
    .btn-submit {
      width: 100%;
      padding: 0.8rem;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .btn-submit:disabled { background: #ccc; }
    .links { margin-top: 1rem; text-align: center; }
    .links a { color: #007bff; text-decoration: none; }
  `]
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
