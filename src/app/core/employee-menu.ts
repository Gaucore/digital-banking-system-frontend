import { SidebarMenu } from './models/sidebar-menu';

export const EMPLOYEE_MENU: SidebarMenu[] = [
  {
    title: 'Dashboard',
    icon: 'dashboard',
    route: '/employee/dashboard',
  },

  {
    title: 'Customers',
    icon: 'groups',
    expanded: false,
    children: [
      {
        title: 'Customer List',
        icon: 'list',
        route: '/employee/customers',
      },
      {
        title: 'Add Customer',
        icon: 'person_add',
        route: '/employee/customers/add',
      },
      {
        title: 'Internet Banking',
        icon: 'person_add',
        route: '/employee/internetbaking',
      },
    ],
  },

  {
    title: 'Accounts',
    icon: 'account_balance',
    expanded: false,
    children: [
      {
        title: 'Open Account',
        icon: 'add_circle',
        route: '/employee/accounts/open',
      },
      {
        title: 'Deposit',
        icon: 'payments',
        route: '/employee/accounts/deposit',
      },
      {
        title: 'Withdraw',
        icon: 'money_off',
        route: '/employee/accounts/withdraw',
      },
      {
        title: 'Transfer',
        icon: 'swap_horiz',
        route: '/employee/accounts/transfer',
      },
    ],
  },

  {
    title: 'Loans',
    icon: 'request_quote',
    expanded: false,
    children: [
      {
        title: 'Dashboard',
        icon: 'dashboard',
        route: '/employee/loans/dashboard',
      },
      {
        title: 'Pending Loans',
        icon: 'hourglass_top',
        route: '/employee/loans/pending',
      },
      {
        title: 'Approved Loans',
        icon: 'verified',
        route: '/employee/loans/approved',
      },
      {
        title: 'Disbursed Loans',
        icon: 'account_balance_wallet',
        route: '/employee/loans/disbursed',
      },
      {
        title: 'Closed Loans',
        icon: 'task_alt',
        route: '/employee/loans/closed',
      },
    ],
  },
  {
    title: 'Profile',
    icon: 'person',
    route: '/employee/profile',
  },
];
