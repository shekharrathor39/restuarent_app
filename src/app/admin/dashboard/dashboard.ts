import { Component } from '@angular/core';
import { FoodCardComponent } from '../../shared/food-card/food-card';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class AdminDashboardComponent {
  stats = [
    {
      title: 'Total Orders',
      value: 248,
      icon: '🛒',
      color: '#4CAF50'
    },
    {
      title: 'Revenue',
      value: '₹45,600',
      icon: '💰',
      color: '#2196F3'
    },
    {
      title: 'Customers',
      value: 156,
      icon: '👥',
      color: '#FF9800'
    },
    {
      title: 'Active Tables',
      value: 18,
      icon: '🍽️',
      color: '#9C27B0'
    }
  ];

  recentOrders = [
    {
      id: '#1001',
      customer: 'Rahul Sharma',
      amount: '₹850',
      status: 'Completed'
    },
    {
      id: '#1002',
      customer: 'Priya Patel',
      amount: '₹420',
      status: 'Pending'
    },
    {
      id: '#1003',
      customer: 'Amit Shah',
      amount: '₹1290',
      status: 'Preparing'
    },
    {
      id: '#1004',
      customer: 'Neha Verma',
      amount: '₹670',
      status: 'Completed'
    }
  ];


}