import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { FoodItem } from '../..';
import { CartService } from '../../services/cart';
import { FoodService } from '../../services/food';
import { MatCardContent, MatCard } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-food-card',
  templateUrl: './food-card.html',
  styleUrls: ['./food-card.scss'],
  imports: [CommonModule, MatCardContent, MatIcon, MatCard],
})
export class FoodCardComponent {
  @Input() food!: FoodItem;
  @Input() showActions = true;
  @Output() addedToCart = new EventEmitter<void>();

  constructor(
    private CartService: CartService,
    public foodService: FoodService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  addToCart(event: Event): void {
    event.stopPropagation();
    this.CartService.addItem(this.food);
    this.snackBar
      .open(`${this.food.name} added to cart!`, 'View Cart', { duration: 2500 })
      .onAction()
      .subscribe(() => this.router.navigate(['/customer/cart']));
    this.addedToCart.emit();
  }

  toggleFavorite(event: Event): void {
    event.stopPropagation();
    this.foodService.toggleFavorite(this.food.id);
  }

  viewDetails(): void {
    this.router.navigate(['/customer/food', this.food.id]);
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/300x200?text=Food';
  }

  get stars(): number[] {
    return Array(5)
      .fill(0)
      .map((_, i) => i);
  }
}
