// import { TestBed } from '@angular/core/testing';
// import { HttpInterceptorFn } from '@angular/common/http';

// import { AuthInterceptor } from './auth-interceptor';

// describe('AuthInterceptor', () => {
//   const interceptor: HttpInterceptorFn = (req, next) =>
//     TestBed.runInInjectionContext(() =>  AuthInterceptor(req, next));

//   beforeEach(() => {
//     TestBed.configureTestingModule({});
//   });

//   it('should be created', () => {
//     expect(interceptor).toBeTruthy();
//   });
// });

import { TestBed } from '@angular/core/testing';
import { HttpHandler, HttpRequest, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { describe, it, beforeEach, expect, vi } from 'vitest';

import { AuthInterceptor } from './auth-interceptor';
import { AuthService } from '../services/auth';

describe('AuthInterceptor', () => {
  let interceptor: AuthInterceptor;

  const authServiceMock = {
    getToken: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();

    TestBed.configureTestingModule({
      providers: [
        AuthInterceptor,
        {
          provide: AuthService,
          useValue: authServiceMock,
        },
      ],
    });

    interceptor = TestBed.inject(AuthInterceptor);
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should add Authorization header when token exists', () => {
    authServiceMock.getToken.mockReturnValue('test-token');

    const request = new HttpRequest('GET', '/api/test');

    const handle = vi.fn((req: HttpRequest<any>) => {
      expect(req.headers.get('Authorization')).toBe('Bearer test-token');
      return of(new HttpResponse({ status: 200 }));
    });

    const handler: HttpHandler = {
      handle,
    };

    interceptor.intercept(request, handler).subscribe();

    expect(handle).toHaveBeenCalledOnce();
  });

  it('should not add Authorization header when token does not exist', () => {
    authServiceMock.getToken.mockReturnValue(null);

    const request = new HttpRequest('GET', '/api/test');

    const handle = vi.fn((req: HttpRequest<any>) => {
      expect(req.headers.has('Authorization')).toBe(false);
      return of(new HttpResponse({ status: 200 }));
    });

    const handler: HttpHandler = {
      handle,
    };

    interceptor.intercept(request, handler).subscribe();

    expect(handle).toHaveBeenCalledOnce();
  });
});
