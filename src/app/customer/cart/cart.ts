import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart';
import { Cart } from '../..';
 
@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class CartComponent implements OnInit {
  cart!: Cart;
  couponInput = '';
  couponApplied = false;
  couponMessage = '';

  constructor(
    public cartService: CartService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe((c) => {
      this.cart = c;
      this.couponApplied = !!c.couponCode;
      if (c.couponCode) this.couponInput = c.couponCode;
    });
  }

  applyCoupon(): void {
    const result = this.cartService.applyCoupon(this.couponInput);
    this.couponMessage = result.message;
    this.snackBar.open(result.message, '', {
      duration: 3000,
      panelClass: result.success ? 'success-snack' : 'error-snack',
    });
  }

  removeCoupon(): void {
    this.cartService.removeCoupon();
    this.couponInput = '';
    this.couponMessage = '';
  }

  checkout(): void {
    this.router.navigate(['/customer/checkout']);
  }
}
 