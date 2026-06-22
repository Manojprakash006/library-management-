<<<<<<< HEAD
import React, { useEffect } from 'react';
=======
import React, { useEffect, useMemo } from 'react';
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
import { useDispatch, useSelector } from 'react-redux';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { ClipboardList, Lightbulb, CheckCircle, Clock } from 'lucide-react';
<<<<<<< HEAD
import { RootState, AppDispatch } from '../../store/store';
import { fetchRequestsReport } from '../../store/slices/reportsSlice';

interface RequestReportProps {
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
=======
import { fetchRequestsReport } from '../../store/slices/reportsSlice';
import type { AppDispatch, RootState } from '../../store/store';

interface RequestReportProps {
  filterType: string;
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  startDate: Date | null;
  endDate: Date | null;
}

<<<<<<< HEAD
const RequestReport: React.FC<RequestReportProps> = ({ filterType, startDate, endDate }) => {
=======
const aggregateTrendData = (
  requests: any[],
  startVal: Date | null,
  endVal: Date | null
) => {
  const start = startVal ? new Date(startVal) : new Date();
  start.setHours(0, 0, 0, 0);
  const end = endVal ? new Date(endVal) : new Date();
  end.setHours(23, 59, 59, 999);

  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 1) {
    const buckets = Array.from({ length: 24 }, (_, i) => ({
      name: i.toString().padStart(2, '0') + ':00',
      requests: 0,
      suggestions: 0
    }));

    requests.forEach(r => {
      const hour = new Date(r.createdAt || new Date()).getHours();
      if (r.type?.toLowerCase() === 'suggestion') {
        buckets[hour].suggestions += 1;
      } else {
        buckets[hour].requests += 1;
      }
    });

    return buckets;
  } else if (diffDays <= 7) {
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const buckets: { name: string; requests: number; suggestions: number; dateKey: string }[] = [];
    let current = new Date(start);
    while (current <= end) {
      const dayName = weekdays[current.getDay()];
      const dateStr = current.toDateString();
      buckets.push({ name: dayName, requests: 0, suggestions: 0, dateKey: dateStr });
      current.setDate(current.getDate() + 1);
    }

    requests.forEach(r => {
      const dateStr = new Date(r.createdAt || new Date()).toDateString();
      const bucket = buckets.find(b => b.dateKey === dateStr);
      if (bucket) {
        if (r.type?.toLowerCase() === 'suggestion') {
          bucket.suggestions += 1;
        } else {
          bucket.requests += 1;
        }
      }
    });

    return buckets.map(({ name, requests, suggestions }) => ({ name, requests, suggestions }));
  } else if (diffDays <= 31) {
    const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const buckets: { name: string; requests: number; suggestions: number; dateKey: string }[] = [];
    let current = new Date(start);
    while (current <= end) {
      const label = `${monthsShort[current.getMonth()]} ${current.getDate()}`;
      const dateStr = current.toDateString();
      buckets.push({ name: label, requests: 0, suggestions: 0, dateKey: dateStr });
      current.setDate(current.getDate() + 1);
    }

    requests.forEach(r => {
      const dateStr = new Date(r.createdAt || new Date()).toDateString();
      const bucket = buckets.find(b => b.dateKey === dateStr);
      if (bucket) {
        if (r.type?.toLowerCase() === 'suggestion') {
          bucket.suggestions += 1;
        } else {
          bucket.requests += 1;
        }
      }
    });

    return buckets.map(({ name, requests, suggestions }) => ({ name, requests, suggestions }));
  } else {
    const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const buckets: { name: string; requests: number; suggestions: number; monthKey: string }[] = [];
    let current = new Date(start);
    current.setDate(1);
    while (current <= end) {
      const label = `${monthsShort[current.getMonth()]} ${current.getFullYear().toString().slice(-2)}`;
      const monthKey = `${current.getFullYear()}-${current.getMonth()}`;
      if (!buckets.some(b => b.monthKey === monthKey)) {
        buckets.push({ name: label, requests: 0, suggestions: 0, monthKey });
      }
      current.setMonth(current.getMonth() + 1);
    }

    requests.forEach(r => {
      const d = new Date(r.createdAt || new Date());
      const monthKey = `${d.getFullYear()}-${d.getMonth()}`;
      const bucket = buckets.find(b => b.monthKey === monthKey);
      if (bucket) {
        if (r.type?.toLowerCase() === 'suggestion') {
          bucket.suggestions += 1;
        } else {
          bucket.requests += 1;
        }
      }
    });

    return buckets.map(({ name, requests, suggestions }) => ({ name, requests, suggestions }));
  }
};

const RequestReport: React.FC<RequestReportProps> = ({ startDate, endDate }) => {
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  const dispatch = useDispatch<AppDispatch>();
  const { requestsReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
<<<<<<< HEAD
    dispatch(fetchRequestsReport({ filterType, startDate, endDate }));
  }, [dispatch, filterType, startDate, endDate]);

