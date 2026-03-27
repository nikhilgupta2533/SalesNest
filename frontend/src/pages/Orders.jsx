import { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Clock, CheckCircle, PackageSearch } from 'lucide-react';
import api from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import Swal from 'sweetalert2';
import Modal from '../components/Modal';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();

  const [customerEmail, setCustomerEmail] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders');
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductsList = async () => {
    try {
      const { data } = await api.get('/products');
      setProductsList(data.products || []);
    } catch (error) {
       console.error(error);
    }
  }

  useEffect(() => {
    fetchOrders();
    fetchProductsList();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/orders/${id}/status`, { status: newStatus });
      Swal.fire({ toast: true, position: 'top-end', showConfirmButton: false, timer: 2000, icon: 'success', title: 'Status Updated' });
      fetchOrders();
    } catch (error) {
       Swal.fire('Error', error.response?.data?.message || 'Update failed', 'error');
    }
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    if (!selectedProduct) return Swal.fire('Error', 'Please select a product', 'warning');
    
    // Find product to calculate price
    const product = productsList.find(p => p._id === selectedProduct);
    if (!product) return;
    
    const price = product.price;
    const totalAmount = price * quantity;
    
    try {
      await api.post('/orders', {
        customerEmail: customerEmail || 'customer@salesnest.com',
        products: [{ product: selectedProduct, quantity, price }],
        totalAmount
      });
      
      Swal.fire({ 
        toast: true,
        position: 'top-end', 
        icon: 'success', 
        title: 'Order Completed!',
        text: 'Order successfully recorded into the system history.',
        showConfirmButton: false, 
        timer: 3000 
      });
      
      setCustomerEmail('');
      setSelectedProduct('');
      setQuantity(1);
      fetchOrders();
    } catch (error) {
      Swal.fire('Error', error.response?.data?.message || 'Order failed', 'error');
    }
  };

  const StatusBadge = ({ status }) => {
    if (status === 'Completed') {
      return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 shadow-sm"><CheckCircle className="h-3.5 w-3.5" /> Completed</span>;
    }
    return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 shadow-sm"><Clock className="h-3.5 w-3.5" /> Pending</span>;
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
          <ShoppingCart className="h-8 w-8 text-secondary drop-shadow-sm" /> Point of Sale & Orders
        </h1>
        <p className="text-gray-500 mt-1">Quickly file new transactions and manage your recent sales.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Panel: POS Quick Entry */}
        <div className="lg:col-span-1 bg-surface rounded-3xl card-shadow border border-gray-100 p-6 h-fit sticky top-6">
           <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
              <Plus className="h-6 w-6 text-primary" /> Quick Entry
           </h2>
           <form onSubmit={handleCreateOrder} className="space-y-6">
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Customer Email <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  required
                  placeholder="client@mail.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none bg-gray-50/50 focus:bg-white text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Select Item</label>
                <select
                  required
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none bg-gray-50/50 hover:bg-white"
                >
                  <option value="">-- Choose a Product --</option>
                  {productsList.map(p => (
                     <option key={p._id} value={p._id}>
                        {p.name} - ${p.price} (In Stock: {p.stock})
                     </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Processing Quantity</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none bg-gray-50/50 focus:bg-white text-lg font-mono"
                />
              </div>

              {selectedProduct ? (
                 <div className="bg-gray-50 p-4 border border-gray-100 rounded-2xl flex justify-between items-center text-lg">
                    <span className="text-gray-500 font-medium">Estimated Total:</span>
                    <span className="font-bold text-gray-900">${(productsList.find(p => p._id === selectedProduct)?.price * quantity).toFixed(2)}</span>
                 </div>
              ) : (
                 <div className="bg-gray-50 p-4 border border-gray-100 rounded-2xl flex justify-between items-center text-lg opacity-50">
                    <span className="text-gray-500 font-medium">Estimated Total:</span>
                    <span className="font-bold text-gray-900">$0.00</span>
                 </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 text-sm font-bold text-white bg-gradient-to-r from-secondary to-primary hover:shadow-xl hover:scale-[1.02] rounded-2xl transition-all"
                >
                  File Order Now
                </button>
              </div>
           </form>
        </div>

        {/* Right Panel: Orders Table */}
        <div className="lg:col-span-2 bg-surface rounded-3xl card-shadow border border-gray-100 overflow-hidden">
          {loading ? (
               <div className="p-8 text-center text-gray-500">Loading resilient orders data...</div>
            ) : orders.length === 0 ? (
               <div className="p-16 flex flex-col items-center justify-center text-gray-400">
                  <PackageSearch className="h-16 w-16 mb-4 text-gray-300" />
                  <p className="font-semibold text-lg text-gray-500">No recent orders found.</p>
                  <p className="text-sm">Initiate a sale using the Quick Entry panel.</p>
               </div>
            ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/70 border-b border-gray-100 uppercase text-xs font-bold text-gray-500 tracking-wider">
                    <th className="px-6 py-5">Order ID</th>
                    <th className="px-6 py-5">Date</th>
                    <th className="px-6 py-5">Initiator / Customer</th>
                    <th className="px-6 py-5 border-l border-r border-gray-100 bg-gray-50/40 text-center">Amount</th>
                    <th className="px-6 py-5 text-center">Status</th>
                    {(user?.role === 'Admin' || user?.role === 'Manager') && (
                      <th className="px-6 py-5 text-right">Fulfillment Action</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100/60">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50/80 transition-all duration-200">
                      <td className="px-6 py-5 font-mono text-sm text-gray-500 flex items-center gap-2">
                         <span className="h-2 w-2 rounded-full bg-primary/40 block"></span>
                         #{order._id.substring(0,8)}
                      </td>
                      <td className="px-6 py-5 text-sm text-gray-600 font-medium">{new Date(order.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric'})}</td>
                      <td className="px-6 py-5 flex flex-col">
                        <div className="font-bold text-gray-900 text-sm whitespace-nowrap">{order.user?.name || 'System Auto'}</div>
                        <div className="text-xs text-primary font-medium">{order.customerEmail || 'customer@salesnest.com'}</div>
                      </td>
                      <td className="px-6 py-5 font-bold text-gray-900 text-center text-lg bg-gray-50/20">${order.totalAmount.toFixed(2)}</td>
                      <td className="px-6 py-5 text-center">
                        <StatusBadge status={order.status} />
                      </td>
                      {(user?.role === 'Admin' || user?.role === 'Manager') && (
                        <td className="px-6 py-5 text-right flex justify-end gap-2">
                           <div className="inline-flex bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden min-w-[130px]">
                               <select 
                                 value={order.status}
                                 onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                 className="text-sm border-none bg-transparent text-gray-700 focus:ring-0 focus:outline-none pl-4 pr-8 py-2 font-medium cursor-pointer w-full appearance-none"
                               >
                                 <option value="Pending">Pending</option>
                                 <option value="Completed">Completed</option>
                                 <option value="Cancelled">Cancelled</option>
                               </select>
                           </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
