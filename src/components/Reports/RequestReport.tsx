import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line
} from 'recharts';
import { ClipboardList, Lightbulb, CheckCircle, Clock } from 'lucide-react';
import { RootState, AppDispatch } from '../../store/store';
import { fetchRequestsReport } from '../../store/slices/reportsSlice';

interface RequestReportProps {
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  startDate: Date | null;
  endDate: Date | null;
}

const RequestReport: React.FC<RequestReportProps> = ({ filterType, startDate, endDate }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { requestsReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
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
            <p className="text-xl font-bold">{(stats.totalRequests || 0).toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
            <Lightbulb className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Suggestions</p>
            <p className="text-xl font-bold">{(stats.totalSuggestions || 0).toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Approval Rate</p>
            <p className="text-xl font-bold">{stats.approvalRate || '84'}%</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Decision Time</p>
            <p className="text-xl font-bold">{stats.avgDecisionTime || '1.5'} Days</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Request Trend (Line Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Request & Suggestion Trends</h3>
          <div className="h-80">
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
          </div>
        </div>

        {/* Status Distribution (Bar Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Current Status Distribution</h3>
          <div className="h-80">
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
          </div>
        </div>
      </div>

      {/* Request Details Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Recently Processed Requests</h3>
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
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RequestReport;
