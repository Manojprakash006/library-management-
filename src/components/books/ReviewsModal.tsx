import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaTrash, FaStar, FaRegStar } from 'react-icons/fa';
import toast from 'react-hot-toast';
import type { AppDispatch, RootState } from '../../store/store';
import { fetchReviewsByBookId, removeReview } from '../../features/Reviews/thunks';
import Loader from '../shared/Loader';

interface ReviewsModalProps {
  book: any;
  onClose: () => void;
}

const ReviewsModal: React.FC<ReviewsModalProps> = ({ book, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { reviews, isLoading, error } = useSelector((state: RootState) => state.reviews);
  const [reviewToDelete, setReviewToDelete] = useState<string | null>(null);
  const fetchedIds = React.useRef(new Set());

  useEffect(() => {
    if (book?._id && !fetchedIds.current.has(book._id)) {
      dispatch(fetchReviewsByBookId({ id: book._id }));
      fetchedIds.current.add(book._id);
    }
  }, [dispatch, book?._id]);

  const handleConfirmDelete = async () => {
    if (reviewToDelete) {
      try {
        await dispatch(removeReview(reviewToDelete)).unwrap();
        toast.success("Review deleted successfully!");
      } catch (err) {
        toast.error("Failed to delete review.");
      } finally {
        setReviewToDelete(null);
      }
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-gray-300" />);
      }
    }
    return <div className="flex gap-1">{stars}</div>;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm px-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-white rounded-t-lg">
          <h2 className="text-xl font-semibold text-gray-800">
            Reviews for "{book?.title}"
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
          {isLoading ? (
            <Loader text="Loading reviews..." />
          ) : error ? (
            <div className="text-red-500 text-center p-4">Error loading reviews: {error}</div>
          ) : reviews?.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              No reviews available for this book.
            </div>
          ) : (
            <div className="space-y-4">
              {reviews?.map((review) => (
                <div key={review._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 relative">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                        {review.memberName ? review.memberName.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{review.memberName || 'Unknown User'}</p>
                        <p className="text-xs text-gray-500">
                          {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : ''}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setReviewToDelete(review._id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors"
                      title="Delete Review"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                  
                  <div className="mt-2 mb-2">
                    {renderStars(review.rating || 0)}
                  </div>
                  
                  {review.reviewTitle && <h3 className="font-semibold text-gray-800 mt-2">{review.reviewTitle}</h3>}
                  <p className="text-gray-700 text-sm mt-1 whitespace-pre-wrap">{review.review}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {reviewToDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">Delete Review</h3>
            <p className="text-sm text-gray-600 mb-6">Are you sure you want to delete this review? This action cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setReviewToDelete(null)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewsModal;
