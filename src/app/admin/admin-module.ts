import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTabsModule } from '@angular/material/tabs';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { AdminDashboardComponent } from './dashboard/dashboard';
import { ManageFood } from './manage-food/manage-food';
import { ManageOrders } from './manage-orders/manage-orders';
import { ManageCoupons } from './manage-coupons/manage-coupons';
import { Reports } from './reports/reports';
import { SharedModule } from '../shared/shared-module';

const routes: Routes = [
  { path: 'dashboard', component: AdminDashboardComponent },
  { path: 'manage-food', component: ManageFood },
  { path: 'manage-orders', component: ManageOrders },
  { path: 'manage-coupons', component: ManageCoupons },
  { path: 'reports', component: Reports },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];

@NgModule({
  declarations: [ManageFood, ManageOrders, ManageCoupons, Reports],
  imports: [
    CommonModule,
    CommonModule,
    FormsModule,
    AdminDashboardComponent,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forChild(routes),
    MatTableModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    MatSnackBarModule,
    MatPaginatorModule,
    MatSortModule,
    MatSlideToggleModule,
    MatTabsModule,
    MatBadgeModule,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
})
export class AdminModule {}
