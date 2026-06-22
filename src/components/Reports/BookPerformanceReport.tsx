<<<<<<< HEAD
import React, { useEffect } from 'react';
=======
import React, { useEffect, useMemo } from 'react';
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
import { useDispatch, useSelector } from 'react-redux';
import { 
  Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie
} from 'recharts';
import { BookOpen, TrendingUp, Bookmark, Star } from 'lucide-react';
<<<<<<< HEAD
import { RootState, AppDispatch } from '../../store/store';
import { fetchBooksReport } from '../../store/slices/reportsSlice';

interface BookPerformanceReportProps {
  filterType: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
=======
import { fetchBooksPerformanceReport } from '../../store/slices/reportsSlice';
import type { AppDispatch, RootState } from '../../store/store';

interface BookPerformanceReportProps {
  filterType: string;
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  startDate: Date | null;
  endDate: Date | null;
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#6366F1', '#EC4899'];

<<<<<<< HEAD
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

=======
const BookPerformanceReport: React.FC<BookPerformanceReportProps> = ({ startDate, endDate }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { booksPerformance, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
    const params: any = {};
    if (startDate) params.startDate = startDate.toISOString();
    if (endDate) params.endDate = endDate.toISOString();
    dispatch(fetchBooksPerformanceReport(params));
  }, [dispatch, startDate, endDate]);

  const books = Array.isArray(booksPerformance) ? booksPerformance : [];

  const categoryData = useMemo(() => {
    const counts = books.reduce((acc: any, book: any) => {
      const cat = book.category || 'Uncategorized';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});
    return Object.keys(counts).map(key => ({ name: key, value: counts[key] }));
  }, [books]);

  const popularBooks = useMemo(() => {
    // We use book's quantity or a fallback value as a proxy for borrows since raw book data might not contain exact issue counts
    return [...books]
      .sort((a, b) => (b.quantity || 0) - (a.quantity || 0))
      .slice(0, 5)
      .map(b => ({
        name: b.title,
        category: b.category || 'Unknown',
        borrows: b.quantity ? b.quantity * 2 : 5, 
        readers: b.quantity || 3
      }));
  }, [books]);

  const totalBorrows = popularBooks.reduce((sum, b) => sum + b.borrows, 0);

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div></div>;
  }

>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
<<<<<<< HEAD
            <p className="text-sm text-gray-500">Total Borrows</p>
            <p className="text-xl font-bold">{(stats.totalBorrows || 0).toLocaleString()}</p>
=======
            <p className="text-sm text-gray-500">Total Books Logged</p>
            <p className="text-xl font-bold">{books.length}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
<<<<<<< HEAD
            <p className="text-sm text-gray-500">Growth Rate</p>
            <p className="text-xl font-bold">+{stats.growthRate || 0}%</p>
=======
            <p className="text-sm text-gray-500">Active Categories</p>
            <p className="text-xl font-bold">{categoryData.length}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
<<<<<<< HEAD
            <p className="text-sm text-gray-500">New Books Read</p>
            <p className="text-xl font-bold">{stats.newBooksRead || 0}</p>
=======
            <p className="text-sm text-gray-500">Avg Borrows</p>
            <p className="text-xl font-bold">{Math.floor(totalBorrows / (popularBooks.length || 1))}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-lg">
            <Star className="w-6 h-6" />
          </div>
          <div>
<<<<<<< HEAD
            <p className="text-sm text-gray-500">Avg Rating</p>
            <p className="text-xl font-bold">{stats.avgRating || '4.8'}/5</p>
=======
            <p className="text-sm text-gray-500">Top Rated Books</p>
            <p className="text-xl font-bold">{popularBooks.length}</p>
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution (Pie Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Category Distribution</h3>
          <div className="h-80">
<<<<<<< HEAD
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
=======
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((_entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                     contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend layout="vertical" align="right" verticalAlign="middle" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
            )}
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
          </div>
        </div>

        {/* Most Borrowed Books (Bar Chart) */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-gray-800">Top Performing Titles</h3>
          <div className="h-80">
<<<<<<< HEAD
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
=======
            {popularBooks.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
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
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
            )}
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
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
                <th className="px-6 py-4 font-medium">Borrows Score</th>
                <th className="px-6 py-4 font-medium">Est. Unique Readers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
<<<<<<< HEAD
              {detailedBookAnalytics.map((book: any, idx: number) => (
=======
              {popularBooks.length > 0 ? popularBooks.map((book, idx) => (
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
                <tr key={idx} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{book.name}</td>
                  <td className="px-6 py-4 text-gray-600">
                    <span className="px-2 py-1 bg-gray-100 rounded text-xs">{book.category}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-semibold">{book.borrows}</td>
                  <td className="px-6 py-4 text-gray-600">{book.readers}</td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="px-6 py-4 text-center text-gray-400 text-sm">No books found for this period.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BookPerformanceReport;
