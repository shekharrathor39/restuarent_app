import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Coupon } from '../..';
import { CouponService } from '../../services/coupon';

@Component({
  selector: 'app-offers',
  template: `
    <div class="offers-page">
      <h1 class="page-title">🏷️ Offers & Coupons</h1>
      <div class="coupons-grid">
        <div class="coupon-card" *ngFor="let c of coupons">
          <div class="coupon-left">
            <div class="coupon-tag">
              {{ c.type === 'percentage' ? c.discount + '% OFF' : '₹' + c.discount + ' OFF' }}
            </div>
            <div class="coupon-min">Min. order ₹{{ c.minOrder }}</div>
          </div>
          <div class="coupon-right">
            <div class="coupon-code">{{ c.code }}</div>
            <div class="coupon-expiry">Valid till {{ c.expiryDate | date: 'mediumDate' }}</div>
            <button mat-stroked-button color="primary" (click)="copy(c.code)">Copy Code</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .offers-page {
        max-width: 900px;
        margin: 0 auto;
        padding: 1.5rem 1rem 3rem;
      }
      .page-title {
        font-size: 1.6rem;
        font-weight: 700;
        margin-bottom: 1.5rem;
      }
      .coupons-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 1.2rem;
      }
      .coupon-card {
        background: white;
        border-radius: 16px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        display: flex;
        overflow: hidden;
        border: 1.5px dashed #ffb74d;
        .coupon-left {
          background: linear-gradient(135deg, #ff6b35, #f7931e);
          color: white;
          padding: 1.2rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          min-width: 110px;
          .coupon-tag {
            font-size: 1.1rem;
            font-weight: 800;
            text-align: center;
          }
          .coupon-min {
            font-size: 0.75rem;
            opacity: 0.9;
            text-align: center;
            margin-top: 0.3rem;
          }
        }
        .coupon-right {
          padding: 1rem 1.2rem;
          flex: 1;
          .coupon-code {
            font-size: 1.3rem;
            font-weight: 800;
            letter-spacing: 2px;
            color: #333;
          }
          .coupon-expiry {
            font-size: 0.8rem;
            color: #888;
            margin: 0.3rem 0 0.8rem;
          }
        }
      }
    `,
  ],
  standalone: false,
})
export class OffersComponent implements OnInit {
  coupons: Coupon[] = [];

  constructor(
    private couponService: CouponService,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.couponService.coupons$.subscribe((c) => (this.coupons = c.filter((x) => x.isActive)));
  }

  copy(code: string): void {
    navigator.clipboard.writeText(code);
    this.snackBar.open(`Code "${code}" copied!`, '', { duration: 2000 });
  }
}
