import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { adminGuard } from './auth/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'plant', 
    loadComponent: () => import('./componentes/plant-list/plant-list.component').then(m => m.PlantListComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'plant/:id', 
    loadComponent: () => import('./componentes/plant-detail/plant-details.component').then(m => m.PlantDetailComponent),
    canActivate: [authGuard]
  },
  { 
    path: 'cart', 
    loadComponent: () => import('./componentes/cart/cart.component').then(m => m.CartComponent),
    canActivate: [authGuard]
  },
  { path: 'login', loadComponent: () => import('./componentes/login/login.component').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./componentes/register/register.component').then(m => m.RegisterComponent) },
  { 
    path: 'admin', 
    loadComponent: () => import('./admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    canActivate: [authGuard, adminGuard]
  },
];

