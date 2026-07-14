import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone:true,
  imports:[CommonModule],
  template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <span>🍽️</span>
          <strong>FoodieHub</strong>
          <p>Delivering happiness, one meal at a time.</p>
        </div>
        <div class="footer-links">
          <h4>Quick Links</h4>
          <a routerLink="/customer/dashboard">Menu</a>
          <a routerLink="/customer/offers">Offers</a>
          <a routerLink="/customer/order-history">My Orders</a>
        </div>
        <div class="footer-contact">
          <h4>Contact</h4>
          <p>📞 1800-FOODIE</p>
          <p>✉️ support@foodiehub.com</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 FoodieHub. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [
    `
      .footer {
        background: #1a1a2e;
        color: #ccc;
        padding: 2rem 0 0;
        margin-top: 3rem;
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          gap: 3rem;
          padding: 0 2rem 2rem;
          flex-wrap: wrap;
          .footer-brand {
            flex: 2;
            span {
              font-size: 2rem;
            }
            strong {
              display: block;
              font-size: 1.2rem;
              color: #ff6b35;
            }
            p {
              color: #aaa;
              margin-top: 0.5rem;
            }
          }
          .footer-links,
          .footer-contact {
            flex: 1;
            h4 {
              color: white;
              margin-bottom: 0.8rem;
            }
            a,
            p {
              display: block;
              color: #aaa;
              text-decoration: none;
              margin-bottom: 0.4rem;
              &:hover {
                color: #ff6b35;
              }
            }
          }
        }
        .footer-bottom {
          border-top: 1px solid #333;
          text-align: center;
          padding: 1rem;
          font-size: 0.85rem;
          color: #666;
        }
      }
    `,
  ],
})
export class FooterComponent {}
