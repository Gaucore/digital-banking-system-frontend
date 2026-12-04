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
        title: 'Add Customer',
        icon: 'person_add',
        route: '/customer/add',
      },
      {
        title: 'Customer List',
        icon: 'list',
        route: '/customer/list',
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
        route: '/account/open',
      },
      {
        title: 'Deposit',
        icon: 'payments',
        route: '/account/deposit',
      },
      {
        title: 'Withdraw',
        icon: 'money_off',
        route: '/account/withdraw',
      },
      {
        title: 'Transfer',
        icon: 'swap_horiz',
        route: '/account/transfer',
      },
    ],
  },

  {
    title: 'Loans',
    icon: 'request_quote',
    route: '/loan',
  },

  {
    title: 'Profile',
    icon: 'person',
    route: '/employee/profile',
  },
];
