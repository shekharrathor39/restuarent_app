import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, FoodItem, Cart } from '..';
import { CouponService } from './coupon';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>(this.loadCart());
  cart$ = this.cartSubject.asObservable();

  constructor(private CouponService: CouponService) {}

  private loadCart(): Cart {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : { items: [], discount: 0 };
  }

  private saveCart(cart: Cart): void {
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  get cart(): Cart {
    return this.cartSubject.value;
  }

  get itemCount(): number {
    return this.cart.items.reduce((sum, i) => sum + i.quantity, 0);
  }

  get subtotal(): number {
    return this.cart.items.reduce((sum, i) => sum + i.food.price * i.quantity, 0);
  }

  get total(): number {
    return Math.max(0, this.subtotal - this.cart.discount);
  }

  addItem(food: FoodItem): void {
    const cart = { ...this.cart };
    const existing = cart.items.find((i) => i.food.id === food.id);
    if (existing) {
      existing.quantity++;
    } else {
      cart.items = [...cart.items, { food, quantity: 1 }];
    }
    this.saveCart(cart);
  }

  increaseQuantity(foodId: number): void {
    const cart = { ...this.cart };
    const item = cart.items.find((i) => i.food.id === foodId);
    if (item) {
      item.quantity++;
      this.saveCart(cart);
    }
  }

  decreaseQuantity(foodId: number): void {
    const cart = { ...this.cart };
    const item = cart.items.find((i) => i.food.id === foodId);
    if (item) {
      item.quantity--;
      if (item.quantity <= 0) cart.items = cart.items.filter((i) => i.food.id !== foodId);
      this.saveCart(cart);
    }
  }

  removeItem(foodId: number): void {
    const cart = { ...this.cart };
    cart.items = cart.items.filter((i) => i.food.id !== foodId);
    this.saveCart(cart);
  }

  applyCoupon(code: string): { success: boolean; message: string } {
    const coupon = this.CouponService.validateCoupon(code, this.subtotal);
    if (!coupon.valid) return { success: false, message: coupon.message };

    const discount =
      coupon.coupon!.type === 'percentage'
        ? (this.subtotal * coupon.coupon!.discount) / 100
        : coupon.coupon!.discount;

    const cart = { ...this.cart, couponCode: code, discount };
    this.saveCart(cart);
    return { success: true, message: `Coupon applied! You saved ₹${discount}` };
  }

  removeCoupon(): void {
    const cart = { ...this.cart, couponCode: undefined, discount: 0 };
    this.saveCart(cart);
  }

  clearCart(): void {
    this.saveCart({ items: [], discount: 0 });
  }
}
