import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatStepperModule } from '@angular/material/stepper';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { FoodList } from './food-list/food-list';
import { FoodDetail } from './food-detail/food-detail';
import { CartComponent } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderTracking } from './order-tracking/order-tracking';
import { OrderHistory } from './order-history/order-history';

import { SharedModule } from '../shared/shared-module';
import { CustomerDashboardComponent } from './dashboard/dashboard';
import { FoodCardComponent } from '../shared/food-card/food-card';
import { FavoritesComponent } from './favorites/favorites';
import { OffersComponent } from './offers/offers';

const routes: Routes = [
  { path: 'dashboard', component: CustomerDashboardComponent },
  { path: 'food', component: FoodList },
  { path: 'food/:id', component: FoodDetail },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: Checkout },
  { path: 'order-tracking/:id', component: OrderTracking },
  { path: 'order-history', component: OrderHistory },
  { path: 'favorites', component: FavoritesComponent },
  { path: 'offers', component: OffersComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];

@NgModule({
  declarations: [
    FoodList,
    FoodDetail,
    CartComponent,
    Checkout,
    OrderTracking,
    OrderHistory,
    FavoritesComponent,
    OffersComponent,
  ],
  imports: [
    CommonModule,
    CustomerDashboardComponent,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forChild(routes),
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatStepperModule,
    MatBadgeModule,
    MatDialogModule,
    MatSnackBarModule,
    MatListModule,
    MatExpansionModule,
    MatTableModule,
    RouterLink,
    MatTabsModule,
    FoodCardComponent,
  ],
})
export class CustomerModule {}
