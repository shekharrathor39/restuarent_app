import { Component, OnInit } from '@angular/core';
import { FoodItem } from '../..';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FoodService } from '../../services/food';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-manage-food',
  standalone: false,
  templateUrl: './manage-food.html',
  styleUrl: './manage-food.scss',
})
export class ManageFood implements OnInit {
  foods: FoodItem[] = [];
  filtered: FoodItem[] = [];
  loading = true;
  searchQuery = '';
  showForm = false;
  editingFood: FoodItem | null = null;
  foodForm: FormGroup;

  displayedColumns = [
    'image',
    'name',
    'cuisine',
    'category',
    'price',
    'rating',
    'available',
    'actions',
  ];

  constructor(
    private foodService: FoodService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
  ) {
    this.foodForm = this.fb.group({
      name: ['', Validators.required],
      cuisine: ['', Validators.required],
      category: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      prepTime: [30, Validators.required],
      description: [''],
      image: [''],
      isAvailable: [true],
    });
  }
    
  ngOnInit(): void {
    this.foodService.getAllFoods().subscribe((foods) => {
      this.foods = foods;
      this.filtered = foods; 
      this.loading = false;
    });
  }

  applySearch(): void {
    const q = this.searchQuery.toLowerCase();
    this.filtered = this.foods.filter(
      (f) => f.name.toLowerCase().includes(q) || f.cuisine.toLowerCase().includes(q),
    );
  }

  openAddForm(): void {
    this.editingFood = null;
    this.foodForm.reset({ isAvailable: true, prepTime: 30, price: 0 });
    this.showForm = true;
  }

  openEditForm(food: FoodItem): void {
    this.editingFood = food;
    this.foodForm.patchValue(food);
    this.showForm = true;
  }

  saveFood(): void {
    if (this.foodForm.invalid) return;
    const data = this.foodForm.value;

    if (this.editingFood) {
      // Update in local array
      const idx = this.foods.findIndex((f) => f.id === this.editingFood!.id);
      if (idx > -1) {
        this.foods[idx] = { ...this.editingFood, ...data };
        this.filtered = [...this.foods];
      }
      this.snackBar.open('Food updated successfully!', '', { duration: 2500 });
    } else {
      const newFood: FoodItem = {
        id: Date.now(),
        ingredients: [],
        rating: 4.0,
        ...data,
      };
      this.foods = [newFood, ...this.foods];
      this.filtered = [...this.foods];
      this.snackBar.open('Food added successfully!', '', { duration: 2500 });
    }
    this.showForm = false;
  }

  deleteFood(food: FoodItem): void {
    if (!confirm(`Delete "${food.name}"?`)) return;
    this.foods = this.foods.filter((f) => f.id !== food.id);
    this.filtered = [...this.foods];
    this.snackBar.open('Food deleted.', '', { duration: 2000 });
  }

  toggleAvailability(food: FoodItem): void {
    const idx = this.foods.findIndex((f) => f.id === food.id);
    if (idx > -1) {
      this.foods[idx] = { ...food, isAvailable: !food.isAvailable };
      this.filtered = [...this.foods];
    }
  }
}
