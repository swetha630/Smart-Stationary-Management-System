import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useState } from 'react';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-7xl gap-4 px-4 py-4 md:px-6">
        <Sidebar open={sidebarOpen} />
        <div className="flex-1">
          <Navbar onToggleSidebar={() => setSidebarOpen((previous) => !previous)} />
          <main className="mt-4">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
