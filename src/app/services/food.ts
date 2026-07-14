import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { FoodItem } from '..';

@Injectable({ providedIn: 'root' })
export class FoodService {
  private apiUrl = 'https://dummyjson.com/recipes';
  private cachedFoods: FoodItem[] = [];
  private favoritesSubject = new BehaviorSubject<number[]>(
    JSON.parse(localStorage.getItem('favorites') || '[]'),
  );
  favorites$ = this.favoritesSubject.asObservable();

  // Price map by cuisine so prices are consistent per item
  private priceMap: { [id: number]: number } = {};

  constructor(private http: HttpClient) {}

  private generatePrice(id: number): number {
    if (!this.priceMap[id]) {
      this.priceMap[id] = Math.floor(Math.random() * (400 - 80 + 1)) + 80;
    }
    return this.priceMap[id];
  }

  private mapRecipeToFood(r: any): FoodItem {
    return {
      id: r.id,
      name: r.name,
      image: r.image,
      price: this.generatePrice(r.id),
      rating: r.rating || 3.5 + Math.random() * 1.5,
      category: r.mealType?.[0] || 'Main Course',
      cuisine: r.cuisine || 'Indian',
      description: `A delicious ${r.cuisine} dish. Ready in ${r.cookTimeMinutes} minutes.`,
      prepTime: r.cookTimeMinutes || 30,
      isAvailable: true,
      ingredients: r.ingredients || [],
    };
  }

  getAllFoods(): Observable<FoodItem[]> {
    if (this.cachedFoods.length) return of(this.cachedFoods);
    return this.http.get<any>(`${this.apiUrl}?limit=50`).pipe(
      map((res) => res.recipes.map((r: any) => this.mapRecipeToFood(r))),
      tap((foods) => (this.cachedFoods = foods)),
    );
  }

  getFoodById(id: number): Observable<FoodItem> {
    if (this.cachedFoods.length) {
      const found = this.cachedFoods.find((f) => f.id === id);
      if (found) return of(found);
    }
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(map((r) => this.mapRecipeToFood(r)));
  }

  // searchFoods(query: string): Observable<FoodItem[]> {
  //   return this.http
  //     .get<any>(`${this.apiUrl}/search?q=${query}`)
  //     .pipe(map((res) => res.recipes.map((r: any) => this.mapRecipeToFood(r))));
  // }

  // getFoodsByCategory(category: string): Observable<FoodItem[]> {
  //   return this.getAllFoods().pipe(
  //     map((foods) => foods.filter((f) => f.category.toLowerCase() === category.toLowerCase())),
  //   );
  // }

  toggleFavorite(foodId: number): void {
    const current = this.favoritesSubject.value;
    const updated = current.includes(foodId)
      ? current.filter((id) => id !== foodId)
      : [...current, foodId];
    localStorage.setItem('favorites', JSON.stringify(updated));
    this.favoritesSubject.next(updated);
  }

  isFavorite(foodId: number): boolean {
    return this.favoritesSubject.value.includes(foodId);
  }

  getFavoriteFoods(): Observable<FoodItem[]> {
    return this.getAllFoods().pipe(
      map((foods) => foods.filter((f) => this.favoritesSubject.value.includes(f.id))),
    );
  }

  getCategories(): Observable<string[]> {
    return this.getAllFoods().pipe(map((foods) => [...new Set(foods.map((f) => f.category))]));
  }
}
