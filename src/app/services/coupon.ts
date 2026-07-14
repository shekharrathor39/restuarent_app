import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Coupon } from '..';

const DEFAULT_COUPONS: Coupon[] = [
  {
    id: 1,
    code: 'WELCOME20',
    discount: 20,
    type: 'percentage',
    minOrder: 200,
    expiryDate: new Date('2025-12-31'),
    isActive: true,
  },
  {
    id: 2,
    code: 'FLAT50',
    discount: 50,
    type: 'flat',
    minOrder: 300,
    expiryDate: new Date('2025-12-31'),
    isActive: true,
  },
  {
    id: 3,
    code: 'SAVE10',
    discount: 10,
    type: 'percentage',
    minOrder: 150,
    expiryDate: new Date('2025-12-31'),
    isActive: true,
  },
  {
    id: 4,
    code: 'BIGSAVE',
    discount: 100,
    type: 'flat',
    minOrder: 500,
    expiryDate: new Date('2025-12-31'),
    isActive: true,
  },
];

@Injectable({ providedIn: 'root' })
export class CouponService {
  private couponsSubject = new BehaviorSubject<Coupon[]>(
    JSON.parse(localStorage.getItem('coupons') || JSON.stringify(DEFAULT_COUPONS)),
  );
  coupons$ = this.couponsSubject.asObservable();

  get coupons(): Coupon[] {
    return this.couponsSubject.value;
  }

  private save(coupons: Coupon[]): void {
    localStorage.setItem('coupons', JSON.stringify(coupons));
    this.couponsSubject.next(coupons);
  }

  validateCoupon(
    code: string,
    orderTotal: number,
  ): { valid: boolean; message: string; coupon?: Coupon } {
    const coupon = this.coupons.find((c) => c.code.toUpperCase() === code.toUpperCase());
    if (!coupon) return { valid: false, message: 'Invalid coupon code' };
    if (!coupon.isActive) return { valid: false, message: 'Coupon is no longer active' };
    if (new Date(coupon.expiryDate) < new Date())
      return { valid: false, message: 'Coupon has expired' };
    if (orderTotal < coupon.minOrder)
      return { valid: false, message: `Minimum order ₹${coupon.minOrder} required` };
    return { valid: true, message: 'Coupon applied!', coupon };
  }

  addCoupon(coupon: Omit<Coupon, 'id'>): void {
    const newCoupon = { ...coupon, id: Date.now() };
    this.save([...this.coupons, newCoupon]);
  }

  updateCoupon(id: number, data: Partial<Coupon>): void {
    this.save(this.coupons.map((c) => (c.id === id ? { ...c, ...data } : c)));
  }

  deleteCoupon(id: number): void {
    this.save(this.coupons.filter((c) => c.id !== id));
  }
}
