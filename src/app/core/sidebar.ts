import { SidebarMenu } from './models/sidebar-menu';

export const MENU: SidebarMenu[] = [
  // {
  //   title: 'Dashboard',
  //   icon: 'dashboard',
  //   route: '/dashboard',
  // },
  {
    title: 'Employees',
    icon: 'badge',
    expanded: false,
    children: [
      {
        title: 'Add Employee',
        icon: 'person_add',
        route: '/admin/employeecreate',
      },
      {
        title: 'Employee List',
        icon: 'list',
        route: '/admin/employeelist',
      },
    ],
  },
];
