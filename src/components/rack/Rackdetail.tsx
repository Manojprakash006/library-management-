import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import location from "../../assets/rackdetail/RegisterDialog.png";
import view from "../../assets/view.png";
import openbook from "../../assets/rackdetail/Container (1).png";
import availble from "../../assets/rackdetail/Container (2).png";
import capacity from "../../assets/rackdetail/Container (4).png";
import reject from "../../assets/rackdetail/Container (3).png";
import rupes from "../../assets/rackdetail/Icon (1).png";
import cube from "../../assets/rackdetail/Vector.png";
import arival from "../../assets/araivals.png";
import RackViews from "../../components/rack/Rackview";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchRackByNumber } from "../../store/slices/racksSlice";
import { fetchBooks } from "../../store/slices/booksSlice";
import Loader from "../../components/shared/Loader";

interface RackDetailsProps {
  rack?: any;
  onClose: () => void;
}

const RackDetails: React.FC<RackDetailsProps> = ({ rack, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedRack, isLoading } = useSelector((state: RootState) => state.racks);

  const [showrackview, setrackview] = useState(false);
  const [bookStatus, setBookStatus] = useState<"Available" | "Issued">("Available");
  const [selectedBook, setSelectedBook] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const rackData = selectedRack || rack || {};
  const rackNumber = rackData.rackNumber || rackData.rack || "Rack 01";

  useEffect(() => {
    // Fetch detailed rack data and books
    if (rack?._id || rack?.rackNumber) {
      dispatch(fetchRackByNumber(rack.rackNumber || rack._id));
    }
    dispatch(fetchBooks());
  }, [dispatch, rack]);

  // Use books from rack data directly (from API)
  const rackBooks = rackData.books || [];

  const filteredRackBooks = rackBooks.filter((book: any) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const id = (book.bookId || book._id || "").toLowerCase();
    const title = (book.title || "").toLowerCase();
    const author = (book.author || "").toLowerCase();
    return id.includes(term) || title.includes(term) || author.includes(term);
  });

  const availableBooks = rackBooks.filter((book: any) => book.status === "Available");
  const issuedBooks = rackBooks.filter((book: any) => book.status === "Issued");
  const totalBooks = rackData.totalBooks || rackBooks.length;
  const capacity = rackData.capacity || 50;
  const capacityPercent = capacity > 0 ? Math.round((totalBooks / capacity) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 ">
      <div className="w-full max-w-3xl rounded-3xl bg-white p-3 px-9 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide">
        <div className="flex justify-between items-center  pb-3">
          <div className="flex items-center gap-2">
            <img src={location} className="w-10 h-10" />
            <div>
              <h2 className="text-lg font-bold">{rackNumber}</h2>
              <p className="text-sm text-gray-500">{rackData.location || 'Main Hall'}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 text-xl">✕</button>
        </div>
       <div className="grid grid-cols-4 gap-3 mt-4">
          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2">
              <img src={openbook} className="w-9 h-9" />
              <p className="text-blue-600 text-xl font-bold">{totalBooks}</p>
            </div>
            <p className="text-sm mt-1">Total Books</p>
          </div>
          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2">
              <img src={availble} className="w-9 h-9" />
              <p className="text-green-600 text-xl font-bold">{availableBooks.length}</p>
            </div>
            <p className="text-sm mt-1">Available</p>
          </div>
          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2">
              <img src={reject} className="w-9 h-9" />
              <p className="text-red-600 text-xl font-bold">{issuedBooks.length}</p>
            </div>
            <p className="text-sm mt-1">Issued</p>
          </div>
          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2">
              <img src={capacity} className="w-9 h-9" />
              <p className="text-purple-600 text-xl font-bold">{capacityPercent}%</p>
            </div>
            <p className="text-sm mt-1">Capacity</p>
          </div>
        </div>
        <div className="flex  gap-45 mt-4 border border-gray-300 p-3 rounded-lg">
          <div className="flex gap-2">
            <img src={arival} className="w-5 h-5 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Capacity</p>
              <p className="font-semibold">{totalBooks} / {capacity} books</p>
            </div>
          </div>

          <div className="flex gap-2">
            <img src={rupes} className="w-5 h-5 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Total Value</p>
              <p className="font-semibold">₹{rackBooks.reduce((sum: number, book: any) => sum + (book.price || 0), 0).toFixed(2)}</p>
            </div>
          </div>

        </div>
        <div className="flex justify-between items-center mt-5 mb-2">
          <h3 className="font-semibold text-blue-600 flex items-center gap-3">
            {rackBooks.length > 0 ? rackBooks[0]?.category || 'Books' : 'Books'}
            <span className="text-xs font-normal border border-gray-300 px-2 py-0.5 rounded-full text-gray-500">{totalBooks} total</span>
          </h3>
          <input
            type="text"
            placeholder="Search books by title, id or author..."
            className="border border-gray-300 bg-gray-50 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-blue-500 w-1/2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {isLoading ? (
          <Loader text="Loading books..." className="min-h-[200px]" />
        ) : (
          <div className="grid grid-cols-2 gap-4 mt-3 max-h-[300px] overflow-y-auto">
            {filteredRackBooks.map((book: any, index: number) => (
              <div 
                key={book._id || index} 
                className={`border p-4 rounded-lg ${book.status === 'Available' ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}`}
              >
                <div className="flex justify-between">
                  <p className="text-sm text-blue-600">ID: {book.bookId || book._id?.slice(-4) || index + 1}</p>
                  <img  
                    src={view}
                    className="w-4 h-4 cursor-pointer"
                    onClick={() => {
                      setSelectedBook(book);
                      setBookStatus(book.status === "Available" ? "Available" : "Issued");
                      setrackview(true);
                    }}
                  />
                </div>

                <h4 className="font-semibold">{book.title}</h4>
                <p className="text-sm text-gray-500">{book.author}</p>

                <span className={`inline-block mt-2 text-white text-xs px-3 py-1 rounded-full ${book.status === 'Available' ? 'bg-green-600' : 'bg-red-600'}`}>
                  {book.status === 'Available' ? '✔ Available' : '✖ Issued'}
                </span>

                <div className="mt-2 text-xs text-gray-600">
                  <span className="font-semibold">Qty: {book.quantity || 1}</span>
                  {book.issued > 0 && <span className="ml-2 text-red-600">(Issued: {book.issued})</span>}
                </div>

                <hr className="my-3" />

                {book.status === 'Issued' || book.issued > 0 ? (
                  <div className="bg-red-100 border border-red-300 p-3 rounded-lg text-sm text-red-800 space-y-1">
                    <p><b>Issued:</b> {book.issued || 0} / {book.quantity || 1}</p>
                    <p><b>Available:</b> {book.available ?? (book.quantity - (book.issued || 0))}</p>
                  </div>
                ) : (
                  <div className="text-sm text-gray-600 space-y-1">
                    <p><b>Book ID:</b> {book.bookId || book._id?.slice(-4) || 'N/A'}</p>
                    <p><b>Shelf:</b> {book.shelfNumber || 'N/A'}</p>
                    <p><b>Stock:</b> {book.available ?? (book.quantity - (book.issued || 0))} / {book.quantity || 1} available</p>
                  </div>
                )}

                <p className="text-xs text-gray-400 mt-3">Book ID: {book.bookId || book._id || 'N/A'}</p>
              </div>
            ))}
            {filteredRackBooks.length === 0 && (
              <div className="col-span-2 text-center py-8">
                <p className="text-gray-500">No books found matching your search</p>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-between items-center mt-6 border border-gray-300 pt-3">
          <div className="flex gap-4 text-sm items-center">
            <span className="text-green-800">● {availableBooks.length} Available</span>
            <span className="text-red-900">● {issuedBooks.length} Issued</span>
            <span className="text-purple-600 flex items-center gap-1">
              <img src={cube} className="w-4 h-4" /> {capacityPercent.toFixed(1)}% Full
            </span>
          </div>
          <button onClick={onClose} className="border border-gray-300 px-4 py-1 rounded-lg">
            Close
          </button>
        </div>

      </div>     

      {showrackview && selectedBook && (
        <RackViews
          book={selectedBook}
          status={bookStatus}
          onClose={() => setrackview(false)}
        />
      )}

    </div>
  );
};

export default RackDetails;
