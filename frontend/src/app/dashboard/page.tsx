'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function DashboardPage() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const { data } = await api.get('/storage');
        setRecords(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRecords();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow border-l-4 border-primary">
          <h3 className="text-gray-500 text-sm">Total Items</h3>
          <p className="text-3xl font-bold">{records.length}</p>
        </div>
      </div>

      <div className="bg-white rounded shadow p-6">
        <h2 className="text-xl font-bold mb-4">Recent Storage Activity</h2>
        {records.length === 0 ? (
          <p className="text-gray-500">No records found. Add some items to your storage.</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-2">Item Name</th>
                <th className="py-2">Category</th>
                <th className="py-2">Quantity</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {records.slice(0, 5).map((record: any) => (
                <tr key={record._id} className="border-b hover:bg-gray-50">
                  <td className="py-3">{record.item_name}</td>
                  <td className="py-3">{record.category}</td>
                  <td className="py-3">{record.quantity}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded text-xs text-white ${record.status === 'available' ? 'bg-green-500' : record.status === 'reserved' ? 'bg-yellow-500' : 'bg-red-500'}`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
