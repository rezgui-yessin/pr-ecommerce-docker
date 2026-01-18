import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-center gap-2" [class.flex-col]="layout === 'vertical'">
      <!-- Logo Icon -->
      <div class="relative flex items-center justify-center shrink-0" 
           [ngClass]="{
             'w-8 h-8': size === 'sm',
             'w-10 h-10': size === 'md',
             'w-16 h-16': size === 'lg',
             'w-24 h-24': size === 'xl'
           }">
        
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
          <!-- Gradient Definitions -->
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#6366f1;stop-opacity:1" /> <!-- Indigo 500 -->
              <stop offset="100%" style="stop-color:#e11d48;stop-opacity:1" /> <!-- Rose 600 -->
            </linearGradient>
          </defs>

          <!-- Abstract Shopping Bag / 'M' Shape -->
          <path 
            d="M50 15 C35 15 25 25 25 40 V80 C25 88 32 95 40 95 H60 C68 95 75 88 75 80 V40 C75 25 65 15 50 15 Z" 
            [attr.fill]="variant === 'white' ? 'white' : 'url(#logoGradient)'"
            [attr.opacity]="variant === 'white' ? '0.2' : '1'"
          />
          
          <path 
            d="M35 40 L50 65 L65 40" 
            stroke-width="8" 
            stroke-linecap="round" 
            stroke-linejoin="round"
            [attr.stroke]="variant === 'white' ? 'white' : 'white'"
          />
        </svg>

        <!-- Glow Effect for Color Variant -->
        <div *ngIf="variant === 'color'" 
             class="absolute inset-0 bg-primary-500 rounded-full opacity-20 blur-lg -z-10"></div>
      </div>

      <!-- Text -->
      <div *ngIf="showText" class="flex flex-col justify-center" [ngClass]="{'items-center': layout === 'vertical'}">
        <span class="font-display font-bold leading-none tracking-tight"
              [ngClass]="{
                'text-lg': size === 'sm',
                'text-xl': size === 'md',
                'text-3xl': size === 'lg',
                'text-4xl': size === 'xl',
                'text-slate-900': variant === 'color',
                'text-white': variant === 'white'
              }">
          Market<span [ngClass]="{'text-primary-600': variant === 'color', 'text-primary-200': variant === 'white'}">Pro</span>
        </span>
        <span *ngIf="subtitle" class="text-xs uppercase tracking-widest mt-1 opacity-60"
              [ngClass]="{
                'text-slate-500': variant === 'color',
                'text-slate-300': variant === 'white',
                'hidden': size === 'sm'
              }">
          {{ subtitle }}
        </span>
      </div>
    </div>
  `
})
export class LogoComponent {
  @Input() variant: 'color' | 'white' = 'color';
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() showText: boolean = true;
  @Input() layout: 'horizontal' | 'vertical' = 'horizontal';
  @Input() subtitle: string = '';
}
