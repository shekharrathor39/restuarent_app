import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivate, Router } from '@angular/router';
import { User } from '..';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
  ) {}

  canActivate(): boolean {
    const user = this.getUserFromStorage();

    if (!user) {
      this.router.navigate(['/auth/login']);
      return false;
    }

    if (user.role !== 'customer') {
      this.router.navigate(['/admin/dashboard']);
      return false;
    }

    return true;
  }

  private getUserFromStorage(): User | null {
    // Guard: only access localStorage in the browser
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    const data = localStorage.getItem('currentUser');
    return data ? JSON.parse(data) : null;
  }

  // Apply the same guard anywhere else you use localStorage:
  saveUserToStorage(user: User): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  clearStorage(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.removeItem('currentUser');
  }
}
