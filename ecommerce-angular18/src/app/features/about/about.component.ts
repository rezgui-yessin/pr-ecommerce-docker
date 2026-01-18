import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="container mt-4">
      <h2 class="section-title">About Us</h2>
      <div class="content">
        <p>Welcome to ngCommerce, your number one source for all things tech.</p>
        <p>We're dedicated to giving you the very best with a focus on dependability, customer service, and uniqueness.</p>
        <p>Founded in 2024, ngCommerce has come a long way from its beginnings.</p>
      </div>
    </div>
  `,
  styles: [`
    .content {
      max-width: 800px;
      margin: 0 auto;
      line-height: 1.6;
      font-size: 1.1rem;
    }
  `]
})
export class AboutComponent {}
