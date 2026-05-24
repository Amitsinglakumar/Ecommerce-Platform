import { Outlet } from 'react-router-dom';
import Navbar from '../components/ui/Navbar';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  );
}
