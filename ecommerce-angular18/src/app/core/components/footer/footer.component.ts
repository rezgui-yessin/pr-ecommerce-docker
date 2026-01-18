import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LogoComponent } from '../../../shared/components/logo/logo.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, LogoComponent],
  template: `
    <footer class="bg-dark-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <!-- Brand -->
          <div class="col-span-1 md:col-span-1">
            <div class="mb-6">
              <app-logo variant="white" size="md" subtitle="Premium E-Commerce" layout="vertical"></app-logo>
            </div>
            <p class="text-slate-400 text-sm leading-relaxed">
              Premium quality products for a modern lifestyle. We deliver excellence in every package.
            </p>
          </div>

          <!-- Links -->
          <div>
            <h4 class="font-bold text-lg mb-4 text-slate-100">Shop</h4>
            <ul class="space-y-2 text-slate-400 text-sm">
              <li><a routerLink="/products" class="hover:text-primary-400 transition-colors">All Products</a></li>
              <li><a routerLink="/categories" class="hover:text-primary-400 transition-colors">Categories</a></li>
              <li><a routerLink="/featured" class="hover:text-primary-400 transition-colors">Featured</a></li>
              <li><a routerLink="/deals" class="hover:text-primary-400 transition-colors">Daily Deals</a></li>
            </ul>
          </div>

          <!-- Support -->
          <div>
            <h4 class="font-bold text-lg mb-4 text-slate-100">Support</h4>
            <ul class="space-y-2 text-slate-400 text-sm">
              <li><a routerLink="/contact" class="hover:text-primary-400 transition-colors">Contact Us</a></li>
              <li><a routerLink="/faq" class="hover:text-primary-400 transition-colors">FAQs</a></li>
              <li><a routerLink="/shipping" class="hover:text-primary-400 transition-colors">Shipping</a></li>
              <li><a routerLink="/returns" class="hover:text-primary-400 transition-colors">Returns</a></li>
            </ul>
          </div>

          <!-- Newsletter -->
          <div>
            <h4 class="font-bold text-lg mb-4 text-slate-100">Stay Updated</h4>
            <p class="text-slate-400 text-sm mb-4">Subscribe to our newsletter for exclusive offers.</p>
            <div class="flex">
              <input type="email" placeholder="Enter your email" class="bg-dark-800 border border-slate-700 text-white rounded-l-lg px-4 py-2 w-full text-sm focus:outline-none focus:border-primary-500">
              <button class="bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-r-lg transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div class="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>&copy; 2024 MarketPro Inc. All rights reserved.</p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
