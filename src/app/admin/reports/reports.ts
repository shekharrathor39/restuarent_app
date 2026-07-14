import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order';
import { Order } from '../..';

@Component({
  selector: 'app-reports',
  standalone: false,
  templateUrl: './reports.html',
  styleUrl: './reports.scss',
})
export class Reports implements OnInit {
  activeTab = 0;

  // Sales
  totalRevenue = 0;
  totalOrders = 0;
  avgOrderValue = 0;
  deliveredOrders = 0;

  // Order breakdown
  ordersByStatus: { status: string; count: number; color: string }[] = [];

  // Top items
  topItems: { name: string; count: number; revenue: number }[] = [];

  // Customer report
  customerData: { name: string; orders: number; spent: number }[] = [];

  // Monthly sales (mock)
  monthlySales: { month: string; revenue: number; orders: number }[] = [];

  orders: Order[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.orders = this.orderService.allOrders;
    this.buildSalesReport();
    this.buildOrderReport();
    this.buildCustomerReport();
    this.buildMonthlySales();
  }

  buildSalesReport(): void {
    const delivered = this.orders.filter((o) => o.status === 'delivered');
    this.totalRevenue = delivered.reduce((s, o) => s + o.total, 0);
    this.totalOrders = this.orders.length;
    this.deliveredOrders = delivered.length;
    this.avgOrderValue = delivered.length ? Math.round(this.totalRevenue / delivered.length) : 0;

    // Top items by quantity sold
    const itemMap = new Map<string, { count: number; revenue: number }>();
    delivered.forEach((order) => {
      order.items.forEach((item) => {
        const key = item.food.name;
        const existing = itemMap.get(key) || { count: 0, revenue: 0 };
        itemMap.set(key, {
          count: existing.count + item.quantity,
          revenue: existing.revenue + item.food.price * item.quantity,
        });
      });
    });
    this.topItems = Array.from(itemMap.entries())
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  }

  buildOrderReport(): void {
    const statusColors: Record<string, string> = {
      placed: '#1976d2',
      accepted: '#388e3c',
      preparing: '#f57c00',
      ready: '#7b1fa2',
      out_for_delivery: '#0288d1',
      delivered: '#2e7d32',
      rejected: '#c62828',
    };
    const statusMap = new Map<string, number>();
    this.orders.forEach((o) => statusMap.set(o.status, (statusMap.get(o.status) || 0) + 1));
    this.ordersByStatus = Array.from(statusMap.entries()).map(([status, count]) => ({
      status,
      count,
      color: statusColors[status] || '#888',
    }));
  }

  buildCustomerReport(): void {
    const custMap = new Map<number, { name: string; orders: number; spent: number }>();
    this.orders.forEach((o) => {
      const existing = custMap.get(o.userId) || { name: `User #${o.userId}`, orders: 0, spent: 0 };
      custMap.set(o.userId, {
        name: existing.name,
        orders: existing.orders + 1,
        spent: existing.spent + o.total,
      });
    });
    this.customerData = Array.from(custMap.values()).sort((a, b) => b.spent - a.spent);
  }

  buildMonthlySales(): void {
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const now = new Date();
    this.monthlySales = months.map((month, i) => {
      const monthOrders = this.orders.filter((o) => {
        const d = new Date(o.createdAt);
        return (
          d.getMonth() === i && d.getFullYear() === now.getFullYear() && o.status === 'delivered'
        );
      });
      return {
        month,
        revenue: monthOrders.reduce((s, o) => s + o.total, 0),
        orders: monthOrders.length,
      };
    });
  }

  get barMaxRevenue(): number {
    return Math.max(...this.monthlySales.map((m) => m.revenue), 1);
  }
}
