import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';

import MainLayout from './layouts/MainLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

const RoleRoute = ({ children, allowedRoles }) => {
  const { user } = useAuthStore();
  if (!user || (!allowedRoles.includes(user.role))) {
    return <Navigate to={user?.role === 'Salesperson' ? "/orders" : "/dashboard"} replace />;
  }
  return children;
}

function App() {
  const { user } = useAuthStore();
  
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to={user?.role === 'Salesperson' ? "/orders" : "/dashboard"} replace />} />
          <Route path="dashboard" element={
             <RoleRoute allowedRoles={['Admin', 'Manager']}>
               <Dashboard />
             </RoleRoute>
          } />
          <Route path="products" element={
             <RoleRoute allowedRoles={['Admin', 'Manager']}>
               <Products />
             </RoleRoute>
          } />
          <Route path="orders" element={<Orders />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
