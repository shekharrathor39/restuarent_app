import { Component, OnInit } from '@angular/core';
import { Order, OrderStatus } from '../..';
import { OrderService } from '../../services/order';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-manage-orders',
  standalone: false,
  templateUrl: './manage-orders.html',
  styleUrl: './manage-orders.scss',
})
export class ManageOrders implements OnInit {
  allOrders: Order[] = [];
  filteredOrders: Order[] = [];
  selectedStatus: string = 'all';
  expandedOrderId: string | null = null;

  statusOptions = [
    { value: 'all', label: 'All Orders' },
    { value: 'placed', label: 'New Orders' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'preparing', label: 'Preparing' },
    { value: 'ready', label: 'Ready' },
    { value: 'out_for_delivery', label: 'Out for Delivery' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'rejected', label: 'Rejected' },
  ];

  nextStatusMap: Partial<Record<OrderStatus, OrderStatus>> = {
    placed: 'accepted',
    accepted: 'preparing',
    preparing: 'ready',
    ready: 'out_for_delivery',
    out_for_delivery: 'delivered',
  };

  nextStatusLabels: Partial<Record<OrderStatus, string>> = {
    placed: 'Accept Order',
    accepted: 'Start Preparing',
    preparing: 'Mark Ready',
    ready: 'Out for Delivery',
    out_for_delivery: 'Mark Delivered',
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
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.allOrders = [...this.orderService.allOrders].reverse();
    this.filter();
  }

  filter(): void {
    this.filteredOrders =
      this.selectedStatus === 'all'
        ? this.allOrders
        : this.allOrders.filter((o) => o.status === this.selectedStatus);
  }

  advanceStatus(order: Order): void {
    const next = this.nextStatusMap[order.status];
    if (!next) return;
    this.orderService.updateOrderStatus(order.id, next);
    this.snackBar.open(`Order ${order.id} → ${next}`, '', { duration: 2500 });
    this.loadOrders();
  }

  rejectOrder(order: Order): void {
    if (!confirm(`Reject order ${order.id}?`)) return;
    this.orderService.updateOrderStatus(order.id, 'rejected');
    this.snackBar.open(`Order ${order.id} rejected.`, '', { duration: 2500 });
    this.loadOrders();
  }

  toggleExpand(orderId: string): void {
    this.expandedOrderId = this.expandedOrderId === orderId ? null : orderId;
  }

  get newOrderCount(): number {
    return this.allOrders.filter((o) => o.status === 'placed').length;
  }

  getStatusCount(status: string): number {
    if (status === 'all') {
      return this.allOrders.length;
    }

    return this.allOrders.filter((order) => order.status === status).length;
  }
}
