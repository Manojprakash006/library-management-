import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, PieChart, Pie
} from 'recharts';
import { 
  BookOpen, Users, Coins
} from 'lucide-react';
import { fetchReportsOverview } from '../../store/slices/reportsSlice';
import type { AppDispatch, RootState } from '../../store/store';

interface ReportOverviewProps {
  filterType: string;
  startDate: Date | null;
  endDate: Date | null;
}

const ReportOverview: React.FC<ReportOverviewProps> = ({ filterType, startDate, endDate }) => {
  const isDaily = filterType === 'daily' || (startDate && endDate && startDate.toDateString() === endDate.toDateString());
  
  const dispatch = useDispatch<AppDispatch>();
  const { overviewReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
    const startStr = startDate ? startDate.toISOString() : new Date().toISOString();
    const endStr = endDate ? endDate.toISOString() : new Date().toISOString();
    dispatch(fetchReportsOverview({ startDate: startStr, endDate: endStr }));
  }, [dispatch, startDate, endDate]);

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div></div>;
  }

  const data = overviewReport || { issues: null, books: null, members: null, payments: null };
  const { issues, books, members, payments } = data;

  const totalValue = books?.totalValue ? `₹${books.totalValue.toLocaleString()}` : '₹0';
  const totalIssued = issues?.totalIssues || 0;
  const activeMembers = members?.activeMembers || 0;
  const finesCollected = payments?.totalCollected ? `₹${payments.totalCollected.toLocaleString()}` : '₹0';
  
  const hourlyData = issues?.hourlyData || [];
  const categoryData = books?.categoryData || [];
  const mostBorrowed = issues?.mostBorrowed || [];
  const topMembers = members?.topMembers || [];
  const recentTransactions = payments?.recentTransactions || [];
  const breakdown = payments?.breakdown || { overdue: 0, lost: 0, damage: 0 };

  const formatCurrency = (val: number) => `₹${val.toLocaleString()}`;
  const totalBreakdown = (breakdown.overdue + breakdown.lost + breakdown.damage) || 1;

  const totalBooksCount = books?.totalInventory || 1;

  return (
    <div className="space-y-8 pb-20">
      {/* 1. KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Book Value', value: totalValue, trend: '', isUp: true, icon: Coins, color: 'rose' },
          { label: 'Total Books Issued', value: totalIssued, trend: '', isUp: true, icon: BookOpen, color: 'blue' },
          { label: 'Active Members', value: activeMembers, trend: '', isUp: true, icon: Users, color: 'emerald' },
          { label: 'Fines Collected', value: finesCollected, trend: '', isUp: true, icon: Coins, color: 'indigo' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 bg-${stat.color}-50 text-${stat.color}-600 rounded-xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* 2. Main Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-gray-900">
              {isDaily ? 'Hourly Activity' : 'Activity Trends'}
            </h3>
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-600"></div> Issues</div>
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-indigo-200"></div> Returns</div>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={hourlyData}>
                <defs>
                  <linearGradient id="colorIssues" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="issues" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorIssues)" />
                <Area type="monotone" dataKey="returns" stroke="#C7D2FE" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-8">Popular Categories</h3>
          <div className="h-60 relative">
            {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400 text-sm">No data available</div>
            )}
          </div>
          <div className="mt-4 space-y-2">
            {categoryData.slice(0, 3).map((cat: any, i: number) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></div>
                  <span className="text-gray-600 font-medium">{cat.name}</span>
                </div>
                <span className="font-bold text-gray-900">{Math.round(cat.value / totalBooksCount * 100)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Detailed Metrics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performers Section */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Most Borrowed</h3>
            <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded">Top</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-[10px] uppercase font-bold text-gray-400 tracking-widest">
                <tr>
                  <th className="px-6 py-4">Book ID</th>
                  <th className="px-6 py-4 text-right">Borrows</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {mostBorrowed.length > 0 ? mostBorrowed.map((b: any, i: number) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-sm text-gray-800">{b.bookId}</td>
                    <td className="px-6 py-4 text-right font-black text-blue-600 text-sm">{b.count}</td>
                  </tr>
                )) : <tr><td colSpan={2} className="px-6 py-4 text-center text-sm text-gray-400">No issues recorded</td></tr>}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Active Members</h3>
            <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Top</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-[10px] uppercase font-bold text-gray-400 tracking-widest">
                <tr>
                  <th className="px-6 py-4">Member</th>
                  <th className="px-6 py-4 text-right">Books</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {topMembers.length > 0 ? topMembers.map((m: any, i: number) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-sm text-gray-800">{m.m}</td>
                    <td className="px-6 py-4 text-right font-black text-emerald-600 text-sm">{m.b}</td>
                  </tr>
                )) : <tr><td colSpan={2} className="px-6 py-4 text-center text-sm text-gray-400">No active members</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 4. Recent Financial Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Analysis</h3>
          <div className="space-y-4">
             {[
               { label: 'Overdue Fines', val: formatCurrency(breakdown.overdue), pct: Math.round((breakdown.overdue/totalBreakdown)*100), col: 'bg-amber-500' },
               { label: 'Lost Books', val: formatCurrency(breakdown.lost), pct: Math.round((breakdown.lost/totalBreakdown)*100), col: 'bg-blue-500' },
               { label: 'Damage Fines', val: formatCurrency(breakdown.damage), pct: Math.round((breakdown.damage/totalBreakdown)*100), col: 'bg-rose-500' },
             ].map((item, i) => (
               <div key={i} className="p-4 bg-gray-50 rounded-2xl">
                  <div className="flex justify-between items-center mb-2">
                     <span className="text-xs font-bold text-gray-500 uppercase tracking-tight">{item.label}</span>
                     <span className="text-sm font-black text-gray-900">{item.val}</span>
                  </div>
                  <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                     <div className={`h-full ${item.col} rounded-full`} style={{ width: `${item.pct}%` }}></div>
                  </div>
               </div>
             ))}
          </div>
        </div>

        {/* Transactions Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
               <span className="text-xs font-bold text-emerald-600 uppercase">Live Feed</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-[10px] uppercase font-bold text-gray-400 tracking-widest">
                <tr>
                  <th className="px-6 py-4">Member</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Time</th>
                  <th className="px-6 py-4 text-right">ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentTransactions.length > 0 ? recentTransactions.map((p: any, i: number) => {
                  const reasonLower = (p.reason || '').toLowerCase();
                  const isOverdue = reasonLower.includes('overdue');
                  return (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-800 text-sm">{p.name}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                        isOverdue ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                      }`}>{p.reason || 'Fine'}</span>
                    </td>
                    <td className="px-6 py-4 font-black text-gray-900 text-sm">₹{p.amount}</td>
                    <td className="px-6 py-4 text-gray-400 text-xs font-medium">{new Date(p.time).toLocaleTimeString()}</td>
                    <td className="px-6 py-4 text-right text-blue-600 font-bold text-xs uppercase cursor-pointer hover:underline">
                      {p.id}
                    </td>
                  </tr>
                )}) : <tr><td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-400">No transactions recorded</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportOverview;
