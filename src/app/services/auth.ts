import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { AuthCredentials, RegisterData, User } from '..';

const MOCK_USERS: (User & { password: string })[] = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@restaurant.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 2,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'john123',
    role: 'customer',
    addresses: [
      {
        id: 1,
        label: 'Home',
        street: '123 MG Road',
        city: 'Mumbai',
        pincode: '400001',
        isDefault: true,
      },
    ],
  },
];

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly TOKEN_EXPIRY = 7 * 24 * 60 * 60 * 1000; // 7 days

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {
    this.currentUserSubject.next(this.getUserFromStorage());
  }

  private getUserFromStorage(): User | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    const user = localStorage.getItem('currentUser');

    try {
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  get isLoggedIn(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    const token = localStorage.getItem('token');

    if (!token || !this.currentUserSubject.value) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token));

      if (payload.exp < Date.now()) {
        this.logout();
        return false;
      }

      return true;
    } catch {
      return false;
    }
  }

  get isAdmin(): boolean {
    return this.currentUser?.role === 'admin';
  }

  login(credentials: AuthCredentials): Observable<{ user: User; token: string }> {
    const users = this.getUsers();

    const found = users.find(
      (u) =>
        u.email.toLowerCase() === credentials.email.toLowerCase() &&
        u.password === credentials.password,
    );

    if (!found) {
      return throwError(() => new Error('Invalid email or password'));
    }

    const { password, ...user } = found;

    const token = btoa(
      JSON.stringify({
        userId: user.id,
        role: user.role,
        exp: Date.now() + this.TOKEN_EXPIRY,
      }),
    );

    return of({ user, token }).pipe(
      delay(500),
      tap((res) => {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('currentUser', JSON.stringify(res.user));
        }

        this.currentUserSubject.next(res.user);
      }),
    );
  }

  register(data: RegisterData): Observable<{ user: User; token: string }> {
    const users = this.getUsers();

    const exists = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());

    if (exists) {
      return throwError(() => new Error('Email already registered'));
    }

    const newUser: User = {
      id: users.length + 1,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: 'customer',
      addresses: [],
    };

    users.push({
      ...newUser,
      password: data.password,
    });

    this.saveUsers(users);

    const token = btoa(
      JSON.stringify({
        userId: newUser.id,
        role: newUser.role,
        exp: Date.now() + this.TOKEN_EXPIRY,
      }),
    );

    return of({
      user: newUser,
      token,
    }).pipe(
      delay(500),
      tap((res) => {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('currentUser', JSON.stringify(res.user));
        }

        this.currentUserSubject.next(res.user);
      }),
    );
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
      localStorage.removeItem('currentUser');
    }

    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      return null;
    }

    try {
      const payload = JSON.parse(atob(token));

      if (payload.exp < Date.now()) {
        this.logout();
        return null;
      }

      return token;
    } catch {
      return null;
    }
  }

  private getUsers(): (User & { password: string })[] {
    if (!isPlatformBrowser(this.platformId)) {
      return MOCK_USERS;
    }

    const users = localStorage.getItem('users');

    if (!users) {
      localStorage.setItem('users', JSON.stringify(MOCK_USERS));
      return MOCK_USERS;
    }

    return JSON.parse(users);
  }

  private saveUsers(users: (User & { password: string })[]): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    localStorage.setItem('users', JSON.stringify(users));
  }
}
