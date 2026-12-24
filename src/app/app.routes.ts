import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { EmployeeLayout } from './layouts/employee-layout/employee-layout';
import { CustomerLayout } from './layouts/customer-layout/customer-layout';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/authentication/login/login').then((m) => m.Login),
  },
  {
    path: 'customer/login',
    loadComponent: () =>
      import('./features/authentication/customer-login/customer-login').then(
        (m) => m.CustomerLogin,
      ),
  },

  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard, roleGuard],
    data: { role: 'ADMIN' },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'employeecreate',
        loadComponent: () =>
          import('./features/admin-screen/employee-create/employee-create').then(
            (m) => m.EmployeeCreate,
          ),
      },
      {
        path: 'employeelist',
        loadComponent: () =>
          import('./features/admin-screen/employee-list/employee-list').then((m) => m.EmployeeList),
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
          import('./features/employee-screen/employee-dashboard/employee-dashboard').then(
            (m) => m.EmployeeDashboard,
          ),
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./features/employee-screen/pages/customer-list/customer-list').then(
            (m) => m.CustomerList,
          ),
      },
      {
        path: 'customers/add',
        loadComponent: () =>
          import('./features/employee-screen/pages/customer-add/customer-add').then(
            (m) => m.CustomerAdd,
          ),
      },
      {
        path: 'accounts/open',
        loadComponent: () =>
          import('./features/employee-screen/open-account/open-account').then((m) => m.OpenAccount),
      },
      {
        path: 'accounts/deposit',
        loadComponent: () =>
          import('./features/employee-screen/pages/deposit/deposit').then((m) => m.Deposit),
      },
      {
        path: 'accounts/withdraw',
        loadComponent: () =>
          import('./features/employee-screen/pages/withdraw/withdraw').then((m) => m.Withdraw),
      },
      {
        path: 'accounts/transfer',
        loadComponent: () =>
          import('./features/employee-screen/pages/transfer/transfer').then((m) => m.Transfer),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/employee-screen/employee-profile/employee-profile').then(
            (m) => m.EmployeeProfile,
          ),
      },
      {
        path: 'internetbaking',
        loadComponent: () =>
          import('./features/employee-screen/internet-banking/internet-banking').then(
            (m) => m.InternetBanking,
          ),
      },
      {
        path: 'loans/dashboard',
        loadComponent: () =>
          import('./features/employee-screen/loan/employee/loan_dashboard/loan_dashboard').then(
            (m) => m.LoanDashboard,
          ),
      },
      {
        path: 'loans/pending',
        loadComponent: () =>
          import('./features/employee-screen/loan/employee/pending-loans/pending-loans').then(
            (m) => m.PendingLoans,
          ),
      },
      {
        path: 'loans/approved',
        loadComponent: () =>
          import('./features/employee-screen/loan/employee/approved-loans/approved-loans').then(
            (m) => m.ApprovedLoans,
          ),
      },
      {
        path: 'loans/disbursed',
        loadComponent: () =>
          import('./features/employee-screen/loan/employee/disbursed-loans/disbursed-loans').then(
            (m) => m.DisbursedLoans,
          ),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  {
    path: 'customer',
    component: CustomerLayout,
    canActivate: [authGuard, roleGuard],
    data: { role: 'CUSTOMER' },
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/customer-screen/dashboard/dashboard').then((m) => m.CustomerDashboard),
      },
      {
        path: 'accounts',
        loadComponent: () =>
          import('./features/customer-screen/account/account').then((m) => m.MyAccountsComponent),
      },
      {
        path: 'transactions',
        loadComponent: () =>
          import('./features/customer-screen/Transactions/Transactions').then(
            (m) => m.MyTransactionsComponent,
          ),
      },
      {
        path: 'statements',
        loadComponent: () =>
          import('./features/customer-screen/statement/statement').then((m) => m.Statement),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/customer-screen/profile/profile').then((m) => m.Profile),
      },
      {
        path: 'loans',
        loadComponent: () => import('./features/customer-screen/loan/loan').then((m) => m.Loan),
      },
      {
        path: 'menu',
        loadComponent: () => import('./features/customer-screen/menu/menu').then((m) => m.Menu),
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
