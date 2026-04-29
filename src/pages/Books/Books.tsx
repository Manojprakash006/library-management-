import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchBooks, setPagination } from "../../store/slices/booksSlice";
import ViewBookModal from "../../components/books/ViewModal";
import AddNewBookModal from "../../components/Dashboard/QuickAction/AddNewBook";
import { FONTS } from "../../uiconstants/constants";
import view from "../../assets/view.png";
import edit from "../../assets/edit.png";
import deletei from "../../assets/delete.png";
import EditNewBookModal from "../../components/books/EditBook";
import DeleteBookModal from "../../components/books/DeleteModal";
// import Loader from "../../components/shared/Loader";
import TableSkeleton from "../../components/shared/TableSkeleton";
import IssueBook from "../../components/IssueBook/IssueBook";

import Pagination from "../../components/shared/Pagination";
// import  { FaStar } from "react-icons/fa";
import ReviewsModal from "../../components/books/ReviewsModal";

// ... (Book type remains same)

export default function Books() {
  const dispatch = useDispatch<AppDispatch>();
  const { books, isLoading, total, page, limit, totalPages } = useSelector((state: RootState) => state.books);

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [search, setSearch] = useState("");
  const [showAddBook, setShowAddBook] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showIssueBook, setShowIssueBook] = useState(false);
  const [showReviewsModal, setShowReviewsModal] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      await dispatch(fetchBooks({ page: 1, limit: 1000 }));
      setHasFetched(true);
    };
    loadData();
  }, [dispatch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const filteredBooks = books.filter((book) => {
    const searchLower = search.toLowerCase();
    return (
      book.title?.toLowerCase().includes(searchLower) ||
      book.author?.toLowerCase().includes(searchLower) ||
      book.isbn?.toLowerCase().includes(searchLower) ||
      book.bookId?.toLowerCase().includes(searchLower) ||
      book._id?.toLowerCase().includes(searchLower)
    );
  });

  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <input
          type="text"
          placeholder="Search books by title, author, ISBN..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 rounded-lg bg-gray-100 px-4 py-2 text-sm outline-none" />

        <div className="flex gap-3">
          <button
            className="bg-[#4F39F6] text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => setShowAddBook(true)}
          >
            + Add Book
          </button>

          <button
            className="bg-[#0A0A0A] text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => setShowIssueBook(true)}
          >
            + Issue Book
          </button>
        </div>
      </div>

      {showAddBook && (
        <AddNewBookModal onClose={() => setShowAddBook(false)} />
      )}
      <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
        <table className="min-w-full text-sm text-left">
          <thead
            className="bg-[#F9FAFB] text-gray-600 uppercase text-xs"
            style={{ ...FONTS.table.header }}
          >
            <tr>
              <th className="px-4 py-3">Book ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Rack/Shelf</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Reviews</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {(isLoading && books.length === 0) ? (
              <TableSkeleton rows={8} columns={8} />
            ) : (
              <>
                {paginatedBooks.map((book) => (

                  <tr key={book._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-[#717182]">{book.bookId || book._id}</td>
                    <td
                      className="px-4 py-3 font-medium"
                      style={{ ...FONTS.table.boldertext }}
                    >
                      {(book.title.toUpperCase())}
                    </td>
                    <td className="px-4 py-3 text-[#717182]">{(book.author.toUpperCase())}</td>
                    <td className="px-4 py-3">
                      <span className="border border-[#D1D5DC] text-[#717182] px-2 py-1 rounded-full text-xs">
                        {book.category}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <svg
                          width="13"
                          height="13"
                          fill="none"
                          stroke="#9ca3af"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                          <circle cx="12" cy="9" r="2.5" />
                        </svg>
                        {book.rackNumber || book.location || 'N/A'}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs text-white ${book.status === "Available"
                          ? "bg-[#00C950]"
                          : "bg-[#FB2C36]"
                          }`}>
                        {book.status}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-center">
                      <button
                        className="inline-flex flex-nowrap whitespace-nowrap bg-[#F4F4FD] text-[#4F39F6] border border-[#E1E1FC] px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-[#EBEBFC] transition-colors"
                        onClick={() => {
                          setSelectedBook(book);
                          setShowReviewsModal(true);
                        }}
                      >
                        View Reviews
                      </button>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={view}
                          alt="view"
                          className="h-4 w-4 cursor-pointer"
                          onClick={() => {
                            setSelectedBook(book);
                            setShowViewModal(true);
                          }}
                        />
                        <img
                          src={edit}
                          alt="edit"
                          className="h-4 w-4 cursor-pointer"
                          onClick={() => {
                            setSelectedBook(book);
                            setShowEditModel(true);
                          }}
                        />
                        <img
                          src={deletei}
                          alt="delete"
                          className="h-4 w-4 cursor-pointer"
                          onClick={() => {
                            setSelectedBook(book);
                            setShowDeleteModal(true);
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
                {!isLoading && hasFetched && books.length > 0 && paginatedBooks.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                      No books matching your search found
                    </td>
                  </tr>
                )}
                {!isLoading && hasFetched && books.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                      No books found in the system
                    </td>
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
        {!isLoading && (
          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(filteredBooks.length / itemsPerPage)}
            onPageChange={handlePageChange}
            totalEntries={filteredBooks.length}
            limit={itemsPerPage}
          />
        )}

      </div>

      {showViewModal && selectedBook && (
        <ViewBookModal
          book={selectedBook}
          onClose={() => {
            setShowViewModal(false);
            setSelectedBook(null);
          }}
        />
      )}

      {showEditModel && selectedBook && (
        <EditNewBookModal
          book={selectedBook}
          onClose={() => {
            setShowEditModel(false);
            setSelectedBook(null);
          }}
        />
      )}

      {showDeleteModal && selectedBook && (
        <DeleteBookModal
          book={selectedBook}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedBook(null);
          }}
        />
      )}

      {showIssueBook && (
        <IssueBook onClose={() => setShowIssueBook(false)} />
      )}

      {showReviewsModal && selectedBook && (
        <ReviewsModal
          book={selectedBook}
          onClose={() => {
            setShowReviewsModal(false);
            setSelectedBook(null);
          }}
        />
      )}
    </div>
  );
}