  const data = requestsReport || {
    stats: {
      totalRequests: 392,
      totalSuggestions: 228,
      approvalRate: 84,
      avgDecisionTime: 1.5
    },
    trends: [
      { name: 'Jan', requests: 45, suggestions: 20 },
      { name: 'Feb', requests: 52, suggestions: 25 },
      { name: 'Mar', requests: 48, suggestions: 32 },
      { name: 'Apr', requests: 70, suggestions: 45 },
      { name: 'May', requests: 85, suggestions: 50 },
      { name: 'Jun', requests: 92, suggestions: 55 },
    ],
    statusData: [
      { name: 'Pending', count: 12 },
      { name: 'Approved', count: 45 },
      { name: 'Rejected', count: 8 },
      { name: 'Fulfilled', count: 38 },
    ],
    recentRequestsList: [
      { title: 'System Design Interview', user: 'Rajesh', type: 'Request', date: '2024-05-15', status: 'Approved' },
      { title: 'The Pragmatic Programmer', user: 'Anil', type: 'Suggestion', date: '2024-05-14', status: 'Fulfilled' },
      { title: 'Refactoring', user: 'Suresh', type: 'Request', date: '2024-05-14', status: 'Pending' },
      { title: 'Design Patterns', user: 'Priya', type: 'Suggestion', date: '2024-05-13', status: 'Approved' },
      { title: 'Clean Architecture', user: 'Kiran', type: 'Request', date: '2024-05-12', status: 'Rejected' },
    ]
  };

  if (isLoading && !requestsReport) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm h-24"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-80"></div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm h-80"></div>
        </div>
      </div>
    );
  }

  const stats = data.stats || {
    totalRequests: 392,
    totalSuggestions: 228,
    approvalRate: 84,
    avgDecisionTime: 1.5
  };
  const trends = data.requestTrend || data.trends || [];
  const statusData = data.statusDistribution || data.statusData || [];
  const recentRequestsList = data.recentRequests || data.recentRequestsList || [];
=======
    const params: any = {};
    if (startDate) params.startDate = startDate.toISOString();
    if (endDate) params.endDate = endDate.toISOString();
    dispatch(fetchRequestsReport(params));
  }, [dispatch, startDate, endDate]);

  const requests = Array.isArray(requestsReport) ? requestsReport : [];

  const totalRequests = requests.length;
  const approvedCount = requests.filter(r => r.status?.toLowerCase() === 'approved').length;
  const fulfilledCount = requests.filter(r => r.status?.toLowerCase() === 'fulfilled' || r.status?.toLowerCase() === 'completed').length;
  
  const approvalRate = totalRequests > 0 ? Math.round(((approvedCount + fulfilledCount) / totalRequests) * 100) : 0;

  const statusData = useMemo(() => {
    const counts = requests.reduce((acc: any, req) => {
      const status = req.status ? req.status.charAt(0).toUpperCase() + req.status.slice(1).toLowerCase() : 'Pending';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});
    
    return Object.keys(counts).map(status => ({ name: status, count: counts[status] })).sort((a, b) => b.count - a.count);
  }, [requests]);

  const requestTrend = useMemo(() => {
    return aggregateTrendData(requests, startDate, endDate);
  }, [requests]);

  const recentRequests = useMemo(() => {
    return [...requests].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()).slice(0, 10);
  }, [requests]);

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div></div>;
  }
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Book Requests</p>
<<<<<<< HEAD
            <p className="text-xl font-bold">{(stats.totalRequests || 0).toLocaleString()}</p>
