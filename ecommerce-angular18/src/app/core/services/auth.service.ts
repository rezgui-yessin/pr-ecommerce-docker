import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, of, BehaviorSubject } from 'rxjs';
import { User } from '../../shared/models';
import { API_CONFIG } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';

  // Using signals for reactive state
  currentUser = signal<User | null>(this.getUserFromStorage());

  constructor() { }

  login(credentials: {email: string, password: string}): Observable<any> {
    return this.http.post<{token: string, user: User}>(API_CONFIG.baseUrl + API_CONFIG.endpoints.auth.login, credentials)
      .pipe(
        tap(response => {
           this.setSession(response.user, response.token);
        })
      );
  }

  register(userData: any): Observable<any> {
    return this.http.post(API_CONFIG.baseUrl + API_CONFIG.endpoints.auth.register, userData);
  }

  logout() {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    const user = this.currentUser();
    return user?.role === 'ADMIN';
  }

  private setSession(user: User, token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.currentUser.set(user);
  }

  private getUserFromStorage(): User | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }
}
