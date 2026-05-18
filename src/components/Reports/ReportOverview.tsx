import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell, PieChart, Pie
} from 'recharts';
import { 
  BookOpen, Users, 
  CreditCard, Activity, ArrowUpRight, ArrowDownRight, Coins,
} from 'lucide-react';
import { RootState, AppDispatch } from '../../store/store';
import { fetchOverviewReport } from '../../store/slices/reportsSlice';

interface ReportOverviewProps {
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  startDate: Date | null;
  endDate: Date | null;
}

const ReportOverview: React.FC<ReportOverviewProps> = ({ filterType, startDate, endDate }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { overviewReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
    dispatch(fetchOverviewReport({ filterType, startDate, endDate }));
  }, [dispatch, filterType, startDate, endDate]);

  const isDaily = filterType === 'daily';
  const displayDate = startDate ? startDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Today';

  // Fallback defaults in case backend does not provide some fields
  const data = overviewReport || {
    kpis: { totalBookValue: 450000, totalBooksIssued: 1284, activeMembers: 842, revenueCollected: 42500 },
    activityTrend: [
      { day: 'Mon', issues: 45, returns: 32 },
      { day: 'Tue', issues: 52, returns: 48 },
      { day: 'Wed', issues: 38, returns: 42 },
      { day: 'Thu', issues: 65, returns: 55 },
      { day: 'Fri', issues: 48, returns: 40 },
      { day: 'Sat', issues: 70, returns: 62 },
      { day: 'Sun', issues: 42, returns: 38 },
    ],
    hourlyActivity: [
      { time: '09:00', issues: 5, returns: 2 },
      { time: '11:00', issues: 12, returns: 8 },
      { time: '13:00', issues: 25, returns: 15 },
      { time: '15:00', issues: 18, returns: 22 },
      { time: '17:00', issues: 30, returns: 28 },
      { time: '19:00', issues: 15, returns: 10 },
    ],
    categoryDistribution: [
      { name: 'Computer Science', value: 400, color: '#6366F1' },
      { name: 'Mathematics', value: 300, color: '#10B981' },
      { name: 'Fiction', value: 300, color: '#F59E0B' },
      { name: 'Science', value: 278, color: '#3B82F6' },
    ],
    staffAttendance: {
      present: 14,
      absent: 1,
      list: [
        { name: 'John Doe', status: 'In' },
        { name: 'Sarah Smith', status: 'In' },
        { name: 'Emily Brown', status: 'In' }
      ]
    },
    staffEfficiency: [
      { name: 'Emily', score: 98, tasks: 12 },
      { name: 'Alex', score: 95, tasks: 15 },
      { name: 'Sarah', score: 88, tasks: 10 }
    ],
    revenueBreakdown: [
      { label: 'Overdue Fines', val: '₹8,200', pct: 70, col: 'bg-amber-500' },
      { label: 'Lost Books', val: '₹2,400', pct: 20, col: 'bg-blue-500' },
      { label: 'Damage Fines', val: '₹1,100', pct: 10, col: 'bg-rose-500' },
    ],
    mostBorrowedToday: [
      { t: 'Atomic Habits', n: 12 },
      { t: 'Clean Code', n: 8 },
      { t: 'Deep Work', n: 5 }
    ],
    activeMembersToday: [
      { m: 'Rajesh Kumar', b: 4 },
      { m: 'Anitha Sharma', b: 3 },
      { m: 'Suresh Raina', b: 2 }
    ],
    recentTransactions: [
      { name: 'Rajesh Kumar', reason: 'Overdue', amount: '₹450', time: '10:45 AM', id: 'INV-001' },
      { name: 'Anitha Sharma', reason: 'Damage', amount: '₹1,200', time: '09:30 AM', id: 'INV-002' },
      { name: 'Suresh Raina', reason: 'Lost', amount: '₹2,800', time: '08:15 AM', id: 'INV-003' }
    ]
  };

  if (isLoading && !overviewReport) {
    return (
      <div className="space-y-8 pb-20 animate-pulse">
        <div className="h-6 w-40 bg-gray-200 rounded-full"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-32">
              <div className="w-12 h-12 bg-gray-100 rounded-xl mb-4"></div>
              <div className="h-4 w-24 bg-gray-100 rounded mb-2"></div>
              <div className="h-6 w-16 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-80"></div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-80"></div>
        </div>
      </div>
    );
  }

  const {
    kpis = { totalBookValue: 0, totalBooksIssued: 0, activeMembers: 0, revenueCollected: 0 },
    activityTrend = [],
    hourlyActivity = [],
    categoryDistribution = [],
    staffAttendance = { present: 0, absent: 0, list: [] },
    staffEfficiency = [],
    revenueBreakdown = [],
    mostBorrowedToday = [],
    activeMembersToday = [],
    recentTransactions = []
  } = data || {};

  const totalPieVal = categoryDistribution.reduce((acc: number, cur: any) => acc + (cur.value || 0), 0) || 1;

  return (
    <div className="space-y-8 pb-20">
      {/* Dynamic Header Badge */}
      <div className="flex items-center gap-3">
         <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2 ${
           isDaily ? 'bg-rose-50 text-rose-600 animate-pulse' : 'bg-blue-50 text-blue-600'
         }`}>
            <div className={`w-2 h-2 rounded-full ${isDaily ? 'bg-rose-600' : 'bg-blue-600'}`}></div>
            {isDaily ? `Live Report: ${displayDate}` : `${filterType} Analysis`}
         </div>
      </div>

      {/* 1. KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Book Value', value: `₹${(kpis.totalBookValue || 0).toLocaleString('en-IN')}`, trend: '+8.4%', isUp: true, icon: Coins, color: 'rose' },
          { label: 'Total Books Issued', value: (kpis.totalBooksIssued || 0).toLocaleString(), trend: '+12.5%', isUp: true, icon: BookOpen, color: 'blue' },
          { label: 'Active Members', value: (kpis.activeMembers || 0).toLocaleString(), trend: '+4.2%', isUp: true, icon: Users, color: 'emerald' },
          { label: 'Revenue Collected', value: `₹${(kpis.revenueCollected || 0).toLocaleString('en-IN')}`, trend: '+2.1%', isUp: true, icon: CreditCard, color: 'indigo' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 bg-${stat.color}-50 text-${stat.color}-600 rounded-xl`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-sm font-bold ${stat.isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                {stat.trend}
                {stat.isUp ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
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
              {isDaily ? 'Hourly Activity' : 'Issue vs Return Trends'}
            </h3>
            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-600"></div> Issues</div>
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-indigo-200"></div> Returns</div>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={isDaily ? hourlyActivity : activityTrend}>
                <defs>
                  <linearGradient id="colorIssues" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey={isDaily ? "time" : "day"} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} dy={10} />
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
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color || '#6366F1'} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {categoryDistribution.slice(0, 6).map((cat: any, i: number) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color || '#6366F1' }}></div>
                  <span className="text-gray-600 font-medium">{cat.name}</span>
                </div>
                <span className="font-bold text-gray-900">{Math.round((cat.value || 0) / totalPieVal * 100)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Detailed Metrics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Staff Attendance</h3>
          <div className="flex items-center gap-4 mb-6">
             <div className="flex-1 bg-emerald-50 p-4 rounded-xl text-center">
                <p className="text-2xl font-black text-emerald-600">{staffAttendance.present}</p>
                <p className="text-[10px] font-bold text-emerald-800 uppercase">Present</p>
             </div>
             <div className="flex-1 bg-rose-50 p-4 rounded-xl text-center">
                <p className="text-2xl font-black text-rose-600">{staffAttendance.absent}</p>
                <p className="text-[10px] font-bold text-rose-800 uppercase">Absent</p>
             </div>
          </div>
          <div className="space-y-3">
             {staffAttendance.list.slice(0, 3).map((staffMember: any, i: number) => (
               <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold">{staffMember.name[0]}</div>
                     <span className="text-sm font-bold text-gray-700">{staffMember.name}</span>
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${staffMember.status === 'In' ? 'text-emerald-500' : 'text-rose-500'}`}>{staffMember.status}</span>
               </div>
             ))}
          </div>
        </div>

        {/* Staff Performance */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Staff Efficiency</h3>
          <div className="space-y-6">
            {staffEfficiency.slice(0, 3).map((staffMember: any, i: number) => (
              <div key={i}>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-gray-700 uppercase">{staffMember.name}</span>
                  <span className="text-blue-600">{staffMember.score}%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: `${staffMember.score}%` }}></div>
                </div>
                <p className="text-[9px] text-gray-400 mt-1 font-bold">{staffMember.tasks} Transactions processed today</p>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Analysis</h3>
          <div className="space-y-4">
             {revenueBreakdown.map((item: any, i: number) => (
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
      </div>

      {/* 4. Top Performers Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Most Borrowed Today</h3>
            <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded">Top 3</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-[10px] uppercase font-bold text-gray-400 tracking-widest">
                <tr>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4 text-right">Borrows</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {mostBorrowedToday.slice(0, 3).map((b: any, i: number) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-sm text-gray-800">{b.t}</td>
                    <td className="px-6 py-4 text-right font-black text-blue-600 text-sm">{b.n}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900">Active Members (Today)</h3>
            <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Top 3</span>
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
                {activeMembersToday.slice(0, 3).map((m: any, i: number) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-sm text-gray-800">{m.m}</td>
                    <td className="px-6 py-4 text-right font-black text-emerald-600 text-sm">{m.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 5. Recent Financial Activity */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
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
                <th className="px-6 py-4 text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentTransactions.slice(0, 5).map((p: any, i: number) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-gray-800 text-sm">{p.name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-amber-50 text-amber-600`}>{p.reason}</span>
                  </td>
                  <td className="px-6 py-4 font-black text-gray-900 text-sm">{p.amount}</td>
                  <td className="px-6 py-4 text-gray-400 text-xs font-medium">{p.time}</td>
                  <td className="px-6 py-4 text-right text-blue-600 font-bold text-xs uppercase cursor-pointer hover:underline">
                    {p.id}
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

export default ReportOverview;
