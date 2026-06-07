import { createRouter, createWebHistory } from 'vue-router';
import AuthLayout from '../layouts/AuthLayout.vue';
import MainLayout from '../layouts/MainLayout.vue';
import Login from '../views/auth/Login.vue';

const routes = [
  {
    path: '/',
    component: AuthLayout,
    children: [
      {
        path: '',
        name: 'login',
        component: Login,
        meta: {
          preTitle: 'Authentication',
          title: 'Login',
        }
      },
    ],
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: MainLayout,
    children: [
      {
        path: 'overview',
        name: 'overview',
        component: () => import('../views/dashboard/DashboardOverview.vue'),
        meta: {
          preTitle: 'Dashboard',
          title: 'Overview',
        },
      },
      {
        path: 'analytics',
        name: 'analytics',
        component: () => import('../views/dashboard/DashboardAnalytics.vue'),
        meta: {
          preTitle: 'Dashboard',
          title: 'Analytic',
        },
      },
    ],
  },
  {
    path: '/erp',
    name: 'erp',
    component: MainLayout,
    children: [
      {
        path: 'company',
        name: 'company',
        component: () => import('../views/erp/ErpCompany.vue'),
        meta: {
          preTitle: 'ERP',
          title: 'Company',
        },
      },
      {
        path: 'merchant',
        name: 'merchant',
        component: () => import('../views/erp/ErpMerchant.vue'),
        meta: {
          preTitle: 'ERP',
          title: 'Merchant',
        },
      },
      {
        path: 'warehouse',
        name: 'warehouse',
        component: () => import('../views/erp/ErpWarehouse.vue'),
        meta: {
          preTitle: 'ERP',
          title: 'Warehouse',
        },
      },
      {
        path: 'department',
        name: 'department',
        component: () => import('../views/erp/ErpDepartment.vue'),
        meta: {
          preTitle: 'ERP',
          title: 'Department',
        },
      },
    ],
  },
];

const router = createRouter({
  linkActiveClass: "bg-blue text-light",
  history: createWebHistory(),
  routes,
});

// This is the new part!
router.afterEach((to) => {
  // Use next tick to ensure DOM is updated
  // and then set the document title.
  document.title = `${to.meta.title || 'Untitled'} | Lanara`;
});

export default router;
