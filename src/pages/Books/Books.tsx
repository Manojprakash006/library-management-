import { useState } from "react";
import ViewBookModal from "../../components/books/ViewModal";
import AddNewBookModal from "../../components/Dashboard/QuickAction/AddNewBook";
import { FONTS } from "../../uiconstants/constants";
import view from "../../assets/view.png";
import edit from "../../assets/edit.png";
import deletei from "../../assets/delete.png";
import EditNewBookModal from "../../components/books/EditBook";
import DeleteBookModal from "../../components/books/DeleteModal";
type IssueRecord = {
  id: string;
  borrowerName: string;
  borrowerId: string;
  issueDate: string;
  dueDate: string;
  type: string;
  status: string;
};

type CurrentIssue = {
  borrowerName: string;
  borrowerId: string;
  issueDate: string;
  dueDate: string;
  type: string;
};

type Book = {
  id: string | number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  rack: string;
  dateAdded: string;
  status: string;
  currentIssue?: CurrentIssue;
  issueHistory?: IssueRecord[];
};

const books = [
  {
    id: "01",
    title: "Data Structures",
    author: "Robert Lafore",
    isbn: "N/A",
    category: "Computer Science",
    rack: "R03",
    dateAdded: "2024-01-15",
    status: "Available",
  },
  {
    id: 2,
    title: "Operating Systems",
    author: "Abraham Silberschatz",
    isbn: "N/A",
    category: "Fiction",
    rack: "R03",
    dateAdded: "2024-01-20",
    status: "Issued",
    currentIssue: {
      borrowerName: "Arun Kumar",
      borrowerId: "1",
      issueDate: "2026-01-15",
      dueDate: "2026-01-25",
      type: "Take Home",
    },
    issueHistory: [
      {
        id: "h1",
        borrowerName: "Arun Kumar",
        borrowerId: "1",
        issueDate: "2026-01-15",
        dueDate: "2026-01-25",
        type: "Take Home",
        status: "Active",
      },
    ],
  },
];

export default function Books() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [search, setSearch] = useState("");
  const [showAddBook, setShowAddBook] = useState(false);
  const [showEditModel, setShowEditModel] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <input
          type="text"
          placeholder="Search books by title, author, ISBN..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 rounded-lg bg-gray-100 px-4 py-2 text-sm outline-none"
        />

        <div className="flex gap-3">
          <button
            className="bg-[#4F39F6] text-white px-4 py-2 rounded-lg text-sm"
            onClick={() => setShowAddBook(true)}
          >
            + Add Book
          </button>

          <button className="bg-[#0A0A0A] text-white px-4 py-2 rounded-lg text-sm">
            + Issue Book
          </button>
        </div>
      </div>

      {showAddBook && (
        <AddNewBookModal onClose={() => setShowAddBook(false)} />
      )}
      <div className="overflow-x-auto bg-white">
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
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {books.map((book) => (
              <tr key={book.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-[#717182]">{book.id}</td>
                <td
                  className="px-4 py-3 font-medium"
                  style={{ ...FONTS.table.boldertext }}
                >
                  {book.title}
                </td>
                <td className="px-4 py-3 text-[#717182]">{book.author}</td>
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
                    {book.rack}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs text-white ${
                      book.status === "Available"
                        ? "bg-[#00C950]"
                        : "bg-[#FB2C36]"
                    }`}
                  >
                    {book.status}
                  </span>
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
          </tbody>
        </table>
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
    </div>
  );
}
