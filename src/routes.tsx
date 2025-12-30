import DashboardPage from './pages/DashboardPage';
import CompaniesPage from './pages/CompaniesPage';
import CompanyDetailPage from './pages/CompanyDetailPage';
import ClientsPage from './pages/ClientsPage';
import SkillsPage from './pages/SkillsPage';
import TodosPage from './pages/TodosPage';
import PasswordsPage from './pages/PasswordsPage';
import FinancePage from './pages/FinancePage';
import ReportsPage from './pages/ReportsPage';
import LoginPage from './pages/LoginPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Login',
    path: '/login',
    element: <LoginPage />,
    visible: false,
  },
  {
    name: 'Dashboard',
    path: '/',
    element: <DashboardPage />,
  },
  {
    name: 'Companies',
    path: '/companies',
    element: <CompaniesPage />,
  },
  {
    name: 'Company Detail',
    path: '/companies/:id',
    element: <CompanyDetailPage />,
    visible: false,
  },
  {
    name: 'Clients',
    path: '/clients',
    element: <ClientsPage />,
  },
  {
    name: 'Skills',
    path: '/skills',
    element: <SkillsPage />,
  },
  {
    name: 'Todos',
    path: '/todos',
    element: <TodosPage />,
  },
  {
    name: 'Passwords',
    path: '/passwords',
    element: <PasswordsPage />,
  },
  {
    name: 'Finance',
    path: '/finance',
    element: <FinancePage />,
  },
  {
    name: 'Reports',
    path: '/reports',
    element: <ReportsPage />,
  },
];

export default routes;
