'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Package, LogOut, Eye } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Order {
  id: string;
  customer_name: string;
  phone: string;
  address: string;
  product_name: string;
  total_price: number;
  status: string;
  created_at: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('admin_authenticated');
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    const fetchOrders = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setOrders(data);
      }
      setLoading(false);
    };

    fetchOrders();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    router.push('/login');
  };

  return (
    <main className="min-h-screen bg-black px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glassmorphism rounded-2xl p-6 mb-8 flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="bg-purple-600/20 p-3 rounded-full">
              <Eye className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gradient">Admin Dashboard</h1>
              <p className="text-gray-400 text-sm">Vonlando Eyewear</p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 px-6 py-3 rounded-lg transition-all border border-red-600/20"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glassmorphism rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Package className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold text-gradient">Recent Orders</h2>
          </div>

          {loading ? (
            <div className="text-center py-12 text-gray-400">
              Loading orders...
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              No orders yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">
                      Customer
                    </th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">
                      Phone
                    </th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">
                      Address
                    </th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">
                      Product
                    </th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">
                      Total
                    </th>
                    <th className="text-left py-4 px-4 text-gray-300 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-4 px-4 text-gray-300">
                        {order.customer_name}
                      </td>
                      <td className="py-4 px-4 text-gray-400 text-sm">
                        {order.phone}
                      </td>
                      <td className="py-4 px-4 text-gray-400 text-sm max-w-xs truncate">
                        {order.address}
                      </td>
                      <td className="py-4 px-4 text-purple-400 font-semibold">
                        {order.product_name}
                      </td>
                      <td className="py-4 px-4 text-gray-300 font-semibold">
                        {order.total_price} TND
                      </td>
                      <td className="py-4 px-4">
                        <span className="bg-yellow-600/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-semibold">
                          {order.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
