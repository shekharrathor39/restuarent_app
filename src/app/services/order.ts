import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Order, CartItem, Address, OrderStatus } from '..';
import { AuthService } from '../services/auth';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private ordersSubject = new BehaviorSubject<Order[]>(
    JSON.parse(localStorage.getItem('orders') || '[]'),
  );
  orders$ = this.ordersSubject.asObservable();

  constructor(private authService: AuthService) {}

  private save(orders: Order[]): void {
    localStorage.setItem('orders', JSON.stringify(orders));
    this.ordersSubject.next(orders);
  }

  get allOrders(): Order[] {
    return this.ordersSubject.value;
  }

  getMyOrders(): Order[] {
    return this.allOrders.filter((o) => o.userId === this.authService.currentUser?.id);
  }

  getOrderById(id: string): Order | undefined {
    return this.allOrders.find((o) => o.id === id);
  }

  placeOrder(
    items: CartItem[],
    address: Address,
    paymentMethod: Order['paymentMethod'],
    total: number,
    discount: number,
  ): Order {
    const order: Order = {
      id: 'ORD' + Date.now(),
      userId: this.authService.currentUser!.id,
      items,
      address,
      paymentMethod,
      status: 'placed',
      total,
      discount,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.save([...this.allOrders, order]);
    return order;
  }

  updateOrderStatus(orderId: string, status: OrderStatus): void {
    const orders = this.allOrders.map((o) =>
      o.id === orderId ? { ...o, status, updatedAt: new Date() } : o,
    );
    this.save(orders);
  }

  getOrdersByStatus(status: OrderStatus): Order[] {
    return this.allOrders.filter((o) => o.status === status);
  }

  // Admin: get all orders grouped
  getOrderStats(): { total: number; pending: number; delivered: number; revenue: number } {
    const orders = this.allOrders;
    return {
      total: orders.length,
      pending: orders.filter((o) => !['delivered', 'rejected'].includes(o.status)).length,
      delivered: orders.filter((o) => o.status === 'delivered').length,
      revenue: orders.filter((o) => o.status === 'delivered').reduce((s, o) => s + o.total, 0),
    };
  }
}
