import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { DollarSign, AlertCircle, TrendingUp, Download, Eye, FileText } from 'lucide-react';
import { RootState, AppDispatch } from '../../store/store';
import { fetchPaymentsReport } from '../../store/slices/reportsSlice';

interface PaymentReportProps {
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  startDate: Date | null;
  endDate: Date | null;
}

const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444'];

const PaymentReport: React.FC<PaymentReportProps> = ({ filterType, startDate, endDate }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { paymentsReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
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
            <p className="text-xl font-bold">₹{(stats.totalFines || 0).toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Book Value</p>
            <p className="text-xl font-bold">₹{(stats.totalBookValue || 0).toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-red-50 text-red-600 rounded-lg">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Unpaid Fines</p>
            <p className="text-xl font-bold">₹{(stats.unpaidFines || 0).toLocaleString('en-IN')}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend (Area Chart) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Daily Revenue Trend</h3>
          <div className="h-80">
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
          </div>
        </div>

        {/* Fine Reasons (Pie Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Fine Breakdown by Reason</h3>
          <div className="h-80">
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
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Payment Methods (Bar Chart) */}
         <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Preferred Payment Methods</h3>
          <div className="h-64">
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
          </div>
        </div>

        {/* Fine Reason Analysis */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800">Fine Reason Analysis</h3>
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
                {reasons.map((reason: any, idx: number) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{reason.name}</td>
                    <td className="px-6 py-4 text-right text-gray-600 font-bold">₹{(reason.value || 0).toLocaleString()}</td>
                    <td className="px-6 py-4 text-right text-gray-600">
                      {Math.round(((reason.value || 0) / totalRevenue) * 100)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Detailed Member Payments & Invoices */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Recent Member Payments & Invoices</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">
             <Download className="w-4 h-4" />
             Download All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-400 text-[10px] uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Member Name</th>
                <th className="px-6 py-4">Reason</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentPayments.map((p: any, i: number) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono text-gray-500">{p.id}</td>
                  <td className="px-6 py-4 font-bold text-gray-800 text-sm">{p.member}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      p.reason === 'Overdue' ? 'bg-amber-50 text-amber-600' : 
                      p.reason === 'Damage' ? 'bg-blue-50 text-blue-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {p.reason}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{p.method}</td>
                  <td className="px-6 py-4 font-black text-gray-900 text-sm">₹{p.amount}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentReport;
