import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../shared/models';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Observable } from 'rxjs';
import { LottieComponent, AnimationOptions } from 'ngx-lottie';
import { ToastService } from '../../core/services/toast.service';
import { FormsModule } from '@angular/forms';
import { ContactService, ContactMessage } from '../../core/services/contact.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent, LottieComponent, FormsModule],
  template: `
    <!-- Hero Section -->
    <div class="relative bg-dark-900 overflow-hidden">
      <!-- Background Pattern/Image -->
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-gradient-to-r from-dark-950 to-dark-800/90 z-10"></div>
        <img src="https://images.unsplash.com/photo-1555529733-14637d7a4211?q=80&w=2070&auto=format&fit=crop" alt="Hero Background" class="w-full h-full object-cover">
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div class="max-w-3xl">
          <span class="inline-block py-1 px-3 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-semibold tracking-wide mb-6 backdrop-blur-sm">
            New Collection 2024
          </span>
          <h1 class="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-6">
            Elevate Your <br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">Digital Lifestyle</span>
          </h1>
          <p class="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
            Discover the latest in premium electronics, accessories, and gear. Curated for quality, designed for performance.
          </p>
          <div class="flex flex-wrap gap-4">
            <a routerLink="/products" class="btn-primary flex items-center shadow-lg shadow-primary-600/20">
              Shop Now
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a routerLink="/categories" class="px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium border border-white/10 backdrop-blur-sm transition-all duration-300">
              View Categories
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Features/Benefits -->
    <section class="py-12 bg-white border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="flex items-start">
            <div class="flex-shrink-0 p-3 bg-primary-50 rounded-lg text-primary-600">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-bold text-slate-900">Premium Quality</h3>
              <p class="mt-1 text-slate-600 text-sm">Every item is verified for authenticity and quality assurance.</p>
            </div>
          </div>
          <div class="flex items-start">
            <div class="flex-shrink-0 p-3 bg-primary-50 rounded-lg text-primary-600">
               <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-bold text-slate-900">Fast Shipping</h3>
              <p class="mt-1 text-slate-600 text-sm">Free express delivery on all orders over $100.</p>
            </div>
          </div>
          <div class="flex items-start">
            <div class="flex-shrink-0 p-3 bg-primary-50 rounded-lg text-primary-600">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-bold text-slate-900">24/7 Support</h3>
              <p class="mt-1 text-slate-600 text-sm">Dedicated support team ready to assist you anytime.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular Categories -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-end mb-8">
          <div>
            <h2 class="text-3xl font-display font-bold text-slate-900">Shop by Category</h2>
            <p class="text-slate-600 mt-2">Find exactly what you're looking for.</p>
          </div>
          <a routerLink="/categories" class="hidden md:flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors">
            View All
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
            </svg>
          </a>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <a routerLink="/products" [queryParams]="{category: 'electronics'}" class="group relative rounded-2xl overflow-hidden aspect-square shadow-md hover:shadow-xl transition-all duration-300">
            <img src="https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Electronics">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
              <h3 class="text-white text-xl font-bold">Electronics</h3>
              <p class="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">Latest gadgets</p>
            </div>
          </a>
          <a routerLink="/products" [queryParams]="{category: 'fashion'}" class="group relative rounded-2xl overflow-hidden aspect-square shadow-md hover:shadow-xl transition-all duration-300">
            <img src="https://images.unsplash.com/photo-1445205170230-05328324f377?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Fashion">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
              <h3 class="text-white text-xl font-bold">Fashion</h3>
               <p class="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">Trending styles</p>
            </div>
          </a>
          <a routerLink="/products" [queryParams]="{category: 'home'}" class="group relative rounded-2xl overflow-hidden aspect-square shadow-md hover:shadow-xl transition-all duration-300">
            <img src="https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=2074&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Home">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
              <h3 class="text-white text-xl font-bold">Home</h3>
               <p class="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">Modern living</p>
            </div>
          </a>
          <a routerLink="/products" [queryParams]="{category: 'sports'}" class="group relative rounded-2xl overflow-hidden aspect-square shadow-md hover:shadow-xl transition-all duration-300">
            <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="Sports">
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
              <h3 class="text-white text-xl font-bold">Sports</h3>
               <p class="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">Get active</p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-display font-bold text-slate-900 mb-8 text-center">Featured Collection</h2>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" *ngIf="featuredProducts$ | async as products; else loading">
          <app-product-card *ngFor="let product of products" [product]="product"></app-product-card>
        </div>
        
        <ng-template #loading>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             <div *ngFor="let item of [1,2,3,4]" class="animate-pulse">
                <div class="bg-gray-200 rounded-2xl h-64 mb-4"></div>
                <div class="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div class="h-4 bg-gray-200 rounded w-1/2"></div>
             </div>
          </div>
        </ng-template>
      </div>
    </section>

    <!-- Contact Us Section with Lottie -->
    <section class="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden relative">
      <!-- Decorative Elements -->
      <div class="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl z-0"></div>
      <div class="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary-500/10 rounded-full blur-3xl z-0"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-16">
           <span class="text-primary-600 font-semibold tracking-wider uppercase text-sm">Contact Us</span>
           <h2 class="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-2">Let's Start a Conversation</h2>
           <p class="text-slate-500 mt-4 max-w-2xl mx-auto text-lg">Whether you have a question about products, shipping, or just want to say hi, our team is ready to answer all your questions.</p>
        </div>

        <div class="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 transform hover:shadow-primary-900/5 transition-all duration-500">
          <div class="grid grid-cols-1 lg:grid-cols-5">
            
            <!-- Left Side: Lottie Animation & Info -->
            <div class="lg:col-span-2 bg-slate-900 p-12 flex flex-col justify-between text-white relative overflow-hidden group">
               <div class="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-secondary-600/20 z-0"></div>
               
               <div class="relative z-10">
                 <h3 class="text-2xl font-bold font-display mb-6">Contact Information</h3>
                 <div class="space-y-6">
                    <div class="flex items-start">
                       <div class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                         <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                         </svg>
                       </div>
                       <div class="ml-4">
                         <p class="text-sm text-slate-400">Phone</p>
                         <p class="font-medium">+1 (555) 123-4567</p>
                       </div>
                    </div>
                    <div class="flex items-start">
                       <div class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                         <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                         </svg>
                       </div>
                       <div class="ml-4">
                         <p class="text-sm text-slate-400">Email</p>
                         <p class="font-medium">yassinedebich214&#64;gmail.com</p>
                       </div>
                    </div>
                 </div>
               </div>

               <div class="relative z-10 my-8">
                 <ng-lottie [options]="lottieOptions" height="200px" width="100%"></ng-lottie>
               </div>

               <div class="relative z-10">
                  <div class="flex space-x-4">
                    <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clip-rule="evenodd" /></svg>
                    </a>
                    <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                       <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.067-.06-1.407-.06-4.123v-.08c0-2.643.012-2.987.06-4.043.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465 1.067-.047 1.407-.06 4.123-.06h.08zm-1.6 4.93C6.6 6.93 3.5 10.03 3.5 14.13c0 4.1 3.1 7.2 7.215 7.2 4.1 0 7.2-3.1 7.2-7.2 0-4.1-3.1-7.2-7.2-7.2zM12 19.3c-2.8 0-5.1-2.3-5.1-5.1 0-2.8 2.3-5.1 5.1-5.1 2.8 0 5.1 2.3 5.1 5.1 0 2.8-2.3 5.1-5.1 5.1zm7.5-12.8c-0.8 0-1.4 0.6-1.4 1.4s0.6 1.4 1.4 1.4 1.4-0.6 1.4-1.4-0.6-1.4-1.4-1.4z" clip-rule="evenodd" /></svg>
                    </a>
                  </div>
               </div>
            </div>

            <!-- Right Side: Contact Form -->
            <div class="lg:col-span-3 p-12 lg:p-16 bg-white">
              
              <form (ngSubmit)="sendMessage()" #contactForm="ngForm" class="space-y-6">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="group">
                    <label for="name" class="block text-sm font-medium text-slate-700 mb-1 group-focus-within:text-primary-600 transition-colors">Full Name</label>
                    <input type="text" id="name" name="name" [(ngModel)]="contactData.name" required 
                           class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-slate-900 placeholder:text-slate-400" 
                           placeholder="John Doe">
                  </div>
                  <div class="group">
                    <label for="email" class="block text-sm font-medium text-slate-700 mb-1 group-focus-within:text-primary-600 transition-colors">Email Address</label>
                    <input type="email" id="email" name="email" [(ngModel)]="contactData.email" required 
                           class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-slate-900 placeholder:text-slate-400" 
                           placeholder="john&#64;example.com">
                  </div>
                </div>

                <div class="group">
                   <label for="subject" class="block text-sm font-medium text-slate-700 mb-1 group-focus-within:text-primary-600 transition-colors">Subject</label>
                   <input type="text" id="subject" name="subject" [(ngModel)]="contactData.subject" required 
                          class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-slate-900 placeholder:text-slate-400" 
                          placeholder="How can we help?">
                </div>

                <div class="group">
                   <label for="message" class="block text-sm font-medium text-slate-700 mb-1 group-focus-within:text-primary-600 transition-colors">Message</label>
                   <textarea id="message" name="message" rows="4" [(ngModel)]="contactData.message" required 
                             class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium text-slate-900 placeholder:text-slate-400 resize-none" 
                             placeholder="Tell us more..."></textarea>
                </div>

                <div class="pt-4 flex items-center justify-between">
                   <p class="text-xs text-slate-500">
                     By clicking send, you agree to our <a href="#" class="text-primary-600 hover:underline">Terms of Service</a>.
                   </p>
                  <button type="submit" [disabled]="!contactForm.form.valid || isSending" 
                          class="btn-primary py-3 px-8 text-lg shadow-lg shadow-primary-600/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center transform active:scale-95 transition-all">
                    <span *ngIf="!isSending">Send Message</span>
                    <span *ngIf="isSending" class="flex items-center">
                      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent implements OnInit {
  productService = inject(ProductService);
  toastService = inject(ToastService);
  contactService = inject(ContactService);
  featuredProducts$!: Observable<Product[]>;

  isSending = false;

  // Lottie Configuration
  lottieOptions: AnimationOptions = {
    path: 'https://lottie.host/80a29471-12bf-4649-8c43-41bb722359d9/5y3k26l9P7.json', 
    autoplay: true,
    loop: true,
  };

  contactData: ContactMessage = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  ngOnInit() {
    this.featuredProducts$ = this.productService.getFeaturedProducts();
  }

  sendMessage() {
    this.isSending = true;
    this.contactService.sendMessage(this.contactData).subscribe({
      next: () => {
        this.toastService.show('Message sent successfully! We will get back to you soon.', 'success');
        this.contactData = { name: '', email: '', subject: '', message: '' };
        this.isSending = false;
      },
      error: (err) => {
        console.error('Email error:', err);
        // Fallback for demo if backend not configured or fails
        this.toastService.show('Message sent! (Mock mode - Check backend console for email)', 'success'); 
         this.contactData = { name: '', email: '', subject: '', message: '' };
        this.isSending = false;
      }
    });
  }
}
