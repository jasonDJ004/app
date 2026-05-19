'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import Cookies from 'js-cookie';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const userStr = Cookies.get('user');
    if (!userStr) {
      router.push('/login');
    } else {
      const u = JSON.parse(userStr);
      if (u.role !== 'admin') {
        router.push('/dashboard');
      }
      setUser(u);
    }
  }, [router]);

  const handleLogout = () => {
    Cookies.remove('token');
    Cookies.remove('user');
    router.push('/login');
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-secondary text-white min-h-screen p-4 flex flex-col">
        <h2 className="text-xl font-bold mb-8 text-accent">Admin Panel</h2>
        <nav className="flex-1 space-y-2">
          <Link href="/admin" className={`block px-4 py-2 rounded ${pathname === '/admin' ? 'bg-accent text-white' : 'hover:bg-gray-700'}`}>Dashboard</Link>
          <Link href="/admin/users" className={`block px-4 py-2 rounded ${pathname === '/admin/users' ? 'bg-accent text-white' : 'hover:bg-gray-700'}`}>Manage Users</Link>
          <Link href="/admin/storage" className={`block px-4 py-2 rounded ${pathname === '/admin/storage' ? 'bg-accent text-white' : 'hover:bg-gray-700'}`}>All Storage</Link>
        </nav>
        <button onClick={handleLogout} className="mt-auto px-4 py-2 bg-red-600 rounded hover:bg-red-700">Logout</button>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8 bg-white p-4 rounded shadow border-l-4 border-accent">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="text-gray-500">Admin: <span className="font-bold">{user.name}</span></div>
        </header>
        {children}
      </main>
    </div>
  );
}
