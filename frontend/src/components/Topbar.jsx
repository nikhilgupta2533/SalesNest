import { Bell, Search } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

const Topbar = () => {
  const { user } = useAuthStore();
  return (
    <header className="h-16 bg-surface card-shadow border-b border-gray-100 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-10 transition-shadow">
      <div className="flex-1 flex" />
      <div className="ml-4 flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden sm:block">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
           <input
             type="text"
             placeholder="Search anything..."
             className="pl-10 pr-4 py-2 bg-gray-50 border-none rounded-2xl w-64 focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-sm outline-none"
           />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-50 rounded-full transition-colors">
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <Bell className="h-5 w-5" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l border-gray-200 pl-4 ml-2">
          <div className="text-right hidden sm:block">
             <p className="text-sm font-semibold text-gray-700 leading-tight">{user?.name}</p>
             <p className="text-xs text-primary font-medium">{user?.role}</p>
          </div>
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-secondary to-primary flex items-center justify-center text-white font-bold cursor-pointer shadow-md hover:shadow-lg transition-shadow">
             {user?.name?.charAt(0) || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
