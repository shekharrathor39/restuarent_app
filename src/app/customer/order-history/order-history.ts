import { Component, OnInit } from '@angular/core';
import { Order } from '../..';
import { OrderService } from '../../services/order';
import { Router,  } from '@angular/router';

@Component({
  selector: 'app-order-history',
  standalone: false,
  templateUrl: './order-history.html',
  styleUrl: './order-history.scss',
})
export class OrderHistory implements OnInit {
  orders: Order[] = [];

  statusLabels: Record<string, string> = {
    placed: 'Order Placed',
    accepted: 'Accepted',
    preparing: 'Preparing',
    ready: 'Ready',
    out_for_delivery: 'Out for Delivery',
    delivered: 'Delivered',
    rejected: 'Rejected',
  };

  statusColors: Record<string, string> = {
    placed: '#1976d2',
    accepted: '#388e3c',
    preparing: '#f57c00',
    ready: '#7b1fa2',
    out_for_delivery: '#0288d1',
    delivered: '#2e7d32',
    rejected: '#c62828',
  };

  constructor(
    private orderService: OrderService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.orders = this.orderService.getMyOrders().reverse();
  }

  track(orderId: string): void {
    this.router.navigate(['/customer/order-tracking', orderId]);
  }

  reorder(order: Order): void {
    this.router.navigate(['/customer/food']);
  }
}
