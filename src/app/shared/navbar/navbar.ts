import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { User } from '../..';
import { AuthService } from '../../services/auth';
import { CartService } from '../../services/cart';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatChip } from '@angular/material/chips';
import { MatDivider, MatDividerModule } from '@angular/material/divider';
import { BrowserModule } from '@angular/platform-browser';
import { MatBadge } from '@angular/material/badge';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { CdkDragDrop, DragDropModule, moveItemInArray,  } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  standalone: true,
  styleUrls: ['./navbar.scss'],
  imports: [
    RouterLink,
    DragDropModule,
    MatIcon,
    MatMenu,
    MatChip,
    MatDivider,
    MatMenuTrigger,
    BrowserModule,
    MatBadge,
    MatToolbar,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    RouterLinkActive,
  ],
})
export class NavbarComponent implements OnInit {
  currentUser: User | null = null;
  cartCount = 0;
  isAdmin = false;

  constructor(
    public AuthService: AuthService,
    private CartService: CartService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.AuthService.currentUser$.subscribe((user) => {
      this.currentUser = user;
      this.isAdmin = user?.role === 'admin';
    });
    this.CartService.cart$.subscribe((cart) => {
      this.cartCount = cart.items.reduce((s, i) => s + i.quantity, 0);
    });
  }

  logout(): void {
    this.AuthService.logout();
  }

  goTo(path: string): void {
    this.router.navigate([path]);
  }
  navItems = [
    {
      title: 'Home',
      icon: 'home',
      route: '/customer/dashboard',
    },
    {
      title: 'Offers',
      icon: 'local_offer',
      route: '/customer/offers',
    },
    {
      title: 'Favorites',
      icon: 'favorite',
      route: '/customer/favorites',
    },
    {
      title: 'Orders',
      icon: 'receipt_long',
      route: '/customer/order-history',
    },
  ];
  drop(event: CdkDragDrop<any[]>) {
    moveItemInArray(this.navItems, event.previousIndex, event.currentIndex);
  }

  adminNavItems = [
    {
      title: 'Dashboard',
      route: '/admin/dashboard',
    },
    {
      title: 'Food',
      route: '/admin/manage-food',
    },
    {
      title: 'Orders',
      route: '/admin/manage-orders',
    },
    {
      title: 'Coupons',
      route: '/admin/manage-coupons',
    },
    {
      title: 'Reports',
      route: '/admin/reports',
    },
  ];
  dropAdmin(event: CdkDragDrop<any[]>) {
    moveItemInArray(this.adminNavItems, event.previousIndex, event.currentIndex);
  }
}
