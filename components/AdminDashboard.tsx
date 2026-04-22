
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, TrendingUp, Users, DollarSign, User, LayoutDashboard, Factory, ClipboardCheck, ArrowUpRight } from 'lucide-react';
// Corrected import casing to match the lowercase productplan.tsx to resolve compiler conflicts
import { ProductPlan } from './productplan';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 5000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const StatCard = ({ title, value, icon: Icon, change }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-slate-50 rounded-xl text-slate-600">
        <Icon size={22} />
      </div>
      <span className="text-emerald-500 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-full">
        +{change}%
      </span>
    </div>
    <h3 className="text-sm font-medium text-slate-500">{title}</h3>
    <p className="text-2xl font-black text-slate-900 mt-1">{value}</p>
  </div>
);

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'production'>('overview');

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">Admin Control Center</h1>
          <p className="text-slate-500 mt-1 font-medium">Precision management for zhubajie butchery operations.</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'overview' 
                ? 'bg-white text-slate-900 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <LayoutDashboard size={16} />
            Overview
          </button>
          <button 
            onClick={() => setActiveTab('production')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'production' 
                ? 'bg-white text-slate-900 shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Factory size={16} />
            Production
          </button>
        </div>
      </div>

      {activeTab === 'overview' ? (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <StatCard title="Total Revenue" value="฿845,260" icon={DollarSign} change="12.4" />
            <StatCard title="Active Orders" value="156" icon={Package} change="8.2" />
            <StatCard title="Total Customers" value="2,402" icon={Users} change="15.1" />
            <StatCard title="Conversion Rate" value="3.2%" icon={TrendingUp} change="4.0" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Sales Performance</h2>
                  <p className="text-sm text-slate-500 font-medium">Daily transaction volume (7-day period)</p>
                </div>
                <button className="text-xs font-black uppercase tracking-widest text-emerald-600 flex items-center gap-2 hover:gap-3 transition-all">
                  Full Analytics <ArrowUpRight size={14} />
                </button>
              </div>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 12, fontWeight: 700}} 
                      dy={10} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#64748b', fontSize: 12, fontWeight: 700}} 
                      dx={-10} 
                    />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}} 
                      contentStyle={{ 
                        borderRadius: '16px', 
                        border: 'none', 
                        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                        padding: '12px 16px',
                        fontSize: '12px',
                        fontWeight: 'bold'
                      }} 
                    />
                    <Bar dataKey="sales" fill="#0f172a" radius={[8, 8, 0, 0]} barSize={45} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                  <ClipboardCheck size={20} />
                </div>
                <h2 className="text-xl font-black text-slate-900">Recent Activity</h2>
              </div>
              <div className="space-y-8">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="flex gap-4 group cursor-pointer">
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 text-slate-400 group-hover:bg-slate-950 group-hover:text-white transition-all">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900 group-hover:text-emerald-600 transition-colors">New Order #890{i}82</p>
                      <p className="text-xs text-slate-500 font-medium">2 minutes ago • ฿{((i + 1) * 450).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-10 py-4 border-2 border-slate-100 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all">
                View All Activity
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-4">
          <div className="mb-4 px-4 py-2 bg-amber-50 border border-amber-100 rounded-2xl flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <p className="text-xs font-bold text-amber-700 uppercase tracking-wider">Production Floor: Active Session</p>
          </div>
          <ProductPlan />
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
