import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { AdminGuard } from './admin-guard';
import { AuthService } from '../services/auth';

describe('AdminGuard', () => {
  let guard: AdminGuard;
  const authServiceMock = {
    isLoggedIn: false,
    isAdmin: false,
  };

  const routerMock = {
    navigate: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();

    authServiceMock.isLoggedIn = false;
    authServiceMock.isAdmin = false;

    TestBed.configureTestingModule({
      providers: [
        AdminGuard,
        {
          provide: AuthService,
          useValue: authServiceMock,
        },
        {
          provide: Router,
          useValue: routerMock,
        },
      ],
    });

    guard = TestBed.inject(AdminGuard);
  });

  it('should create the guard', () => {
    expect(guard).toBeTruthy();
  });

  it('should allow access for logged in admin', () => {
    authServiceMock.isLoggedIn = true;
    authServiceMock.isAdmin = true;

    const result = guard.canActivate();

    expect(result).toBe(true);
    expect(routerMock.navigate).not.toHaveBeenCalled();
  });

  it('should redirect logged in non-admin to customer dashboard', () => {
    authServiceMock.isLoggedIn = true;
    authServiceMock.isAdmin = false;

    const result = guard.canActivate();

    expect(result).toBe(false);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/customer/dashboard']);
  });

  it('should redirect unauthenticated user to login', () => {
    authServiceMock.isLoggedIn = false;
    authServiceMock.isAdmin = false;

    const result = guard.canActivate();

    expect(result).toBe(false);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/auth/login']);
  });
});
