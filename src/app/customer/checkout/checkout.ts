import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../../services/cart';
import { OrderService } from '../../services/order';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Address } from '../../';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout implements OnInit {
  addressForm: FormGroup;
  paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking' = 'cod';
  savedAddresses: Address[] = [];
  selectedAddressId: number | null = null;
  useNewAddress = false;
  processing = false;

  // paymentOptions = [
  //   { value: 'cod', label: 'Cash on Delivery', icon: '💵' },
  //   { value: 'upi', label: 'UPI', icon: '📱' },
  //   { value: 'card', label: 'Credit / Debit Card', icon: '💳' },
  //   { value: 'netbanking', label: 'Net Banking', icon: '🏦' },
  // ];
  paymentOptions: {
    value: 'cod' | 'upi' | 'card' | 'netbanking';
    label: string;
    icon: string;
  }[] = [
    { value: 'cod', label: 'Cash on Delivery', icon: '💵' },
    { value: 'upi', label: 'UPI', icon: '📱' },
    { value: 'card', label: 'Credit / Debit Card', icon: '💳' },
    { value: 'netbanking', label: 'Net Banking', icon: '🏦' },
  ];

  constructor(
    private fb: FormBuilder,
    public cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {
    this.addressForm = this.fb.group({
      label: ['Home', Validators.required],
      street: ['', Validators.required],
      city: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    });
  }

  ngOnInit(): void {
    if (this.cartService.cart.items.length === 0) {
      this.router.navigate(['/customer/cart']);
      return;
    }
    this.savedAddresses = this.authService.currentUser?.addresses || [];
    if (this.savedAddresses.length > 0) {
      const def = this.savedAddresses.find((a) => a.isDefault) || this.savedAddresses[0];
      this.selectedAddressId = def.id;
    } else {
      this.useNewAddress = true;
    }
  }

  getSelectedAddress(): Address | null {
    if (this.useNewAddress) {
      if (this.addressForm.invalid) return null;
      return { id: Date.now(), ...this.addressForm.value, isDefault: false };
    }
    return this.savedAddresses.find((a) => a.id === this.selectedAddressId) || null;
  }

  placeOrder(): void {
    const address = this.getSelectedAddress();
    if (!address) {
      this.snackBar.open('Please fill in a valid delivery address.', '', { duration: 3000 });
      return;
    }
    this.processing = true;
    setTimeout(() => {
      const order = this.orderService.placeOrder(
        this.cartService.cart.items,
        address,
        this.paymentMethod,
        this.cartService.total,
        this.cartService.cart.discount,
      );
      this.cartService.clearCart();
      this.router.navigate(['/customer/order-tracking', order.id]);
    }, 1500);
  }
}
