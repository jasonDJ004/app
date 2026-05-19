'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AdminPage() {
  const [stats, setStats] = useState({ totalItems: 0, totalQuantity: 0 });
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, usersRes] = await Promise.all([
          api.get('/storage/analytics'),
          api.get('/users')
        ]);
        setStats(statsRes.data);
        setUsers(usersRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow border-l-4 border-accent">
          <h3 className="text-gray-500 text-sm">Total Storage Items</h3>
          <p className="text-3xl font-bold">{stats.totalItems}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-primary">
          <h3 className="text-gray-500 text-sm">Total Quantity In Storage</h3>
          <p className="text-3xl font-bold">{stats.totalQuantity}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-purple-500">
          <h3 className="text-gray-500 text-sm">Registered Users</h3>
          <p className="text-3xl font-bold">{users.length}</p>
        </div>
      </div>
      
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-xl font-bold mb-4">System Overview</h2>
        <p className="text-gray-600">
          Welcome to the administrative control panel. Use the sidebar to navigate through user management, view all storage data across the system, and monitor system health.
        </p>
      </div>
    </div>
  );
}
