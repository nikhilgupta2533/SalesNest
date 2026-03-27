import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

const MainLayout = () => {
  return (
    <div className="flex h-screen bg-gradient-to-br from-[#f8fafc] via-[#eff6ff] to-[#f0fdf4] font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full overflow-hidden relative z-10">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
