// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import {  CustomerDashboardComponent } from './dashboard';

// describe('CustomerDashboardComponent', () => {
//   let component: CustomerDashboardComponent;
//   let fixture: ComponentFixture<CustomerDashboardComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [CustomerDashboardComponent],
//     }).compileComponents();

//     fixture = TestBed.createComponent(CustomerDashboardComponent);
//     component = fixture.componentInstance;
//     await fixture.whenStable();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { describe, beforeEach, it, expect, vi } from 'vitest';

import { CustomerDashboardComponent } from './dashboard';
import { FoodService } from '../../services/food';
import { AuthService } from '../../services/auth';

describe('CustomerDashboardComponent', () => {
  let component: CustomerDashboardComponent;
  let fixture: ComponentFixture<CustomerDashboardComponent>;

  const foodServiceMock = {
    getAllFoods: vi.fn().mockReturnValue(of([])),
    getCategories: vi.fn().mockReturnValue(of([])),
  };

  const authServiceMock = {
    currentUser: {
      name: 'John Doe',
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerDashboardComponent],
      providers: [
        provideRouter([]),
        { provide: FoodService, useValue: foodServiceMock },
        { provide: AuthService, useValue: authServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerDashboardComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
