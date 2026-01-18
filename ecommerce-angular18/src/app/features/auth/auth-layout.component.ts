import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogoComponent } from '../../shared/components/logo/logo.component';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [CommonModule, LogoComponent],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-4xl w-full flex rounded-2xl shadow-card overflow-hidden bg-white min-h-[600px]">
        <!-- Left Side - Image & Brand -->
        <div class="hidden lg:flex lg:w-1/2 bg-primary-600 relative overflow-hidden flex-col justify-between p-12 text-white">
          <div class="absolute inset-0 z-0">
             <div class="absolute inset-0 bg-gradient-to-br from-primary-600/90 to-primary-900/90 z-10"></div>
             <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover absolute top-0 left-0" alt="Shopping">
          </div>
          
          <div class="relative z-20">
            <div class="flex items-center space-x-2">
               <app-logo variant="white" size="md"></app-logo>
            </div>
          </div>

          <div class="relative z-20">
            <h2 class="text-4xl font-display font-bold mb-4">Start your<br>journey with us.</h2>
            <p class="text-primary-100 text-lg">Join thousands of satisfied customers and discover a world of premium products.</p>
          </div>
          
          <div class="relative z-20 text-sm text-primary-200">
            &copy; 2024 MarketPro Inc.
          </div>
        </div>

        <!-- Right Side - Form Content -->
        <div class="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center relative">
          <div class="text-center mb-8">
            <h2 class="text-3xl font-bold font-display text-gray-900">{{ title }}</h2>
            <p class="mt-2 text-sm text-gray-600">{{ subtitle }}</p>
          </div>
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `
})
export class AuthLayoutComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
}
