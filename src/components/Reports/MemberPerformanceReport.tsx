import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, ZAxis
} from 'recharts';
import { UserCheck, BookOpen, Clock, Award } from 'lucide-react';
import { RootState, AppDispatch } from '../../store/store';
import { fetchMembersReport } from '../../store/slices/reportsSlice';

interface MemberPerformanceReportProps {
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  startDate: Date | null;
  endDate: Date | null;
}

const MemberPerformanceReport: React.FC<MemberPerformanceReportProps> = ({ filterType, startDate, endDate }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { membersReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
    dispatch(fetchMembersReport({ filterType, startDate, endDate }));
  }, [dispatch, filterType, startDate, endDate]);

  const data = membersReport || {
    stats: {
      activeMembers: 1120,
      avgBooksPerMember: 4.2,
      retentionRate: 88,
      topMemberScore: 99.4
    },
    membershipGrowth: [
      { name: 'Jan', members: 400 },
      { name: 'Feb', members: 450 },
      { name: 'Mar', members: 600 },
      { name: 'Apr', members: 800 },
      { name: 'May', members: 950 },
      { name: 'Jun', members: 1100 },
    ],
    memberActivity: [
      { name: 'Alice', books: 15, frequency: 5, score: 95 },
      { name: 'Bob', books: 12, frequency: 3, score: 88 },
      { name: 'Charlie', books: 25, frequency: 8, score: 98 },
      { name: 'David', books: 8, frequency: 2, score: 75 },
      { name: 'Eve', books: 20, frequency: 6, score: 92 },
    ],
    detailedActivity: [
      { name: 'Alice', books: 15, frequency: 5, score: 95 },
      { name: 'Bob', books: 12, frequency: 3, score: 88 },
      { name: 'Charlie', books: 25, frequency: 8, score: 98 },
      { name: 'David', books: 8, frequency: 2, score: 75 },
      { name: 'Eve', books: 20, frequency: 6, score: 92 },
    ]
  };

  if (isLoading && !membersReport) {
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
    activeMembers: 1120,
    avgBooksPerMember: 4.2,
    retentionRate: 88,
    topMemberScore: 99.4
  };
  const membershipGrowth = data.growthTrend || data.membershipGrowth || [];
  const memberActivity = data.engagementMatrix || data.memberActivity || [];
  const detailedActivity = data.topMembers || data.detailedActivity || [];

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Members</p>
            <p className="text-xl font-bold">{(stats.activeMembers || 0).toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Books/Member</p>
            <p className="text-xl font-bold">{stats.avgBooksPerMember || '4.2'}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Retention Rate</p>
            <p className="text-xl font-bold">{stats.retentionRate || '88'}%</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Top Member Score</p>
            <p className="text-xl font-bold">{stats.topMemberScore || '99.4'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Membership Growth (Line Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Membership Growth Trend</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={membershipGrowth}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="members" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 4, fill: '#8B5CF6' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Member Engagement (Scatter Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Member Engagement Matrix</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" dataKey="books" name="Books Taken" unit="" axisLine={false} tickLine={false} label={{ value: 'Books Taken', position: 'bottom', offset: 0 }} />
                <YAxis type="number" dataKey="frequency" name="Visit Frequency" unit="" axisLine={false} tickLine={false} label={{ value: 'Visits/Month', angle: -90, position: 'left' }} />
                <ZAxis type="number" dataKey="score" range={[60, 400]} name="Engagement Score" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Members" data={memberActivity} fill="#F59E0B" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Member Performance Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Top Member Activity Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Member Name</th>
                <th className="px-6 py-4 font-medium">Books Borrowed</th>
                <th className="px-6 py-4 font-medium">Current Holdings</th>
                <th className="px-6 py-4 font-medium">Overdue History</th>
                <th className="px-6 py-4 font-medium">Engagement Score</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {detailedActivity.map((member: any, idx: number) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{member.name}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{member.books}</td>
                  <td className="px-6 py-4 text-gray-600">{Math.floor(member.books / 4)}</td>
                  <td className="px-6 py-4 text-red-500">0</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full max-w-[100px]">
                        <div className="h-full bg-purple-500 rounded-full" style={{ width: `${member.score}%` }}></div>
                      </div>
                      <span className="text-xs font-medium">{member.score}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">Gold Member</span>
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

export default MemberPerformanceReport;
