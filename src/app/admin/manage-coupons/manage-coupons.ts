import { Component } from '@angular/core';


interface ManageCoupon {
  id: number;
  code: string;
  discount: number;
  expiry: string;
  active: boolean;
  usageCount: number;
}

@Component({
  selector: 'app-manage-coupons',
  standalone: false,
  templateUrl: './manage-coupons.html',
  styleUrl: './manage-coupons.scss',
})
export class ManageCoupons {
   couponCode = '';
  discount = 10;
  expiry = '';

  coupons: ManageCoupon[] = [
    {
      id: 1,
      code: 'WELCOME20',
      discount: 20,
      expiry: '2026-12-31',
      active: true,
      usageCount: 124
    },
    {
      id: 2,
      code: 'PIZZA50',
      discount: 50,
      expiry: '2026-10-10',
      active: true,
      usageCount: 68
    }
  ];

  createCoupon() {
    if (!this.couponCode || !this.expiry) return;

    this.coupons.unshift({
      id: Date.now(),
      code: this.couponCode.toUpperCase(),
      discount: this.discount,
      expiry: this.expiry,
      active: true,
      usageCount: 0
    });

    this.couponCode = '';
    this.discount = 10;
    this.expiry = '';
  }

  toggleCoupon(coupon: ManageCoupon) {
    coupon.active = !coupon.active;
  }

  deleteCoupon(id: number) {
    this.coupons = this.coupons.filter(c => c.id !== id);
  }
}

