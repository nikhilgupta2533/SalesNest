import { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { DollarSign, ShoppingBag, PackageOpen, TrendingUp } from 'lucide-react';
import api from '../services/api';

const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#6366F1', '#EC4899'];

const Dashboard = () => {
  const [data, setData] = useState({ salesData: [], kpis: {}, categoryDistribution: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const { data: resData } = await api.get('/analytics');
        setData(resData);
        setError(null);
      } catch (err) {
        if (err.response && err.response.status === 403) {
           setError('restricted');
        } else {
           setError('failed');
        }
        console.error("Error fetching analytics", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  const stats = [
    { name: 'Total Revenue', value: `$${data.kpis.totalRevenue?.toLocaleString() || 0}`, icon: DollarSign, change: '+12%', changeType: 'increase', color: 'text-primary', bg: 'bg-primary/10' },
    { name: 'Total Orders', value: data.kpis.totalOrders || 0, icon: ShoppingBag, change: '+8%', changeType: 'increase', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { name: 'Products Active', value: data.kpis.totalProducts || 0, icon: PackageOpen, change: '+2%', changeType: 'increase', color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { name: 'Growth Rate', value: '24.5%', icon: TrendingUp, change: '+4.5%', changeType: 'increase', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error === 'restricted') {
     return (
       <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
            <p className="text-gray-500 mt-1">Real-time overview of your business metrics.</p>
          </div>
          <div className="bg-surface rounded-3xl p-12 card-shadow border border-gray-100 flex flex-col items-center justify-center text-center">
             <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                <PackageOpen className="h-8 w-8" />
             </div>
             <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Restricted</h2>
             <p className="text-gray-500 max-w-md mx-auto">
               You are logged in as a Salesperson. Global company analytics are restricted to Managers and Admins.
               Please navigate to your Products or Orders tab to continue your workflow.
             </p>
          </div>
       </div>
     );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Real-time overview of your business metrics.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.name} className="bg-surface rounded-3xl p-6 card-shadow border border-gray-100 relative overflow-hidden group hover:border-primary/20 transition-all cursor-default">
            
            <dt>
              <div className={`absolute rounded-2xl p-3 ${item.bg} top-6 right-6 transition-transform group-hover:scale-110`}>
                <item.icon className={`h-6 w-6 ${item.color}`} aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-gray-500 truncate">{item.name}</p>
            </dt>
            
            <dd className="mt-4 flex items-baseline">
              <p className="text-4xl font-bold text-gray-900 tracking-tight">{item.value}</p>
              <p className={`ml-2 flex items-baseline text-sm font-semibold ${item.changeType === 'increase' ? 'text-green-600' : 'text-red-600'}`}>
                {item.change}
              </p>
            </dd>
            
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend Chart */}
        <div className="lg:col-span-2 bg-surface p-6 rounded-3xl card-shadow border border-gray-100">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900">Revenue Overview</h3>
            <p className="text-sm text-gray-500">Daily revenue across the platform</p>
          </div>
          <div className="h-80 w-full">
            {data.salesData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.salesData}>
                  <defs>
                    <linearGradient id="colorRevenu" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} tickFormatter={(value) => `$${value}`} dx={-10} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenu)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
                <div className="h-full flex items-center justify-center text-gray-400">No Sales Data Available yet. Create orders first.</div>
            )}
          </div>
        </div>

        {/* Category Distribution Chart */}
        <div className="bg-surface p-6 rounded-3xl card-shadow border border-gray-100">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900">Products by Category</h3>
          </div>
          <div className="h-80 w-full">
             {data.categoryDistribution.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.categoryDistribution}
                      cx="50%"
                      cy="45%"
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {data.categoryDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
             ) : (
               <div className="h-full flex items-center justify-center text-gray-400">No Product Data.</div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
