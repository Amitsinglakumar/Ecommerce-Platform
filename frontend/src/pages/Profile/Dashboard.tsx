import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../config/axios';

export default function Dashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    api.get('/orders/my-orders').then(r => setOrders(r.data.slice(0, 5))).catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Hello, {user?.name}! 👋</h1>
        <p className="text-gray-500 mt-1">Manage your orders and account</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Orders</h2>
        {orders.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <div className="text-4xl mb-3">🛍</div><p>No orders yet. Start shopping!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map(o => (
              <div key={o._id} className="flex justify-between items-center bg-gray-50 rounded-xl p-4">
                <div>
                  <p className="text-gray-900 text-sm font-medium">Order #{o._id.slice(-8)}</p>
                  <p className="text-gray-500 text-xs mt-1">₹{o.totalAmount} · {o.items?.length || 0} items</p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${o.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{o.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
