import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Important for ngIf etc if used
import { FormsModule } from '@angular/forms'; // Template driven for simplicity here

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="container mt-4">
      <h2 class="section-title">Contact Us</h2>
      <div class="contact-form">
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
             <label>Name</label>
             <input type="text" [(ngModel)]="name" name="name" class="form-control" required>
          </div>
          <div class="form-group">
             <label>Email</label>
             <input type="email" [(ngModel)]="email" name="email" class="form-control" required>
          </div>
          <div class="form-group">
             <label>Message</label>
             <textarea [(ngModel)]="message" name="message" class="form-control" rows="5" required></textarea>
          </div>
          <button type="submit" class="btn-submit">Send Message</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .contact-form {
      max-width: 600px;
      margin: 0 auto;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }
    .form-control {
      width: 100%;
      padding: 0.8rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .btn-submit {
      background: #007bff;
      color: white;
      border: none;
      padding: 0.8rem 2rem;
      border-radius: 4px;
      cursor: pointer;
    }
  `]
})
export class ContactComponent {
  name = '';
  email = '';
  message = '';

  onSubmit() {
    alert('Message sent! (Simulated)');
  }
}
