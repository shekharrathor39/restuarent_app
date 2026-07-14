// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { FoodCardComponent } from './food-card';

// describe('FoodCardComponent', () => {
//   let component: FoodCardComponent;
//   let fixture: ComponentFixture<FoodCardComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [FoodCardComponent],
//     }).compileComponents();

//     fixture = TestBed.createComponent(FoodCardComponent);
//     component = fixture.componentInstance;
//     await fixture.whenStable();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of } from 'rxjs';
import { describe, beforeEach, expect, it, vi } from 'vitest';

import { FoodCardComponent } from './food-card';
import { CartService } from '../../services/cart';
import { FoodService } from '../../services/food';

describe('FoodCardComponent', () => {
  let component: FoodCardComponent;
  let fixture: ComponentFixture<FoodCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FoodCardComponent],
      providers: [
        {
          provide: CartService,
          useValue: {
            addItem: vi.fn(),
          },
        },
        {
          provide: FoodService,
          useValue: {
            toggleFavorite: vi.fn(),
          },
        },
        {
          provide: Router,
          useValue: {
            navigate: vi.fn(),
          },
        },
        {
          provide: MatSnackBar,
          useValue: {
            open: vi.fn(() => ({
              onAction: () => of(null),
            })),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FoodCardComponent);
    component = fixture.componentInstance;

    component.food = {
      id: 1,
      name: 'Pizza',
      price: 200,
      rating: 4.5,
    } as any;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return five stars', () => {
    expect(component.stars.length).toBe(5);
  });
});
