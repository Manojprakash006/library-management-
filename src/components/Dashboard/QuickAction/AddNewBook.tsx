import { X } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import { addBook, fetchBooks } from "../../../store/slices/booksSlice";
import { fetchRacks } from "../../../store/slices/racksSlice";
import { useEffect } from "react";
import print from "../../../assets/print.png";
import add from "../../../assets/addnew.png";
import toast from "react-hot-toast";

interface AddNewBookModalProps {
  onClose: () => void;
}

const AddNewBookModal: React.FC<AddNewBookModalProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { racks } = useSelector((state: RootState) => state.racks);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchRacks());
  }, [dispatch]);

  const [errors, setErrors] = useState<{
    title?: string;
    author?: string;
    category?: string;
    rackNumber?: string; 
  }>({});
  const [formData, setFormData] = useState({
    bookId: "",
    isbn: "",
    title: "",
    author: "",
    category: "",
    rackNumber: "",
    shelfNumber: "",
    publisher: "",
    publishYear: "",
    edition: "",
    language: "English",
    pages: "",
    price: "",
    bookType: "Issue Book",
    condition: "Good",
    status: "available",
    description: "",
    quantity: "1",
    rating: 0,
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = async () => {
    const newErrors: typeof errors = {};
    if (!formData.rackNumber) newErrors.rackNumber = "Rack Number is required";
    if (!formData.title) newErrors.title = "Title is required";
    if (!formData.author) newErrors.author = "Author is required";
    if (!formData.category) newErrors.category = "Category is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fill in all required fields marked with *");
      return;
    }

    setErrors({});

    setIsSubmitting(true);
    try {
      const bookData = {
        ...formData,
        publishYear: formData.publishYear
          ? parseInt(formData.publishYear)
          : undefined,
        pages: formData.pages ? parseInt(formData.pages) : undefined,
        price: formData.price ? parseFloat(formData.price) : undefined,
        quantity: formData.quantity ? parseInt(formData.quantity) : 1,
        rating: formData.rating !== undefined ? Number(formData.rating) : 0,
      };

      await dispatch(addBook(bookData)).unwrap();
      await dispatch(fetchBooks());
      toast.success("Book added successfully!");
      onClose();
    } catch (error: any) {
      console.error("Failed to add book:", error);
      toast.error(error || "Failed to add book");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide"
      >
        <div className="flex items-center justify-between pb-3">
          <div className="flex gap-4">
            <div className="bg-[#4F39F6] w-9 h-9 rounded-xl flex items-center justify-center">
              <img src={add} alt="" className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Add New Book
              </h2>
              <p className="text-sm text-gray-500">
                Add a new book to the library collection
              </p>
            </div>
          </div>

          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Book ID</label>
            <input
              value={formData.bookId}
              onChange={(e) => handleChange("bookId", e.target.value)}
              placeholder="Auto-generated if empty"
              className="mt-1 w-full rounded-lg bg-[#F3F3F5] px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium">ISBN</label>
            <input
              value={formData.isbn}
              onChange={(e) => handleChange("isbn", e.target.value)}
              placeholder="Enter ISBN"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Book Title <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="Enter book title"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Author <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.author}
              onChange={(e) => handleChange("author", e.target.value)}
              placeholder="Enter author name"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
            {errors.author && (
              <p className="text-red-500 text-xs mt-1">{errors.author}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleChange("category", e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            >
              <option value="">Select category</option>
              <option value="Programming">Programming</option>
              <option value="Fiction">Fiction</option>
              <option value="Non Fiction">Non Fiction</option>
              <option value="Science">Science</option>
              <option value="Technology">Technology</option>
              <option value="Computer Science">Computer Science</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Publisher</label>
            <input
              value={formData.publisher}
              onChange={(e) => handleChange("publisher", e.target.value)}
              placeholder="Enter publisher"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Publish Year</label>
            <input
              value={formData.publishYear}
              onChange={(e) => handleChange("publishYear", e.target.value)}
              placeholder="e.g., 2024"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Edition</label>
            <input
              value={formData.edition}
              onChange={(e) => handleChange("edition", e.target.value)}
              placeholder="e.g., 1st, 2nd"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Language</label>
            <input
              value={formData.language}
              onChange={(e) => handleChange("language", e.target.value)}
              placeholder="e.g., English"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Pages</label>
            <input
              value={formData.pages}
              onChange={(e) => handleChange("pages", e.target.value)}
              placeholder="e.g., 300"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Price</label>
            <input
              value={formData.price}
              onChange={(e) => handleChange("price", e.target.value)}
              placeholder="e.g., 45.00"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">
              Rack Number <span className="text-red-500">*</span>
            </label>
            <div className="relative group">
              {formData.rackNumber === "NEW_RACK_MODE" ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    placeholder="Enter new rack name..."
                    className="mt-1 flex-1 rounded-lg px-4 py-3 text-sm outline-none border border-[#4F39F6] bg-white shadow-sm"
                    onBlur={(e) => {
                      if (!e.target.value) handleChange("rackNumber", "");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const val = (e.target as HTMLInputElement).value;
                        if (val) handleChange("rackNumber", val);
                        else handleChange("rackNumber", "");
                      }
                      if (e.key === "Escape") {
                        handleChange("rackNumber", "");
                      }
                    }}
                  />
                  <button 
                    onClick={() => handleChange("rackNumber", "")}
                    className="mt-1 px-3 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"
                    title="Cancel"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <select
                    value={formData.rackNumber}
                    onChange={(e) => {
                      if (e.target.value === "NEW_RACK_MODE") {
                        handleChange("rackNumber", "NEW_RACK_MODE");
                      } else {
                        handleChange("rackNumber", e.target.value);
                      }
                    }}
                    className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all appearance-none outline-none border ${
                      errors.rackNumber ? 'border-red-500 bg-red-50' : 'bg-[#F9FAFB] border-transparent focus:border-[#4F39F6] focus:bg-white'
                    }`}
                  >
                    <option value="">Select a Rack</option>
                    {racks.map((rack: any) => {
                      const bookCount = rack.totalBooks || 0;
                      const totalQty = rack.totalQuantity || 0;
                      const capacity = rack.capacity || 50;
                      const isFull = totalQty >= capacity;
                      return (
                        <option 
                          key={rack.rackNumber} 
                          value={rack.rackNumber}
                          disabled={isFull}
                          className={isFull ? "text-red-400 bg-red-50" : "text-gray-900"}
                        >
                          {rack.rackNumber} — {bookCount} Books, {isFull ? 'FULL' : `${totalQty}/${capacity} Copies Filled`}
                        </option>
                      );
                    })}
                    <option value="NEW_RACK_MODE" className="text-[#4F39F6] font-bold">+ Create New Rack</option>
                  </select>
                  <div className="absolute right-3 top-[18px] pointer-events-none text-gray-400 group-hover:text-gray-600">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  </div>
                </>
              )}
            </div>
            {errors.rackNumber && (
              <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.rackNumber}</p>
            )}
            {formData.rackNumber === "NEW_RACK_MODE" && (
              <p className="text-[10px] text-gray-400 mt-1">Press Enter to confirm or Esc to cancel</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium">Shelf Number</label>
            <div className="relative group">
              {formData.shelfNumber === "NEW_SHELF_MODE" ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    placeholder="e.g., S1, Shelf A"
                    className="mt-1 flex-1 rounded-lg px-4 py-3 text-sm outline-none border border-[#4F39F6] bg-white shadow-sm"
                    onBlur={(e) => {
                      if (!e.target.value) handleChange("shelfNumber", "");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const val = (e.target as HTMLInputElement).value;
                        if (val) handleChange("shelfNumber", val);
                        else handleChange("shelfNumber", "");
                      }
                      if (e.key === "Escape") {
                        handleChange("shelfNumber", "");
                      }
                    }}
                  />
                  <button 
                    onClick={() => handleChange("shelfNumber", "")}
                    className="mt-1 px-3 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <select
                    disabled={!formData.rackNumber || formData.rackNumber === "NEW_RACK_MODE"}
                    value={formData.shelfNumber}
                    onChange={(e) => {
                      if (e.target.value === "NEW_SHELF_MODE") {
                        handleChange("shelfNumber", "NEW_SHELF_MODE");
                      } else {
                        handleChange("shelfNumber", e.target.value);
                      }
                    }}
                    className={`mt-1 w-full rounded-lg px-4 py-3 text-sm transition-all appearance-none outline-none border ${
                      !formData.rackNumber ? 'bg-gray-50 text-gray-400 cursor-not-allowed border-transparent' : 'bg-[#F9FAFB] border-transparent focus:border-[#4F39F6] focus:bg-white'
                    }`}
                  >
                    <option value="">{formData.rackNumber ? 'Select a Shelf' : 'Select a Rack first'}</option>
                    {formData.rackNumber && racks.find((r: any) => r.rackNumber === formData.rackNumber)?.shelves && 
                      Object.values(racks.find((r: any) => r.rackNumber === formData.rackNumber).shelves).map((shelf: any) => {
                        const totalQty = shelf.totalQuantity || 0;
                        const capacity = shelf.capacity || 10;
                        const isFull = totalQty >= capacity;
                        return (
                          <option 
                            key={shelf.shelfNumber} 
                            value={shelf.shelfNumber}
                            disabled={isFull}
                            className={isFull ? "text-red-400 bg-red-50" : "text-gray-900"}
                          >
                            {shelf.shelfNumber} — {isFull ? 'FULL' : `${totalQty}/${capacity} Copies Filled`}
                          </option>
                        );
                      })
                    }
                    <option value="NEW_SHELF_MODE" className="text-[#4F39F6] font-bold">+ Create New Shelf</option>
                  </select>
                  <div className="absolute right-3 top-[18px] pointer-events-none text-gray-400 group-hover:text-gray-600">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6"/>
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
              onChange={(e) => handleChange("bookType", e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            >
              <option value="Issue Book">Issue Book</option>
              <option value="Reference Book">Reference Book</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Condition</label>
            <select
              value={formData.condition}
              onChange={(e) => handleChange("condition", e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            >
              <option value="New">New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Poor">Poor</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Quantity</label>
            <input
              value={formData.quantity}
              onChange={(e) => handleChange("quantity", e.target.value)}
              placeholder="e.g., 5"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Rating</label>
            <input
              type="number"
              min="0"
              max="5"
              value={formData.rating}
              onChange={(e) => handleChange("rating", e.target.value)}
              placeholder="0 to 5"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Enter book description"
              rows={3}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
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
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="rounded-lg bg-[#4F39F6] px-4 py-2 text-sm text-white flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
          >
            <img src={print} alt="" className="h-5 w-5" />
            {isSubmitting ? "Adding..." : "Add Book"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddNewBookModal;
