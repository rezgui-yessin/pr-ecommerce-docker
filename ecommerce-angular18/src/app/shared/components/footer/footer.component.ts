import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container">
        <p>&copy; 2024 ngCommerce. All rights reserved.</p>
        <div class="links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #f8f9fa;
      padding: 2rem 0;
      margin-top: auto;
      border-top: 1px solid #eee;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
    }
    .links {
      display: flex;
      gap: 1rem;
    }
    a {
      color: #6c757d;
      text-decoration: none;
    }
    a:hover {
      color: #333;
    }
  `]
})
export class FooterComponent {}
