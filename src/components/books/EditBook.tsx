import { X } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/store";
import { editBook, fetchBooks } from "../../store/slices/booksSlice";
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
    rackNumber: book.rackNumber || book.location || '',
    shelfNumber: book.shelfNumber || '',
    rating: book.rating || 0,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await dispatch(editBook({
        id: book._id,
        data: {
          ...formData,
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

          <div className="md:col-span-2">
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

          <div className="md:col-span-2">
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
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">
              Rack Number <span className="text-red-500">*</span>
            </label>
            <input 
              value={formData.rackNumber}
              onChange={(e) => handleChange('rackNumber', e.target.value)}
              placeholder="e.g., R1, Rack 01"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Shelf Number</label>
            <input
              value={formData.shelfNumber}
              onChange={(e) => handleChange('shelfNumber', e.target.value)}
              placeholder="e.g., S1, S2"
              className="mt-1 w-full rounded-lg px-4 py-3 text-sm bg-[#F3F3F5]"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Rating</label>
            <input
              type="number"
              min="0"
              max="5"
              value={formData.rating}
              onChange={(e) => handleChange('rating', e.target.value)}
              placeholder="0 to 5"
              className="mt-1 w-full rounded-lg px-4 py-3 text-sm bg-[#F9FAFB]"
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
