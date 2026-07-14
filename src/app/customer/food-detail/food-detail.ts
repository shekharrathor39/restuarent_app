import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CartService } from '../../services/cart';
import { FoodService } from '../../services/food';
import { FoodItem } from '../..';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-food-detail',
  standalone: false,
  templateUrl: './food-detail.html',
  styleUrl: './food-detail.scss',
})
export class FoodDetail implements OnInit {
  food: FoodItem | null = null;
  loading = true;
  quantity = 1;
  userRating = 0;
  reviewText = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    
    private foodService: FoodService,
    private cartService: CartService,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.foodService.getFoodById(id).subscribe((food) => {
      this.food = food;
      this.loading = false;
    });
  }

  toggleFavorite(): void {
    this.foodService.toggleFavorite(this.food!.id);
  }

  addToCart(): void {
    for (let i = 0; i < this.quantity; i++) {
      this.cartService.addItem(this.food!);
    }
    this.snackBar
      .open(`${this.quantity}x ${this.food!.name} added!`, 'View Cart', { duration: 2500 })
      .onAction()
      .subscribe(() => this.router.navigate(['/customer/cart']));
  }

  get isFav(): boolean {
    return this.foodService.isFavorite(this.food?.id || 0);
  }

  get stars(): number[] {
    return [1, 2, 3, 4, 5];
  }

  submitReview(): void {
    this.snackBar.open('Review submitted! Thank you.', '', { duration: 2000 });
    this.userRating = 0;
    this.reviewText = '';
  }
  increaseQuantity(): void {
    this.quantity++;
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
}
