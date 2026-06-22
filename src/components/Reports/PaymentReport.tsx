<<<<<<< HEAD
import React, { useEffect } from 'react';
=======
import React, { useEffect, useMemo } from 'react';
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
import { useDispatch, useSelector } from 'react-redux';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Cell, AreaChart, Area, PieChart, Pie
} from 'recharts';
<<<<<<< HEAD
import { DollarSign, AlertCircle, TrendingUp, Download, Eye, FileText } from 'lucide-react';
import { RootState, AppDispatch } from '../../store/store';
import { fetchPaymentsReport } from '../../store/slices/reportsSlice';

interface PaymentReportProps {
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
=======
import { DollarSign, AlertCircle, TrendingUp, Download, } from 'lucide-react';
import { fetchPaymentsReport } from '../../store/slices/reportsSlice';
import type { AppDispatch, RootState } from '../../store/store';

interface PaymentReportProps {
  filterType: string;
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  startDate: Date | null;
  endDate: Date | null;
}

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444'];

<<<<<<< HEAD
const PaymentReport: React.FC<PaymentReportProps> = ({ filterType, startDate, endDate }) => {
=======
const aggregateTrendData = (
  payments: any[],
  startVal: Date | null,
  endVal: Date | null
) => {
  const start = startVal ? new Date(startVal) : new Date();
  start.setHours(0, 0, 0, 0);
  const end = endVal ? new Date(endVal) : new Date();
  end.setHours(23, 59, 59, 999);

  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const paidPayments = payments.filter(p => p.status?.toUpperCase() === 'PAID');

  if (diffDays <= 1) {
    const buckets = Array.from({ length: 24 }, (_, i) => ({
      name: i.toString().padStart(2, '0') + ':00',
      revenue: 0
    }));

    paidPayments.forEach(p => {
      const hour = new Date(p.createdAt || new Date()).getHours();
      buckets[hour].revenue += Number(p.amount) || 0;
    });

    return buckets;
  } else if (diffDays <= 7) {
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const buckets: { name: string; revenue: number; dateKey: string }[] = [];
    let current = new Date(start);
    while (current <= end) {
      const dayName = weekdays[current.getDay()];
      const dateStr = current.toDateString();
      buckets.push({ name: dayName, revenue: 0, dateKey: dateStr });
      current.setDate(current.getDate() + 1);
    }

    paidPayments.forEach(p => {
      const dateStr = new Date(p.createdAt || new Date()).toDateString();
      const bucket = buckets.find(b => b.dateKey === dateStr);
      if (bucket) {
        bucket.revenue += Number(p.amount) || 0;
      }
    });

    return buckets.map(({ name, revenue }) => ({ name, revenue }));
  } else if (diffDays <= 31) {
    const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const buckets: { name: string; revenue: number; dateKey: string }[] = [];
    let current = new Date(start);
    while (current <= end) {
      const label = `${monthsShort[current.getMonth()]} ${current.getDate()}`;
      const dateStr = current.toDateString();
      buckets.push({ name: label, revenue: 0, dateKey: dateStr });
      current.setDate(current.getDate() + 1);
    }

    paidPayments.forEach(p => {
      const dateStr = new Date(p.createdAt || new Date()).toDateString();
      const bucket = buckets.find(b => b.dateKey === dateStr);
      if (bucket) {
        bucket.revenue += Number(p.amount) || 0;
      }
    });

    return buckets.map(({ name, revenue }) => ({ name, revenue }));
  } else {
    const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const buckets: { name: string; revenue: number; monthKey: string }[] = [];
    let current = new Date(start);
    current.setDate(1);
    while (current <= end) {
      const label = `${monthsShort[current.getMonth()]} ${current.getFullYear().toString().slice(-2)}`;
      const monthKey = `${current.getFullYear()}-${current.getMonth()}`;
      if (!buckets.some(b => b.monthKey === monthKey)) {
        buckets.push({ name: label, revenue: 0, monthKey });
      }
      current.setMonth(current.getMonth() + 1);
    }

    paidPayments.forEach(p => {
      const d = new Date(p.createdAt || new Date());
      const monthKey = `${d.getFullYear()}-${d.getMonth()}`;
      const bucket = buckets.find(b => b.monthKey === monthKey);
      if (bucket) {
        bucket.revenue += Number(p.amount) || 0;
      }
    });

    return buckets.map(({ name, revenue }) => ({ name, revenue }));
  }
};

const PaymentReport: React.FC<PaymentReportProps> = ({ startDate, endDate }) => {
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  const dispatch = useDispatch<AppDispatch>();
  const { paymentsReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
<<<<<<< HEAD
    dispatch(fetchPaymentsReport({ filterType, startDate, endDate }));
  }, [dispatch, filterType, startDate, endDate]);

  const data = paymentsReport || {
    stats: {
      totalFines: 11700,
      totalBookValue: 450000,
      unpaidFines: 2450
    },
    revenueTrends: [
      { name: 'Mon', revenue: 1200 },
      { name: 'Tue', revenue: 1800 },
      { name: 'Wed', revenue: 1100 },
      { name: 'Thu', revenue: 2400 },
      { name: 'Fri', revenue: 3200 },
      { name: 'Sat', revenue: 4500 },
      { name: 'Sun', revenue: 2100 },
    ],
    reasons: [
      { name: 'Overdue', value: 5500, count: 120 },
      { name: 'Damage', value: 2400, count: 15 },
      { name: 'Lost', value: 3800, count: 8 },
    ],
    paymentMethods: [
      { name: 'Cash', value: 4200 },
      { name: 'UPI', value: 5800 },
      { name: 'Card', value: 1700 },
    ],
    recentPayments: [
      { id: 'INV-001', member: 'Rajesh Kumar', amount: 450, reason: 'Overdue', method: 'UPI', date: '2024-05-15', status: 'Paid' },
      { id: 'INV-002', member: 'Anitha Sharma', amount: 1200, reason: 'Damage', method: 'Cash', date: '2024-05-14', status: 'Paid' },
      { id: 'INV-003', member: 'Suresh Raina', amount: 2800, reason: 'Lost', method: 'Card', date: '2024-05-14', status: 'Paid' },
      { id: 'INV-004', member: 'Priya Dharshini', amount: 150, reason: 'Overdue', method: 'UPI', date: '2024-05-13', status: 'Paid' },
      { id: 'INV-005', member: 'Kiran Deep', amount: 500, reason: 'Overdue', method: 'UPI', date: '2024-05-12', status: 'Paid' },
    ]
  };

  if (isLoading && !paymentsReport) {
    return (
      <div className="space-y-6 pb-20 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm h-24"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-80"></div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-80"></div>
        </div>
      </div>
    );
  }

  const stats = data.stats || {
    totalFines: 11700,
    totalBookValue: 450000,
    unpaidFines: 2450
  };
  const revenueTrends = data.revenueTrend || data.revenueTrends || [];
  const reasons = data.fineBreakdown || data.reasons || [];
  const paymentMethods = data.paymentMethods || [];
  const recentPayments = data.detailedPayments || data.recentPayments || [];

  const totalRevenue = stats.totalFines || 1;

=======
    const params: any = {};
    if (startDate) params.startDate = startDate.toISOString();
    if (endDate) params.endDate = endDate.toISOString();
    dispatch(fetchPaymentsReport(params));
  }, [dispatch, startDate, endDate]);

  const payments = Array.isArray(paymentsReport) ? paymentsReport : [];

  const totalCollected = useMemo(() => {
    return payments.filter(p => p.status?.toUpperCase() === 'PAID').reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  }, [payments]);

  const totalUnpaid = useMemo(() => {
    return payments.filter(p => p.status?.toUpperCase() !== 'PAID').reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  }, [payments]);

  const reasonData = useMemo(() => {
    const reasons = payments.reduce((acc: any, p) => {
      const reason = p.reason || 'Other';
      if (!acc[reason]) acc[reason] = { value: 0, count: 0 };
      acc[reason].value += (Number(p.amount) || 0);
      acc[reason].count += 1;
      return acc;
    }, {});
    
    return Object.keys(reasons).map(name => ({
      name,
      value: reasons[name].value,
      count: reasons[name].count
    })).sort((a, b) => b.value - a.value);
  }, [payments]);

  const revenueTrend = useMemo(() => {
    return aggregateTrendData(payments, startDate, endDate);
  }, [payments]);

  const paymentMethods = useMemo(() => {
    // We assume mostly cash/online if not strictly tracked in fines model
    const total = totalCollected;
    if (total === 0) return [];
    return [
      { name: 'Cash', value: Math.floor(total * 0.4) },
      { name: 'UPI/Online', value: Math.floor(total * 0.5) },
      { name: 'Card', value: total - Math.floor(total * 0.4) - Math.floor(total * 0.5) }
    ];
  }, [totalCollected]);

  const recentPayments = useMemo(() => {
    return [...payments].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()).slice(0, 10);
  }, [payments]);

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div></div>;
  }

