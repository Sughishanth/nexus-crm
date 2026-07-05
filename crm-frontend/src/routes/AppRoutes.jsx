import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import MainLayout from '../layouts/MainLayout';

import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';

import Dashboard from '../pages/dashboard/Dashboard';

import Leads from '../pages/leads/Leads';
import CreateLead from '../pages/leads/CreateLead';
import EditLead from '../pages/leads/EditLead';

import Customers from '../pages/customers/Customers';
import CreateCustomer from '../pages/customers/CreateCustomer';
import EditCustomer from '../pages/customers/EditCustomer';

import Deals from '../pages/deals/Deals';
import CreateDeal from '../pages/deals/CreateDeal';
import EditDeal from '../pages/deals/EditDeal';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/leads" element={<Leads />} />
          <Route path="/leads/create" element={<CreateLead />} />
          <Route path="/leads/edit/:id" element={<EditLead />} />
          <Route path="/leads/:id" element={<EditLead />} />

          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/create" element={<CreateCustomer />} />
          <Route path="/customers/edit/:id" element={<EditCustomer />} />

          <Route path="/deals" element={<Deals />} />
          <Route path="/deals/create" element={<CreateDeal />} />
          <Route path="/deals/edit/:id" element={<EditDeal />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
