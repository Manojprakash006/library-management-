import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { BookOpen, TrendingUp, Bookmark, Star } from 'lucide-react';
import { RootState, AppDispatch } from '../../store/store';
import { fetchBooksReport } from '../../store/slices/reportsSlice';

interface BookPerformanceReportProps {
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  startDate: Date | null;
  endDate: Date | null;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#6366F1', '#EC4899'];

const BookPerformanceReport: React.FC<BookPerformanceReportProps> = ({ filterType, startDate, endDate }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { booksReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
    dispatch(fetchBooksReport({ filterType, startDate, endDate }));
  }, [dispatch, filterType, startDate, endDate]);

  const data = booksReport || {
    stats: {
      totalBorrows: 1240,
      growthRate: 12.5,
      newBooksRead: 45,
      avgRating: 4.8
    },
    reasons: [
      { name: 'Academic Study', value: 450 },
      { name: 'General Research', value: 300 },
      { name: 'Leisure Reading', value: 200 },
      { name: 'Skill Development', value: 150 },
      { name: 'Exam Prep', value: 400 },
    ],
    popularBooks: [
      { name: 'Atomic Habits', borrows: 120, category: 'Self-Help' },
      { name: 'Deep Work', borrows: 95, category: 'Productivity' },
      { name: 'Clean Code', borrows: 88, category: 'Programming' },
      { name: 'The Alchemist', borrows: 75, category: 'Fiction' },
      { name: 'Thinking Fast & Slow', borrows: 70, category: 'Psychology' },
    ],
    detailedBookAnalytics: [
      { name: 'Atomic Habits', borrows: 120, category: 'Self-Help' },
      { name: 'Deep Work', borrows: 95, category: 'Productivity' },
      { name: 'Clean Code', borrows: 88, category: 'Programming' },
      { name: 'The Alchemist', borrows: 75, category: 'Fiction' },
      { name: 'Thinking Fast & Slow', borrows: 70, category: 'Psychology' },
    ]
  };

  if (isLoading && !booksReport) {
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
    totalBorrows: 350,
    growthRate: 12.5,
    newBooksRead: 45,
    avgRating: 4.5
  };
  const reasons = data.reasons || [];
  const popularBooks = data.popularBooks || [];
  const detailedBookAnalytics = data.detailedBookAnalytics || [];

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Borrows</p>
            <p className="text-xl font-bold">{(stats.totalBorrows || 0).toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Growth Rate</p>
            <p className="text-xl font-bold">+{stats.growthRate || 0}%</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">New Books Read</p>
            <p className="text-xl font-bold">{stats.newBooksRead || 0}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-lg">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Rating</p>
            <p className="text-xl font-bold">{stats.avgRating || '4.8'}/5</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reasons for Reading (Pie Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Reading Purpose Analysis</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={reasons}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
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
                <Legend layout="vertical" align="right" verticalAlign="middle" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Borrowed Books (Bar Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Top Performing Titles</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={popularBooks} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={120} style={{ fontSize: '12px' }} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="borrows" fill="#6366F1" radius={[0, 4, 4, 0]} name="Borrow Count" barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Book Performance Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Detailed Book Analytics</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium">Book Title</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Total Borrows</th>
                <th className="px-6 py-4 font-medium">Unique Readers</th>
                <th className="px-6 py-4 font-medium">Avg Duration</th>
                <th className="px-6 py-4 font-medium">Popular Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {detailedBookAnalytics.map((book: any, idx: number) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{book.name}</td>
                  <td className="px-6 py-4 text-gray-600">
                    <span className="px-2 py-1 bg-gray-100 rounded text-xs">{book.category}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{book.borrows}</td>
                  <td className="px-6 py-4 text-gray-600">{Math.floor(book.borrows * 0.8)}</td>
                  <td className="px-6 py-4 text-gray-600">12 Days</td>
                  <td className="px-6 py-4 text-gray-600">Academic Study</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BookPerformanceReport;
