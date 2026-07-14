import { Component, OnInit } from '@angular/core';
import { FoodItem } from '../..';
import { FoodService } from '../../services/food';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-food-list',
  standalone: false,
  templateUrl: './food-list.html',
  styleUrl: './food-list.scss',
})
export class FoodList implements OnInit {
  allFoods: FoodItem[] = [];
  filtered: FoodItem[] = [];
  categories: string[] = [];
  loading = true;
  searchQuery = '';
  selectedCategory = 'All';
  sortBy = 'default';

  constructor(
    private FoodService: FoodService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.FoodService.getAllFoods().subscribe((foods) => {
      this.allFoods = foods;
      this.categories = ['All', ...new Set(foods.map((f) => f.category))];
      this.loading = false;

      this.route.queryParams.subscribe((params) => {
        if (params['q']) {
          this.searchQuery = params['q'];
        }
        if (params['category']) {
          this.selectedCategory = params['category'];
        }
        this.applyFilters();
      });
    });
  }

  applyFilters(): void {
    let result = [...this.allFoods];

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.cuisine.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q),
      );
    }

    if (this.selectedCategory !== 'All') {
      result = result.filter((f) => f.category === this.selectedCategory);
    }

    if (this.sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (this.sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (this.sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);

    this.filtered = result;
  }

  selectCategory(cat: string): void {
    this.selectedCategory = cat;
    this.applyFilters();
  }
}
 

