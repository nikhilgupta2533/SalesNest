import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, Package, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

const Sidebar = () => {
  const location = useLocation();
  const { logout, user } = useAuthStore();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['Admin', 'Manager'] },
    { name: 'Products', href: '/products', icon: Package, roles: ['Admin', 'Manager'] },
    { name: 'Orders', href: '/orders', icon: ShoppingCart, roles: ['Admin', 'Manager', 'Salesperson'] },
  ];

  return (
    <div className="w-64 bg-surface card-shadow border-r border-gray-100 flex flex-col hidden md:flex">
      <div className="h-16 flex items-center px-8 flex-shrink-0">
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          SalesNest
        </span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-4 space-y-2">
          {navigation.filter(item => item.roles.includes(user?.role)).map((item) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className={`h-5 w-5 ${isActive ? 'text-primary' : ''}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl mb-2">
           <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center font-bold">
              {user?.name?.charAt(0) || 'U'}
           </div>
           <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-800">{user?.name}</span>
              <span className="text-xs text-gray-500">{user?.role}</span>
           </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
