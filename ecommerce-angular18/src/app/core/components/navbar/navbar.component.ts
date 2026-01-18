import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LogoComponent } from '../../../shared/components/logo/logo.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LogoComponent],
  template: `
    <nav class="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/70 border-b border-gray-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center cursor-pointer" routerLink="/">
            <app-logo size="md"></app-logo>
          </div>

          <!-- Desktop Menu -->
          <div class="hidden md:flex space-x-8 items-center">
            <a routerLink="/home" routerLinkActive="text-primary-600 font-semibold" class="text-slate-600 hover:text-primary-600 transition-colors duration-200">Home</a>
            <a routerLink="/products" routerLinkActive="text-primary-600 font-semibold" class="text-slate-600 hover:text-primary-600 transition-colors duration-200">Shop</a>
            <a routerLink="/categories" routerLinkActive="text-primary-600 font-semibold" class="text-slate-600 hover:text-primary-600 transition-colors duration-200">Categories</a>
          </div>

          <!-- Icons -->
          <div class="flex items-center space-x-4">
            <button class="text-slate-500 hover:text-primary-600 transition-colors relative">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button routerLink="/cart" class="text-slate-500 hover:text-primary-600 transition-colors relative">
               <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span class="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
            <button routerLink="/auth/login" class="px-4 py-2 rounded-full bg-primary-50 text-primary-600 text-sm font-semibold hover:bg-primary-100 transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {}
