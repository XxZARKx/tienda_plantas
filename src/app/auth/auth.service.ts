
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface User {
  email: string;
  role: 'admin' | 'user';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = null;
  private isBrowser: boolean;

  private mockUsers: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.loadUsersFromStorage();
    this.loadUserFromStorage();
  }

  private loadUsersFromStorage(): void {
    if (!this.isBrowser) return;
    const stored = localStorage.getItem('mockUsers');
    if (stored) {
      this.mockUsers = JSON.parse(stored);
    } else {
      
      this.mockUsers = [
        { email: 'admin@tienda.com', password: '123456', role: 'admin' },
        { email: 'user@tienda.com', password: '123456', role: 'user' }
      ];
      this.saveUsersToStorage();
    }
  }

  private saveUsersToStorage(): void {
    if (!this.isBrowser) return;
    localStorage.setItem('mockUsers', JSON.stringify(this.mockUsers));
  }

  private loadUserFromStorage(): void {
    if (!this.isBrowser) return;
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      try {
        this.currentUser = JSON.parse(stored);
      } catch (e) {
        console.warn('Invalid user data in localStorage');
      }
    }
  }

  private saveUserToStorage(): void {
    if (!this.isBrowser) return;
    if (this.currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }

  login(email: string, password: string): boolean {
    const user = this.mockUsers.find(
      u => u.email === email && u.password === password
    );
    if (user) {
      this.currentUser = { email: user.email, role: user.role };
      this.saveUserToStorage();
      return true;
    }
    return false;
  }

  register(email: string, password: string): boolean {
    const exists = this.mockUsers.some(u => u.email === email);
    if (exists) return false;

    const newUser = { email, password, role: 'user' as const };
    this.mockUsers.push(newUser);
    this.saveUsersToStorage();
    
    
    return this.login(email, password);
  }

  logout(): void {
    this.currentUser = null;
    this.saveUserToStorage();
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return !!this.currentUser;
  }

  isAdmin(): boolean {
    return this.currentUser?.role === 'admin';
  }

  
  getAllUsers() {
    return this.mockUsers.map(u => ({ email: u.email, role: u.role }));
  }
}