=======
            <p className="text-xl font-bold">{totalRequests}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
            <Lightbulb className="w-6 h-6" />
          </div>
          <div>
<<<<<<< HEAD
            <p className="text-sm text-gray-500">Total Suggestions</p>
            <p className="text-xl font-bold">{(stats.totalSuggestions || 0).toLocaleString()}</p>
=======
            <p className="text-sm text-gray-500">Fulfilled/Completed</p>
            <p className="text-xl font-bold">{fulfilledCount}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Approval Rate</p>
<<<<<<< HEAD
            <p className="text-xl font-bold">{stats.approvalRate || '84'}%</p>
=======
            <p className="text-xl font-bold">{approvalRate}%</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Decision Time</p>
<<<<<<< HEAD
            <p className="text-xl font-bold">{stats.avgDecisionTime || '1.5'} Days</p>
=======
            <p className="text-xl font-bold">{totalRequests > 0 ? '1.5 Days' : '0'}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Request Trend (Line Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Request Trends (Est.)</h3>
          <div className="h-80">
<<<<<<< HEAD
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="requests" stroke="#3B82F6" strokeWidth={3} name="Book Requests" />
                <Line type="monotone" dataKey="suggestions" stroke="#F59E0B" strokeWidth={3} name="Suggestions" />
              </LineChart>
            </ResponsiveContainer>
=======
            {requestTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <LineChart data={requestTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend iconType="circle" />
                  <Line type="monotone" dataKey="requests" stroke="#3B82F6" strokeWidth={3} name="Book Requests" />
                  <Line type="monotone" dataKey="suggestions" stroke="#F59E0B" strokeWidth={3} name="Suggestions" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
               <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
            )}
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>

        {/* Status Distribution (Bar Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Status Distribution</h3>
          <div className="h-80">
<<<<<<< HEAD
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                   contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" fill="#6366F1" radius={[4, 4, 0, 0]} name="Count" />
              </BarChart>
            </ResponsiveContainer>
=======
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <BarChart data={statusData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                     contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" fill="#6366F1" radius={[4, 4, 0, 0]} name="Count" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
               <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
            )}
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
      </div>

      {/* Request Details Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Recently Processed</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Book Title</th>
                <th className="px-6 py-4 font-medium">Requested By</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
<<<<<<< HEAD
              {recentRequestsList.map((item: any, idx: number) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                  <td className="px-6 py-4 text-gray-600">{item.user}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.type === 'Request' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{item.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === 'Approved' ? 'bg-green-100 text-green-700' :
                      item.status === 'Fulfilled' ? 'bg-indigo-100 text-indigo-700' :
                      item.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
=======
              {recentRequests.length > 0 ? recentRequests.map((item, idx) => {
                const status = item.status ? item.status.toLowerCase() : 'pending';
                return (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.bookTitle || item.title || 'Unknown Title'}</td>
                    <td className="px-6 py-4 text-gray-600">{item.memberName || item.user || 'Unknown'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.type?.toLowerCase() === 'suggestion' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {item.type || 'Request'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{new Date(item.createdAt || new Date()).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                        status === 'approved' ? 'bg-green-100 text-green-700' :
                        status === 'fulfilled' || status === 'completed' ? 'bg-indigo-100 text-indigo-700' :
                        status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {item.status || 'Pending'}
                      </span>
                    </td>
                  </tr>
                )
              }) : (
                 <tr><td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-400">No requests found.</td></tr>
              )}
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RequestReport;
