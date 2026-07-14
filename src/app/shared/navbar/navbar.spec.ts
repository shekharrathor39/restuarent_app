// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { NavbarComponent } from './navbar';

// describe('NavbarComponent', () => {
//   let component: NavbarComponent;
//   let fixture: ComponentFixture<NavbarComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [NavbarComponent],
//     }).compileComponents();

//     fixture = TestBed.createComponent(NavbarComponent);
//     component = fixture.componentInstance;
//     await fixture.whenStable();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { describe, beforeEach, expect, it, vi } from 'vitest';

import { NavbarComponent } from './navbar';
import { AuthService } from '../../services/auth';
import { CartService } from '../../services/cart';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;

  beforeEach(async () => {
    const currentUser$ = new BehaviorSubject<any>(null);
    const cart$ = new BehaviorSubject<any>({
      items: [],
    });

    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: {
            currentUser$,
            logout: vi.fn(),
          },
        },
        {
          provide: CartService,
          useValue: {
            cart$,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize nav items', () => {
    expect(component.navItems.length).toBeGreaterThan(0);
  });

  it('should initialize admin nav items', () => {
    expect(component.adminNavItems.length).toBeGreaterThan(0);
  });
});
