import { Component, OnInit } from '@angular/core';
import { FoodService } from '../../services/food';
import { FoodItem } from '../..';
import { FoodCardComponent } from '../../shared/food-card/food-card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.html',
  styleUrls: ['./favorites.scss'],
  standalone: false,
})
export class FavoritesComponent implements OnInit {
  foods: FoodItem[] = [];
  loading = true;

  constructor(private foodService: FoodService) {}

  ngOnInit(): void {
    this.foodService.getFavoriteFoods().subscribe((foods) => {
      this.foods = foods;
      this.loading = false;
    });
    // Refresh when favorites change
    this.foodService.favorites$.subscribe(() => {
      this.foodService.getFavoriteFoods().subscribe((foods) => (this.foods = foods));
    });
  }
}
