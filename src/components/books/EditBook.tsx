import { X } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { editBook } from "../../store/slices/booksSlice";
import { fetchRacks } from "../../store/slices/racksSlice";
import { useEffect } from "react";
import { BookType, BookCondition, BookStatus } from "../../types/Types";
import type { Book } from "../../types/Types";
import print from "../../assets/print.png";
import add from "../../assets/addnew.png";
import toast from "react-hot-toast";

interface EditNewBookModalProps {
  book: Book;
  onClose: () => void;
}

const EditNewBookModal: React.FC<EditNewBookModalProps> = ({ book, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { racks, isLoading: isLoadingRacks } = useSelector((state: RootState) => state.racks);

  useEffect(() => {
    dispatch(fetchRacks());
  }, [dispatch]);
  const [formData, setFormData] = useState({
    title: book.title || '',
    author: book.author || '',
    category: book.category || '',
    publisher: book.publisher || '',
    publishYear: book.publishYear || new Date().getFullYear(),
    edition: book.edition || '',
    language: book.language || '',
    pages: book.pages || 1,
    price: book.price || 0,
    rackNumber: book.rackNumber || book.location || '',
    shelfNumber: book.shelfNumber || '',
    bookType: book.bookType || BookType.ISSUE_BOOK,
    condition: book.condition || BookCondition.GOOD,
    status: book.status || BookStatus.AVAILABLE,
    description: book.description || '',
    quantity: book.quantity || 1,
    rating: book.rating || 0,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (field: string, value: any) => {
    if (field === "rackNumber") {
      setFormData(prev => ({ ...prev, rackNumber: value, shelfNumber: "" }));
      if (value && value !== "NEW_RACK_MODE") {
        toast.success("Rack changed. Please select a shelf for the new rack.");
      }
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSave = async () => {
    if (!formData.rackNumber || formData.rackNumber === "NEW_RACK_MODE") {
      toast.error("Please select or enter a valid Rack");
      return;
    }
    if (!formData.shelfNumber || formData.shelfNumber === "NEW_SHELF_MODE") {
      toast.error("Please select or enter a valid Shelf");
      return;
    }

    const pagesCount = Number(formData.pages);
    if (pagesCount < 1) {
      toast.error("Pages must be at least 1");
      return;
    }

    setIsSaving(true);
    try {
      await dispatch(editBook({
        id: book._id,
        data: {
          ...formData,
          publishYear: Number(formData.publishYear),
          pages: pagesCount,
          price: Number(formData.price),
          quantity: Number(formData.quantity),
          rating: Number(formData.rating)
        }
      })).unwrap();
      toast.success("Book updated successfully!");
      onClose();
    } catch (error: any) {
      console.error("Failed to update book:", error);
      toast.error(error || "Failed to update book");
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide">

        <div className="flex items-center justify-between pb-3">
          <div className="flex gap-4">
            <div className="bg-[#4F39F6] w-9 h-9 rounded-xl flex items-center justify-center">
              <img src={add} alt="" className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Edit Book
              </h2>
              <p className="text-sm text-gray-500">
                Update book details and location
              </p>
            </div>
          </div>

          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">
              Book ID <span className="text-red-500">*</span>
            </label>
            <input
              value={book.bookId || book._id}
              disabled
              className="mt-1 w-full rounded-lg bg-[#F3F3F5] px-4 py-3 text-sm" />
          </div>
          <div>
            <label className="text-sm font-medium">ISBN</label>
            <input
              value={book.isbn || "N/A"}
              disabled
              className="mt-1 w-full rounded-lg bg-[#F3F3F5] px-4 py-3 text-sm" />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Book Title <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Enter book title"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm" />
          </div>

          <div>
            <label className="text-sm font-medium">
              Author <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.author}
              onChange={(e) => handleChange('author', e.target.value)}
              placeholder="Enter author name"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm">
              <option value="">Select category</option>
              <option value="Fiction">Fiction</option>
              <option value="Non Fiction">Non Fiction</option>
              <option value="Science">Science</option>
              <option value="Technology">Technology</option>
              <option value="Computer Science">Computer Science</option>
              <option value="History">History</option>
              <option value="Biography">Biography</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Publisher</label>
            <input
              value={formData.publisher}
              onChange={(e) => handleChange('publisher', e.target.value)}
              placeholder="Enter publisher name"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Publish Year</label>
            <input
              type="number"
              value={formData.publishYear}
              onChange={(e) => handleChange('publishYear', e.target.value)}
              placeholder="e.g., 2023"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Edition</label>
            <input
              value={formData.edition}
              onChange={(e) => handleChange('edition', e.target.value)}
              placeholder="e.g., 1st Edition"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Language</label>
            <input
              value={formData.language}
              onChange={(e) => handleChange('language', e.target.value)}
              placeholder="e.g., English"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Pages</label>
            <input
              type="number"
              value={formData.pages}
              onChange={(e) => handleChange('pages', e.target.value)}
              placeholder="Number of pages"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Price</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => handleChange('price', e.target.value)}
              placeholder="Book price"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Rack Number</label>
            <div className="relative group">
              {formData.rackNumber === "NEW_RACK_MODE" || (formData.rackNumber && !racks.find((r: any) => r.rackNumber === formData.rackNumber)) ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    value={formData.rackNumber === "NEW_RACK_MODE" ? "" : formData.rackNumber}
                    onChange={(e) => handleChange("rackNumber", e.target.value)}
                    placeholder="Enter new rack name..."
                    className="mt-1 flex-1 rounded-lg px-4 py-3 text-sm outline-none border border-[#4F39F6] bg-white shadow-sm"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const val = (e.target as HTMLInputElement).value;
                        if (val) handleChange("rackNumber", val);
                        else handleChange("rackNumber", book.rackNumber || book.location || "");
                      }
                      if (e.key === "Escape") {
                        handleChange("rackNumber", book.rackNumber || book.location || "");
                      }
                    }}
                  />
                  <button
                    onClick={() => handleChange("rackNumber", book.rackNumber || book.location || "")}
                    className="mt-1 px-3 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <select
                    disabled={isLoadingRacks}
                    value={formData.rackNumber}
                    onChange={(e) => {
                      handleChange("rackNumber", e.target.value);
                    }}
                    className={`mt-1 w-full rounded-lg px-4 py-3 text-sm appearance-none outline-none border border-transparent transition-all ${isLoadingRacks ? 'bg-gray-50 text-gray-400' : 'bg-[#F9FAFB] focus:border-[#4F39F6] focus:bg-white'}`}
                  >
                    <option value="">{isLoadingRacks ? 'Loading Racks...' : 'Select a Rack'}</option>
                    {racks.map((rack: any) => {
                      const totalQty = rack.totalQuantity || 0;
                      const capacity = rack.capacity || 50;
                      const isFull = totalQty >= capacity;
                      const isCurrentRack = rack.rackNumber === (book.rackNumber || book.location);

                      return (
                        <option
                          key={rack.rackNumber}
                          value={rack.rackNumber}
                          disabled={isFull && !isCurrentRack}
                          className={isFull && !isCurrentRack ? "text-red-400 bg-red-50" : "text-gray-900"}
                        >
                          {rack.rackNumber} — {rack.totalBooks || 0} Books, {isFull && !isCurrentRack ? 'FULL' : `${totalQty}/${capacity} Copies Filled`}
                        </option>
                      );
                    })}
                    <option value="NEW_RACK_MODE" className="text-[#4F39F6] font-bold">+ Create New Rack</option>
                  </select>
                  <div className="absolute right-3 top-[18px] pointer-events-none text-gray-400 group-hover:text-gray-600">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </>
              )}
            </div>
            {(formData.rackNumber === "NEW_RACK_MODE" || (formData.rackNumber && !racks.find((r: any) => r.rackNumber === formData.rackNumber))) && (
              <p className="text-[10px] text-gray-400 mt-1">Press Enter to confirm or Esc to cancel</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium">Shelf Number</label>
            <div className="relative group">
              {formData.shelfNumber === "NEW_SHELF_MODE" || (formData.shelfNumber && formData.rackNumber && !racks.find((r: any) => r.rackNumber === formData.rackNumber)?.shelves?.[formData.shelfNumber]) ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    value={formData.shelfNumber === "NEW_SHELF_MODE" ? "" : formData.shelfNumber}
                    onChange={(e) => handleChange("shelfNumber", e.target.value)}
                    placeholder="e.g., S1, Shelf A"
                    className="mt-1 flex-1 rounded-lg px-4 py-3 text-sm outline-none border border-[#4F39F6] bg-white shadow-sm"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const val = (e.target as HTMLInputElement).value;
                        if (val) handleChange("shelfNumber", val);
                        else handleChange("shelfNumber", book.shelfNumber || "");
                      }
                      if (e.key === "Escape") {
                        handleChange("shelfNumber", book.shelfNumber || "");
                      }
                    }}
                  />
                  <button
                    onClick={() => handleChange("shelfNumber", book.shelfNumber || "")}
                    className="mt-1 px-3 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <select
                    disabled={!formData.rackNumber || formData.rackNumber === "NEW_RACK_MODE" || isLoadingRacks || (formData.rackNumber && !racks.find((r: any) => r.rackNumber === formData.rackNumber))}
                    value={formData.shelfNumber}
                    onChange={(e) => {
                      handleChange("shelfNumber", e.target.value);
                    }}
                    className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all appearance-none outline-none border ${!formData.rackNumber || isLoadingRacks || (formData.rackNumber && !racks.find((r: any) => r.rackNumber === formData.rackNumber)) ? 'bg-gray-50 text-gray-400 cursor-not-allowed border-transparent' : 'bg-[#F9FAFB] border-transparent focus:border-[#4F39F6] focus:bg-white'
                      }`}
                  >
                    <option value="">{isLoadingRacks ? 'Loading...' : formData.rackNumber ? 'Select a Shelf' : 'Select a Rack first'}</option>
                    {formData.rackNumber && racks.find((r: any) => r.rackNumber === formData.rackNumber)?.shelves &&
                      Object.values(racks.find((r: any) => r.rackNumber === formData.rackNumber).shelves).map((shelf: any) => {
                        const totalQty = shelf.totalQuantity || 0;
                        const capacity = shelf.capacity || 10;
                        const isFull = totalQty >= capacity;
                        const isCurrentShelf = shelf.shelfNumber === book.shelfNumber && formData.rackNumber === (book.rackNumber || book.location);

                        return (
                          <option
                            key={shelf.shelfNumber}
                            value={shelf.shelfNumber}
                            disabled={isFull && !isCurrentShelf}
                            className={isFull && !isCurrentShelf ? "text-red-400 bg-red-50" : "text-gray-900"}
                          >
                            {shelf.shelfNumber} — {isFull && !isCurrentShelf ? 'FULL' : `${totalQty}/${capacity} Copies Filled`}
                          </option>
                        );
                      })
                    }
                    <option value="NEW_SHELF_MODE" className="text-[#4F39F6] font-bold">+ Create New Shelf</option>
                  </select>
                  <div className="absolute right-3 top-[18px] pointer-events-none text-gray-400 group-hover:text-gray-600">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </>
              )}
            </div>
            {formData.shelfNumber === "NEW_SHELF_MODE" && (
              <p className="text-[10px] text-gray-400 mt-1">Press Enter to confirm or Esc to cancel</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Book Type</label>
            <select
              value={formData.bookType}
              onChange={(e) => handleChange('bookType', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm">
              {Object.values(BookType).map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Condition</label>
            <select
              value={formData.condition}
              onChange={(e) => handleChange('condition', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm">
              {Object.values(BookCondition).map((cond) => (
                <option key={cond} value={cond}>{cond}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Status</label>
            <select
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm">
              {Object.values(BookStatus).map((stat) => (
                <option key={stat} value={stat}>{stat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Quantity</label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) => handleChange('quantity', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Rating (0-5)</label>
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={formData.rating}
              onChange={(e) => handleChange('rating', e.target.value)}
              className="mt-1 w-full rounded-lg px-4 py-3 text-sm bg-[#F9FAFB]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Enter book description..."
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm min-h-[100px]"
            />
          </div>
        </div>
        <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-[#0000001A] px-4 py-2 text-sm w-full sm:w-auto"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={isSaving}
            className="rounded-lg bg-[#4F39F6] px-4 py-2 text-sm text-white flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50">
            <img src={print} alt="" className="h-5 w-5" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditNewBookModal;
