import { X } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../store/store";
import { addBook, fetchBooks } from "../../../store/slices/booksSlice";
import print from "../../../assets/print.png";
import add from "../../../assets/addnew.png";
import toast from "react-hot-toast";

interface AddNewBookModalProps {
  onClose: () => void;
}

const AddNewBookModal: React.FC<AddNewBookModalProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    } catch (error) {
      console.error("Failed to add book:", error);
      toast.error("Failed to add book");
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
            <input
              value={formData.rackNumber}
              onChange={(e) => handleChange("rackNumber", e.target.value)}
              placeholder="e.g., R1, Rack A"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
            {errors.rackNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.rackNumber}</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium">Shelf Number</label>
            <input
              value={formData.shelfNumber}
              onChange={(e) => handleChange("shelfNumber", e.target.value)}
              placeholder="e.g., S1, S2"
              className="mt-1 w-full rounded-lg px-4 py-3 text-sm bg-[#F9FAFB]"
            />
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
