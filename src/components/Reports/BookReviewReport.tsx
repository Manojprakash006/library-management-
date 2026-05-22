import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Cell
} from 'recharts';
import { Star, MessageSquare, ThumbsUp } from 'lucide-react';
import { fetchReviewsReport } from '../../store/slices/reportsSlice';
import type { AppDispatch, RootState } from '../../store/store';

interface BookReviewReportProps {
  filterType?: string;
  startDate?: Date | null;
  endDate?: Date | null;
}

const BookReviewReport: React.FC<BookReviewReportProps> = ({ startDate, endDate }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { reviewsReport, isLoading } = useSelector((state: RootState) => state.reports);

  useEffect(() => {
    const params: any = {};
    if (startDate) params.startDate = startDate.toISOString();
    if (endDate) params.endDate = endDate.toISOString();
    dispatch(fetchReviewsReport(params));
  }, [dispatch, startDate, endDate]);

  const reviews = Array.isArray(reviewsReport) ? reviewsReport : [];

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const positivePercentage = useMemo(() => {
    if (reviews.length === 0) return 0;
    const positiveCount = reviews.filter(r => (Number(r.rating) || 0) >= 4).length;
    return Math.round((positiveCount / reviews.length) * 100);
  }, [reviews]);

  const ratingDistribution = useMemo(() => {
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(r => {
      const rate = Math.round(Number(r.rating) || 0);
      if (rate >= 1 && rate <= 5) counts[rate]++;
    });

    return [
      { rating: '5 Stars', count: counts[5], color: '#10B981' },
      { rating: '4 Stars', count: counts[4], color: '#3B82F6' },
      { rating: '3 Stars', count: counts[3], color: '#F59E0B' },
      { rating: '2 Stars', count: counts[2], color: '#EF4444' },
      { rating: '1 Star', count: counts[1], color: '#991B1B' },
    ];
  }, [reviews]);

  const recentReviews = useMemo(() => {
    return [...reviews].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()).slice(0, 10);
  }, [reviews]);

  const topRatedBooks = useMemo(() => {
    const bookMap = reviews.reduce((acc: any, r) => {
      const title = r.bookTitle || r.book?.title || 'Unknown Book';
      if (!acc[title]) acc[title] = { sum: 0, count: 0 };
      acc[title].sum += (Number(r.rating) || 0);
      acc[title].count += 1;
      return acc;
    }, {});

    return Object.keys(bookMap).map(title => ({
      title,
      rating: (bookMap[title].sum / bookMap[title].count).toFixed(1),
      reviews: bookMap[title].count
    })).sort((a, b) => Number(b.rating) - Number(a.rating)).slice(0, 5);
  }, [reviews]);

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div></div>;
  }

  return (
    <div className="space-y-6 pb-20">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
            <Star className="w-6 h-6 fill-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Average Rating</p>
            <p className="text-xl font-bold">{averageRating} / 5.0</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Reviews</p>
            <p className="text-xl font-bold">{reviews.length}</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <ThumbsUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Positive Feedback</p>
            <p className="text-xl font-bold">{positivePercentage}%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rating Distribution */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Rating Distribution</h3>
          <div className="h-64">
            {reviews.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <BarChart data={ratingDistribution} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="rating" type="category" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 'bold'}} />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none'}} />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                    {ratingDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
               <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
            )}
          </div>
        </div>

        {/* Top Rated Books */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">Top Rated Books</h3>
          </div>
          <table className="w-full text-left flex-1">
            <thead className="bg-gray-50 text-[10px] uppercase font-bold text-gray-400 tracking-widest">
              <tr>
                <th className="px-6 py-4">Book Title</th>
                <th className="px-6 py-4">Rating</th>
                <th className="px-6 py-4 text-right">Reviews</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {topRatedBooks.length > 0 ? topRatedBooks.map((book, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors text-sm">
                  <td className="px-6 py-4 font-bold text-gray-800">{book.title}</td>
                  <td className="px-6 py-4 flex items-center gap-1 text-yellow-600 font-bold">
                    <Star className="w-3 h-3 fill-yellow-600" />
                    {book.rating}
                  </td>
                  <td className="px-6 py-4 text-right text-gray-500 font-medium">{book.reviews}</td>
                </tr>
              )) : (
                 <tr><td colSpan={3} className="px-6 py-4 text-center text-gray-400 text-sm">No books rated yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Reviews Feed */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-800">Recent Member Reviews</h3>
          <button className="text-blue-600 text-sm font-bold hover:underline">View All Feedback</button>
        </div>
        <div className="divide-y divide-gray-50">
          {recentReviews.length > 0 ? recentReviews.map((review, idx) => (
            <div key={idx} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-gray-900">{review.bookTitle || review.book?.title || 'Unknown Book'}</h4>
                  <p className="text-xs text-gray-500 font-medium">Reviewed by <span className="text-blue-600">{review.memberName || review.member?.name || 'Anonymous'}</span> • {new Date(review.createdAt || new Date()).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < (Number(review.rating) || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} 
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-600 italic leading-relaxed">"{review.review || review.comment || 'No comment provided.'}"</p>
            </div>
          )) : (
            <div className="p-6 text-center text-gray-400 text-sm">No recent reviews found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookReviewReport;
