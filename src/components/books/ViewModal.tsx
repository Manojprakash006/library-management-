import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBookCopies } from "../../store/slices/booksSlice";
import type { RootState, AppDispatch } from "../../store/store";
import idIcon from "../../assets/Id.png";
import locationIcon from "../../assets/location.png";
import dateIcon from "../../assets/date.png";
import isbnIcon from "../../assets/ISBN.png";
import bookIcon from "../../assets/book.png";
import type { Book } from "../../types/Types";


type ViewBookModalProps = {
  book: Book;
  onClose: () => void;
};

function isOverdue(dateStr: string): boolean {
  return new Date(dateStr) < new Date();
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

type StatusBadgeProps = {
  status: string;
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const normalizedStatus = status?.toLowerCase() || '';
  return (
    <span
      className={`inline-block px-3 py-0.5 rounded-full text-xs font-semibold tracking-wide ${
        normalizedStatus === "available"
          ? "bg-[#00C950] text-white"
          : normalizedStatus === "issued"
          ? "bg-[#FB2C36] text-white"
          : normalizedStatus === "reserved"
          ? "bg-yellow-500 text-white"
          : normalizedStatus === "damaged"
          ? "bg-gray-500 text-white"
          : "bg-gray-400 text-white"
      }`}
    >
      {status || "Unknown"}
    </span>
  );
};

type CategoryBadgeProps = {
  label: string;
};

const CategoryBadge: React.FC<CategoryBadgeProps> = ({ label }) => (
  <span className="inline-block px-3 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-500 border border-indigo-200">
    {label}
  </span>
);

type MetaFieldProps = {
  icon: string;
  label: string;
  value: string;
  valueClassName?: string;
};

const MetaField: React.FC<MetaFieldProps> = ({
  icon,
  label,
  value,
  valueClassName = "text-gray-900",
}) => (
  <div className="flex flex-col gap-0.5">
    <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium">
      <img src={icon} alt={label} className="w-4 h-4 opacity-70" />
      {label}
    </div>
    <div className={`text-sm font-medium pl-5 ${valueClassName}`}>{value}</div>
  </div>
);

const ViewBookModal: React.FC<ViewBookModalProps> = ({ book, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedBookCopies, isLoading } = useSelector((state: RootState) => state.books);

  useEffect(() => {
    dispatch(fetchBookCopies(book._id));
  }, [dispatch, book._id]);

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
      onClick={(e) => e.target === e.currentTarget && onClose()} >
      <div className="bg-white rounded-2xl w-120 max-w-[95vw] max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-xl bg-[#4F39F6] flex items-center justify-center shrink-0">
            <img src={bookIcon} alt="book" className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-base text-gray-900">Book Details</p>
            <p className="text-xs text-gray-400 mt-0.5">
              View detailed information about the book.
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 transition-colors"  >
            ✕
          </button>
        </div>
        <div className="px-5 py-5 space-y-5">
          <div className="bg-gray-50 rounded-xl px-4 py-4 border border-gray-100">
            <div className="flex justify-between items-start flex-wrap gap-2">
              <p className="font-bold text-lg text-gray-900 flex-1">
                {book.title}
              </p>

              <div className="flex gap-1.5 flex-wrap">
                <StatusBadge status={book.status} />
                <CategoryBadge label={book.category} />
              </div>
            </div>

            <p className="text-sm text-gray-500 mt-1">by {book.author}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <MetaField icon={idIcon} label="Book ID" value={book.bookId || book._id} />

            <MetaField icon={locationIcon} label="Location" value={book.rackNumber || book.location || 'N/A'} />

            <MetaField
              icon={isbnIcon}
              label="ISBN"
              value={book.isbn || "N/A"}
            />

            <MetaField icon={bookIcon} label="Category" value={book.category} />

            <MetaField
              icon={dateIcon}
              label="Date Added"
              value={formatDate(book.createdAt || book.dateAdded || "")}
            />

            <MetaField icon={bookIcon} label="Total Copies" value={String(book.quantity || 0)} />
            <MetaField icon={bookIcon} label="Damaged Copies" value={String(book.damagedQuantity || 0)} valueClassName="text-orange-600" />
            <MetaField icon={bookIcon} label="Lost Copies" value={String(book.lostQuantity || 0)} valueClassName="text-red-600" />
          </div>

          {book.status === "Available" && (
            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-emerald-700">
                  Available for Borrowing
                </p>
                <p className="text-xs text-emerald-500 mt-0.5">
                  This book is currently on the shelf and ready to issue.
                </p>
              </div>
            </div>
          )}

          {book.status === "Issued" && book.currentIssue && (
            <>
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-4">
                <p className="text-red-500 font-semibold text-sm mb-3">
                  Currently Issued
                </p>

                <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm">
                  <span className="text-gray-500">Issued To:</span>
                  <span className="text-right font-medium">
                    {book.currentIssue.borrowerName} (ID:{" "}
                    {book.currentIssue.borrowerId})
                  </span>

                  <span className="text-gray-500">Issue Date:</span>
                  <span className="text-right font-medium">
                    {formatDate(book.currentIssue.issueDate)}
                  </span>

                  <span className="text-gray-500">Due Date:</span>
                  <span
                    className={`text-right font-semibold ${
                      isOverdue(book.currentIssue.dueDate)
                        ? "text-[#FB2C36]"
                        : ""
                    }`}
                  >
                    {formatDate(book.currentIssue.dueDate)}
                    {isOverdue(book.currentIssue.dueDate) && (
                      <span className="ml-1 text-xs">(Overdue)</span>
                    )}
                  </span>

                  <span className="text-gray-500">Type:</span>
                  <span className="text-right font-medium">
                    {book.currentIssue.type}
                  </span>
                </div>
              </div>

              {book.issueHistory && book.issueHistory.length > 0 && (
                <div>
                  <p className="font-semibold text-sm text-gray-900 mb-3">
                    Issue History
                  </p>

                  <div className="flex flex-col gap-2">
                    {book.issueHistory.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-gray-100 bg-gray-50 text-sm"
                      >
                        <div>
                          <p className="font-semibold">{record.borrowerName}</p>
                          <p className="text-xs text-gray-400">
                            {formatDate(record.issueDate)}
                          </p>
                        </div>

                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            record.status === "Active"
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {record.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Individual Copies Section */}
          <div className="pt-4 border-t border-gray-100">
            <p className="font-bold text-sm text-gray-900 mb-3 flex items-center justify-between">
              Individual Book Copies
              <span className="text-[10px] font-bold text-gray-400 uppercase bg-gray-100 px-2 py-0.5 rounded-full">
                Total: {selectedBookCopies?.length || 0}
              </span>
            </p>

            <div className="space-y-2">
              {isLoading && selectedBookCopies.length === 0 ? (
                <div className="flex justify-center py-4">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
                </div>
              ) : selectedBookCopies?.length > 0 ? (
                <div className="grid grid-cols-1 gap-2">
                  {selectedBookCopies.map((copy: any) => (
                    <div key={copy._id} className="flex items-center justify-between px-3 py-2.5 rounded-xl border border-gray-100 bg-white shadow-sm hover:border-indigo-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          copy.status?.toLowerCase() === 'available' ? 'bg-green-500' :
                          copy.status?.toLowerCase() === 'issued' ? 'bg-red-500' :
                          'bg-gray-400'
                        }`} />
                        <div>
                          <p className="text-xs font-bold text-gray-900">{copy.copyNumber}</p>
                          <p className="text-[10px] text-gray-400 font-medium">
                            Condition: <span className={`font-bold uppercase ${
                              copy.condition?.toLowerCase() === 'damaged' ? 'text-orange-600 bg-orange-50 px-1 rounded' : 
                              copy.condition?.toLowerCase() === 'lost' ? 'text-red-600 bg-red-50 px-1 rounded' : 
                              'text-indigo-500'
                            }`}>{copy.condition}</span>
                          </p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        copy.status?.toLowerCase() === 'available' ? 'bg-green-50 text-green-600' :
                        copy.status?.toLowerCase() === 'issued' ? 'bg-red-50 text-red-600' :
                        'bg-gray-100 text-gray-500'
                      }`}>
                        {copy.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic text-center py-2">No individual copies tracked for this book.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewBookModal;
