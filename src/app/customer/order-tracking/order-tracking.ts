import { Component, OnDestroy, OnInit } from '@angular/core';
import { Order, OrderStatus } from '../..';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-order-tracking',
  standalone: false,
  templateUrl: './order-tracking.html',
  styleUrl: './order-tracking.scss',
})
export class OrderTracking implements OnInit, OnDestroy {
  order: Order | undefined;
  private sub: Subscription | null = null;

  steps: { status: OrderStatus; label: string; icon: string }[] = [
    { status: 'placed', label: 'Order Placed', icon: '📋' },
    { status: 'accepted', label: 'Accepted', icon: '✅' },
    { status: 'preparing', label: 'Preparing', icon: '👨‍🍳' },
    { status: 'ready', label: 'Ready', icon: '📦' },
    { status: 'out_for_delivery', label: 'Out for Delivery', icon: '🛵' },
    { status: 'delivered', label: 'Delivered', icon: '🎉' },
  ];

  statusOrder: OrderStatus[] = [
    'placed',
    'accepted',
    'preparing',
    'ready',
    'out_for_delivery',
    'delivered',
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.loadOrder(id);

    // Simulate order progression for demo
    let stepIndex = 0;
    this.sub = interval(4000).subscribe(() => {
      if (!this.order || this.order.status === 'delivered' || this.order.status === 'rejected') {
        this.sub?.unsubscribe();
        return;
      }
      stepIndex = this.statusOrder.indexOf(this.order.status);
      if (stepIndex < this.statusOrder.length - 1) {
        this.orderService.updateOrderStatus(id, this.statusOrder[stepIndex + 1]);
        this.loadOrder(id);
      }
    });
  }

  loadOrder(id: string): void {
    this.order = this.orderService.getOrderById(id);
  }

  getStepIndex(status: OrderStatus): number {
    return this.statusOrder.indexOf(status);
  }

  get currentStepIndex(): number {
    return this.order ? this.getStepIndex(this.order.status) : 0;
  }

  isComplete(status: OrderStatus): boolean {
    return this.getStepIndex(status) <= this.currentStepIndex;
  }

  viewHistory(): void {
    this.router.navigate(['/customer/order-history']);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
