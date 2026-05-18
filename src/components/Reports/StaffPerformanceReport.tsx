import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { Users, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { RootState, AppDispatch } from '../../store/store';
import { fetchStaffReport } from '../../store/slices/reportsSlice';

interface StaffPerformanceReportProps {
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  startDate: Date | null;
  endDate: Date | null;
}

const StaffPerformanceReport: React.FC<StaffPerformanceReportProps> = ({ filterType, startDate, endDate }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { staffReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
    dispatch(fetchStaffReport({ filterType, startDate, endDate }));
  }, [dispatch, filterType, startDate, endDate]);

  const data = staffReport || {
    stats: {
      totalStaff: 15,
      avgAttendance: 94,
      avgWorkingHours: 7.8,
      lateComers: 2
    },
    attendanceTrends: [
      { name: 'Mon', present: 12, absent: 2, late: 1 },
      { name: 'Tue', present: 14, absent: 1, late: 0 },
      { name: 'Wed', present: 13, absent: 2, late: 0 },
      { name: 'Thu', present: 15, absent: 0, late: 0 },
      { name: 'Fri', present: 11, absent: 3, late: 1 },
      { name: 'Sat', present: 14, absent: 1, late: 0 },
      { name: 'Sun', present: 10, absent: 5, late: 0 },
    ],
    productivity: [
      { name: 'Alex', booksProcessed: 45, accuracy: 98, responseTime: 12 },
      { name: 'Sarah', booksProcessed: 52, accuracy: 95, responseTime: 10 },
      { name: 'John', booksProcessed: 38, accuracy: 99, responseTime: 15 },
      { name: 'Emily', booksProcessed: 61, accuracy: 92, responseTime: 8 },
      { name: 'Mike', booksProcessed: 48, accuracy: 97, responseTime: 11 },
    ],
    details: [
      { name: 'Alex', booksProcessed: 45, accuracy: 98, responseTime: 12 },
      { name: 'Sarah', booksProcessed: 52, accuracy: 95, responseTime: 10 },
      { name: 'John', booksProcessed: 38, accuracy: 99, responseTime: 15 },
      { name: 'Emily', booksProcessed: 61, accuracy: 92, responseTime: 8 },
      { name: 'Mike', booksProcessed: 48, accuracy: 97, responseTime: 11 },
    ]
  };

  if (isLoading && !staffReport) {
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

  const { stats, attendanceTrends, productivity, details } = data;

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Staff</p>
            <p className="text-xl font-bold">{stats.totalStaff}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-lg">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Attendance</p>
            <p className="text-xl font-bold">{stats.avgAttendance}%</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Working Hrs</p>
            <p className="text-xl font-bold">{stats.avgWorkingHours}h</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-red-50 text-red-600 rounded-lg">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Late Comers</p>
            <p className="text-xl font-bold">{stats.lateComers}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Graph */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Attendance Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceTrends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
                <Bar dataKey="present" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Present" />
                <Bar dataKey="absent" fill="#EF4444" radius={[4, 4, 0, 0]} name="Absent" />
                <Bar dataKey="late" fill="#F59E0B" radius={[4, 4, 0, 0]} name="Late" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Graph */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Staff Productivity (Books Processed)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productivity}>
                <defs>
                  <linearGradient id="colorBooks" x1="0" y1="0" x2="0" y2="1">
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
                <Area type="monotone" dataKey="booksProcessed" stroke="#10B981" fillOpacity={1} fill="url(#colorBooks)" name="Books Processed" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Staff Performance Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Staff Name</th>
                <th className="px-6 py-4 font-medium">Books Handled</th>
                <th className="px-6 py-4 font-medium">Attendance Rate</th>
                <th className="px-6 py-4 font-medium">Avg Response Time</th>
                <th className="px-6 py-4 font-medium">Accuracy</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {details.map((staffMember: any, idx: number) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{staffMember.name}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{staffMember.booksProcessed}</td>
                  <td className="px-6 py-4 text-gray-600">96%</td>
                  <td className="px-6 py-4 text-gray-600">{staffMember.responseTime} mins</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full max-w-[100px]">
                        <div className="h-full bg-green-500 rounded-full" style={{ width: `${staffMember.accuracy}%` }}></div>
                      </div>
                      <span className="text-xs font-medium">{staffMember.accuracy}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Excellent</span>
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

export default StaffPerformanceReport;