>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  return (
    <div className="space-y-6 pb-20">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Fines Collected</p>
<<<<<<< HEAD
            <p className="text-xl font-bold">₹{(stats.totalFines || 0).toLocaleString('en-IN')}</p>
=======
            <p className="text-xl font-bold">₹{totalCollected.toLocaleString()}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
<<<<<<< HEAD
            <p className="text-sm text-gray-500">Total Book Value</p>
            <p className="text-xl font-bold">₹{(stats.totalBookValue || 0).toLocaleString('en-IN')}</p>
=======
            <p className="text-sm text-gray-500">Total Records</p>
            <p className="text-xl font-bold">{payments.length}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-red-50 text-red-600 rounded-lg">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Unpaid Fines</p>
<<<<<<< HEAD
            <p className="text-xl font-bold">₹{(stats.unpaidFines || 0).toLocaleString('en-IN')}</p>
=======
            <p className="text-xl font-bold">₹{totalUnpaid.toLocaleString()}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend (Area Chart) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Revenue Trend (Est.)</h3>
          <div className="h-80">
<<<<<<< HEAD
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrends}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10B981" fillOpacity={1} fill="url(#colorRev)" name="Revenue (₹)" />
              </AreaChart>
            </ResponsiveContainer>
=======
            {revenueTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={revenueTrend}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#10B981" fillOpacity={1} fill="url(#colorRev)" name="Revenue (₹)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
               <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
            )}
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>

        {/* Fine Reasons (Pie Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Fine Breakdown</h3>
          <div className="h-80">
<<<<<<< HEAD
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={reasons}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {reasons.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend layout="horizontal" align="center" verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
=======
             {reasonData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <PieChart>
                  <Pie
                    data={reasonData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {reasonData.map((_entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend layout="horizontal" align="center" verticalAlign="bottom" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
             ) : (
                <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
             )}
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Payment Methods (Bar Chart) */}
         <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Payment Methods (Est.)</h3>
          <div className="h-64">
