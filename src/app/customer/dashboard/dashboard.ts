import { Component, OnInit } from '@angular/core';
import { CommonModule, NgForOf, NgIf } from '@angular/common';
import { FoodItem } from '../..';
import { FoodService } from '../../services/food';
import { AuthService } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { FoodCardComponent } from '../../shared/food-card/food-card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-customer-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
  imports: [
    FoodCardComponent,
    RouterLink,
    MatProgressSpinner,
    NgForOf,
    MatIcon,
    MatButtonModule,
    NgIf,
  ],
})
export class CustomerDashboardComponent implements OnInit {
  featuredFoods: FoodItem[] = [];
  categories: string[] = [];
  loading = true;
  userName = '';
  searchQuery = '';

  constructor(
    private FoodService: FoodService,
    private AuthService: AuthService,
    private Router: Router,
  ) {}

  ngOnInit(): void {
    this.userName = this.AuthService.currentUser?.name?.split(' ')[0] || 'there';
    this.FoodService.getAllFoods().subscribe((foods) => {
      this.featuredFoods = foods.slice(0, 8);
      this.loading = false;
    });
    this.FoodService.getCategories().subscribe((c) => (this.categories = c.slice(0, 6)));
  }

  search(): void {
    if (this.searchQuery.trim()) {
      this.Router.navigate(['/customer/food'], { queryParams: { q: this.searchQuery } });
    }
  }

  browseCategory(cat: string): void {
    this.Router.navigate(['/customer/food'], { queryParams: { category: cat } });
  }

  browsAll(): void {
    this.Router.navigate(['/customer/food']);
  }
}
