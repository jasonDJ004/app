'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import Cookies from 'js-cookie';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const userStr = Cookies.get('user');
    if (!userStr) {
      router.push('/login');
    } else {
      setUser(JSON.parse(userStr));
    }
  }, [router]);

  const handleLogout = () => {
    Cookies.remove('token');
    Cookies.remove('user');
    router.push('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-secondary text-white min-h-screen p-4 flex flex-col">
        <h2 className="text-xl font-bold mb-8">User Panel</h2>
        <nav className="flex-1 space-y-2">
          <Link href="/dashboard" className={`block px-4 py-2 rounded ${pathname === '/dashboard' ? 'bg-primary' : 'hover:bg-gray-700'}`}>Overview</Link>
          <Link href="/dashboard/storage" className={`block px-4 py-2 rounded ${pathname === '/dashboard/storage' ? 'bg-primary' : 'hover:bg-gray-700'}`}>My Storage</Link>
        </nav>
        <button onClick={handleLogout} className="mt-auto px-4 py-2 bg-red-600 rounded hover:bg-red-700">Logout</button>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-4 rounded shadow">
          <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
          <div className="text-gray-500">Role: <span className="capitalize text-primary font-bold">{user.role}</span></div>
        </header>
        {children}
      </main>
    </div>
  );
}