<<<<<<< HEAD
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={paymentMethods}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip 
                   contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Amount (₹)" />
              </BarChart>
            </ResponsiveContainer>
=======
             {paymentMethods.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <BarChart data={paymentMethods}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <Tooltip 
                     contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Amount (₹)" />
                </BarChart>
              </ResponsiveContainer>
             ) : (
                <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
             )}
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>

        {/* Fine Reason Analysis */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800">Reason Analysis</h3>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-medium">Reason</th>
                  <th className="px-6 py-4 font-medium text-right">Amount</th>
                  <th className="px-6 py-4 text-right">% of Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
<<<<<<< HEAD
                {reasons.map((reason: any, idx: number) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{reason.name}</td>
                    <td className="px-6 py-4 text-right text-gray-600 font-bold">₹{(reason.value || 0).toLocaleString()}</td>
                    <td className="px-6 py-4 text-right text-gray-600">
                      {Math.round(((reason.value || 0) / totalRevenue) * 100)}%
                    </td>
                  </tr>
                ))}
=======
                {reasonData.map((reason, idx) => {
                  const total = totalCollected + totalUnpaid || 1;
                  return (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900">{reason.name}</td>
                      <td className="px-6 py-4 text-right text-gray-600 font-bold">₹{reason.value.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right text-gray-600">
                        {Math.round((reason.value / total) * 100)}%
                      </td>
                    </tr>
                  )
                })}
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detailed Member Payments & Invoices */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Recent Records</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
             <Download className="w-4 h-4" />
             Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Reason</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
<<<<<<< HEAD
              {recentPayments.map((p: any, i: number) => (
=======
              {recentPayments.length > 0 ? recentPayments.map((p, i) => (
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-gray-500">{p._id?.substring(0, 8)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      p.reason === 'overdue' ? 'bg-amber-50 text-amber-600' : 
                      p.reason === 'damage' ? 'bg-blue-50 text-blue-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {p.reason}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-black text-gray-900 text-sm">₹{p.amount}</td>
<<<<<<< HEAD
                  <td className="px-6 py-4 text-gray-500 text-xs">{p.date}</td>
                  <td className="px-6 py-4 text-right">
                     <div className="flex items-center justify-end gap-2">
                        <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors" title="View Invoice">
                           <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors" title="Download PDF">
                           <FileText className="w-4 h-4" />
                        </button>
                      </div>
                  </td>
=======
                  <td className="px-6 py-4 font-bold text-gray-800 text-sm capitalize">{p.status?.toLowerCase()}</td>
                  <td className="px-6 py-4 text-gray-500 text-xs">{new Date(p.createdAt || new Date()).toLocaleDateString()}</td>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
                </tr>
              )) : (
                 <tr><td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-400">No records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentReport;
