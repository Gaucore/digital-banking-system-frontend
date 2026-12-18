import { AdminDashboard } from './features/dashboard/admin/admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './features/dashboard/employee/employee-dashboard/employee-dashboard';
import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Login } from './features/authentication/login/login';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { EmployeeLayout } from './layouts/employee-layout/employee-layout';
import { CustomerLayout } from './layouts/customer-layout/customer-layout';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/authentication/login/login').then((m) => m.Login),
  },

  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard, roleGuard],
    data: {
      role: 'ADMIN',
    },
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/admin/admin-dashboard/admin-dashboard').then(
            (m) => m.AdminDashboard,
          ),
      },

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },

  {
    path: 'employee',
    component: EmployeeLayout,
    canActivate: [authGuard, roleGuard],
    data: { role: 'EMPLOYEE' },
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/employee/employee-dashboard/employee-dashboard').then(
            (m) => m.EmployeeDashboard,
          ),
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./features/customer/pages/customer-list/customer-list').then(
            (m) => m.CustomerList,
          ),
      },

      {
        path: 'customers/add',
        loadComponent: () =>
          import('./features/customer/pages/customer-add/customer-add').then((m) => m.CustomerAdd),
      },
      {
        path: 'accounts/open',
        loadComponent: () =>
          import('./features/account/pages/open-account/open-account').then((m) => m.OpenAccount),
      },
      {
        path: 'accounts/deposit',
        loadComponent: () =>
          import('./features/transaction/pages/deposit/deposit').then((m) => m.Deposit),
      },
      {
        path: 'accounts/withdraw',
        loadComponent: () =>
          import('./features/transaction/pages/withdraw/withdraw').then((m) => m.Withdraw),
      },
      {
        path: 'accounts/transfer',
        loadComponent: () =>
          import('./features/transaction/pages/transfer/transfer').then((m) => m.Transfer),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/employee-profile/employee-profile').then((m) => m.EmployeeProfile),
      },
      {
        path: 'internetbaking',
        loadComponent: () =>
          import('./features/internet-banking/internet-banking').then((m) => m.InternetBanking),
      },
       {
        path: 'loans/dashboard',
        loadComponent: () =>
          import('./features/loan/employee/loan_dashboard/loan_dashboard').then((m) => m.LoanDashboard),
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },

  {
    path: 'customer',
    component: CustomerLayout,
    canActivate: [authGuard, roleGuard],
    data: {
      role: 'CUSTOMER',
    },
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/customer/customer-dashboard/customer-dashboard').then(
            (m) => m.CustomerDashboard,
          ),
      },

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];
