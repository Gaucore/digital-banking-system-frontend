import { SidebarMenu } from './models/sidebar-menu';

export const CUSTOMER_MENU: SidebarMenu[] = [
  {
    title: 'Dashboard',
    icon: 'dashboard',
    route: '/customer/dashboard',
  },

  {
    title: 'My Accounts',
    icon: 'account_balance',
    route: '/customer/accounts',
  },

  {
    title: 'Transfer',
    icon: 'swap_horiz',
    route: '/customer/transfer',
  },

  {
    title: 'Transactions',
    icon: 'receipt_long',
    route: '/customer/transactions',
  },

  {
    title: 'Fixed Deposit',
    icon: 'savings',
    route: '/customer/fd',
  },

  {
    title: 'Loan',
    icon: 'request_quote',
    route: '/customer/loans',
  },

  {
    title: 'Profile',
    icon: 'person',
    route: '/customer/profile',
  },
  // {
  //   title: 'Statement',
  //   icon: 'person',
  //   route: '/customer/statements',
  // },
];

export const CUSTOMER_BOTTOM_MENU: SidebarMenu[] = [
  {
    title: 'Dashboard',
    icon: 'dashboard',
    route: '/customer/dashboard',
  },

  {
    title: 'My Accounts',
    icon: 'account_balance',
    route: '/customer/accounts',
  },
  {
    title: 'Transactions',
    icon: 'receipt_long',
    route: '/customer/transactions',
  },
  {
    title: 'Profile',
    icon: 'person',
    route: '/customer/profile',
  },
];
