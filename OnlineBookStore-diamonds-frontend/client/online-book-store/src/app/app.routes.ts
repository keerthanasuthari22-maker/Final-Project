import { Routes } from '@angular/router';

import { LoginComponent } from './auth/components/login/login';
import { DashboardComponent } from './dashboard/components/user-dashboard/user-dashboard';
import { AdminDashboardComponent } from './admin/components/admin-dashboard/admin-dashboard';
import { UserManagementComponent } from './admin/components/user-management/user-management';
import { BookManagementComponent } from './admin/components/book-management/book-management';
import { OrderManagementComponent } from './admin/components/order-management/order-management';
import { WishlistComponent } from './wishlist/wishlist';
import { CartComponent } from './cart/cart';
import { ProfileComponent } from './profile/profile';
import { PaymentComponent } from './payment/payment';
import { ChartsComponent } from './admin/components/charts/charts';
import { RegisterComponent } from './auth/components/register/register';

export const AppRoutes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth
  { path: 'login', component: LoginComponent },

  // User
  { path: 'user-dashboard', component: DashboardComponent },
  { path: 'wishlist', component: WishlistComponent },
  { path: 'cart', component: CartComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'payment', component: PaymentComponent },
  { path: 'register', component: RegisterComponent },


  // Admin
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'admin/user-management', component: UserManagementComponent },
  { path: 'admin/book-management', component: BookManagementComponent },
  { path: 'admin/order-management', component: OrderManagementComponent },
  { path: 'admin/charts', component: ChartsComponent }

];
