import { X } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { editBook, fetchBooks } from "../../store/slices/booksSlice";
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
  const [formData, setFormData] = useState({
    title: book.title || '',
    author: book.author || '',
    category: book.category || '',
    publisher: book.publisher || '',
    publishYear: book.publishYear || new Date().getFullYear(),
    edition: book.edition || '',
    language: book.language || '',
    pages: book.pages || 0,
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
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await dispatch(editBook({
        id: book._id,
        data: {
          ...formData,
          publishYear: Number(formData.publishYear),
          pages: Number(formData.pages),
          price: Number(formData.price),
          quantity: Number(formData.quantity),
          rating: Number(formData.rating)
        }
      })).unwrap();
      await dispatch(fetchBooks());
      toast.success("Book updated successfully!");
      onClose();
    } catch (error) {
      console.error("Failed to update book:", error);
      toast.error("Failed to update book");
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
            <input 
              value={formData.rackNumber}
              onChange={(e) => handleChange('rackNumber', e.target.value)}
              placeholder="e.g., R1"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Shelf Number</label>
            <input
              value={formData.shelfNumber}
              onChange={(e) => handleChange('shelfNumber', e.target.value)}
              placeholder="e.g., S1"
              className="mt-1 w-full rounded-lg px-4 py-3 text-sm bg-[#F9FAFB]"
            />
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
