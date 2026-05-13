import { X, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { editBook, fetchCategories } from "../../store/slices/booksSlice";
import { fetchRacks } from "../../store/slices/racksSlice";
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
  const { categories } = useSelector((state: RootState) => state.books);

  // Search terms and dropdown states
  const [catSearch, setCatSearch] = useState("");
  const [rackSearch, setRackSearch] = useState("");
  const [shelfSearch, setShelfSearch] = useState("");
  const [showCatList, setShowCatList] = useState(false);
  const [showRackList, setShowRackList] = useState(false);
  const [showShelfList, setShowShelfList] = useState(false);
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [isCreatingRack, setIsCreatingRack] = useState(false);
  const [isCreatingShelf, setIsCreatingShelf] = useState(false);

  useEffect(() => {
    dispatch(fetchRacks());
    dispatch(fetchCategories());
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
    damagedQuantity: book.damagedQuantity || 0,
    lostQuantity: book.lostQuantity || 0,
  });
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<{
    title?: string;
    author?: string;
    category?: string;
    rackNumber?: string;
    shelfNumber?: string;
    quantity?: string;
    damagedQuantity?: string;
    lostQuantity?: string;
    price?: string;
    rating?: string;
    pages?: string;
  }>({});

  // Input refs for auto-focus
  const titleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLInputElement>(null);
  const isbnRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLInputElement>(null);
  const rackRef = useRef<HTMLInputElement>(null);
  const shelfRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: string, value: any) => {
    if (field === "rackNumber") {
      setFormData(prev => ({ ...prev, rackNumber: value, shelfNumber: "" }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSave = async () => {
    const newErrors: any = {};
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.author.trim()) newErrors.author = "Author is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";
    if (!formData.rackNumber || formData.rackNumber === "NEW_RACK_MODE") newErrors.rackNumber = "Rack is required";
    if (!formData.shelfNumber || formData.shelfNumber === "NEW_SHELF_MODE") newErrors.shelfNumber = "Shelf is required";

    const qty = parseInt(String(formData.quantity));
    if (isNaN(qty) || qty < 1) newErrors.quantity = "Quantity must be at least 1";

    const pagesCount = parseInt(String(formData.pages));
    if (isNaN(pagesCount) || pagesCount < 1) newErrors.pages = "Pages must be at least 1";

    if (formData.price !== undefined) {
      const price = parseFloat(String(formData.price));
      if (isNaN(price) || price < 0) newErrors.price = "Price cannot be negative";
    }

    if (formData.rating !== undefined) {
      const rating = Number(formData.rating);
      if (isNaN(rating) || rating < 0 || rating > 5) newErrors.rating = "Rating must be between 0 and 5";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please correct the errors in the form", { id: "edit-book-val" });
      
      // Auto-focus the first error field
      if (newErrors.title) titleRef.current?.focus();
      else if (newErrors.author) authorRef.current?.focus();
      else if (newErrors.isbn) isbnRef.current?.focus();
      else if (newErrors.category) categoryRef.current?.focus();
      else if (newErrors.rackNumber) rackRef.current?.focus();
      else if (newErrors.shelfNumber) shelfRef.current?.focus();
      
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
          rating: Number(formData.rating),
          damagedQuantity: Number(formData.damagedQuantity),
          lostQuantity: Number(formData.lostQuantity)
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

      <div className="w-full max-w-3xl rounded-3xl bg-white shadow-lg max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 overflow-y-auto custom-scrollbar">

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
              className={`mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border ${errors.title ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-[#4F39F6]'} transition-all outline-none`}
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">
              Author <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.author}
              onChange={(e) => handleChange('author', e.target.value)}
              placeholder="Enter author name"
              className={`mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border ${errors.author ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-[#4F39F6]'} transition-all outline-none`}
            />
            {errors.author && (
              <p className="text-red-500 text-xs mt-1">{errors.author}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">
              Category <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              {isCreatingCategory ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    value={formData.category}
                    onChange={(e) => handleChange("category", e.target.value)}
                    placeholder="Enter new category..."
                    className="mt-1 flex-1 rounded-lg px-4 py-3 text-sm outline-none border border-[#4F39F6] bg-white shadow-sm"
                    onKeyDown={(e) => {
                      if (e.key === "Escape" || e.key === "Enter") {
                        setIsCreatingCategory(false);
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      setIsCreatingCategory(false);
                      handleChange("category", book.category || "");
                    }}
                    className="mt-1 px-3 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <div 
                    className={`mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm flex items-center justify-between cursor-pointer border ${errors.category ? 'border-red-500 bg-red-50' : 'border-transparent focus-within:border-[#4F39F6]'} transition-all`}
                    onClick={() => setShowCatList(!showCatList)}
                  >
                    <input
                      type="text"
                      className="bg-transparent outline-none w-full cursor-pointer"
                      placeholder={formData.category || "Select or Search category"}
                      value={catSearch}
                      onChange={(e) => {
                        setCatSearch(e.target.value);
                        setShowCatList(true);
                      }}
                    />
                    <ChevronDown size={16} className={`text-gray-400 transition-transform ${showCatList ? 'rotate-180' : ''}`} />
                  </div>

                  {showCatList && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-100">
                      <div 
                        className="px-4 py-2 text-sm text-[#4F39F6] font-bold hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                        onClick={() => {
                          setIsCreatingCategory(true);
                          if (catSearch) handleChange("category", catSearch);
                          setShowCatList(false);
                        }}
                      >
                        + Create New Category {catSearch ? `"${catSearch}"` : ""}
                      </div>
                      {categories
                        .filter(cat => cat.toLowerCase().includes(catSearch.toLowerCase()))
                        .map((cat) => (
                          <div 
                            key={cat} 
                            className={`px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer ${formData.category === cat ? 'bg-blue-50 text-[#4F39F6]' : ''}`}
                            onClick={() => {
                              handleChange("category", cat);
                              setCatSearch("");
                              setShowCatList(false);
                            }}
                          >
                            {cat}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category}</p>
            )}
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
              className={`mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border ${errors.pages ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-[#4F39F6]'} transition-all outline-none`}
            />
            {errors.pages && (
              <p className="text-red-500 text-xs mt-1">{errors.pages}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Price</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => handleChange('price', e.target.value)}
              placeholder="Book price"
              className={`mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border ${errors.price ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-[#4F39F6]'} transition-all outline-none`}
            />
            {errors.price && (
              <p className="text-red-500 text-xs mt-1">{errors.price}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Rack Number</label>
            <div className="relative">
              {isCreatingRack ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    value={formData.rackNumber}
                    onChange={(e) => handleChange("rackNumber", e.target.value)}
                    placeholder="Enter new rack name..."
                    className="mt-1 flex-1 rounded-lg px-4 py-3 text-sm outline-none border border-[#4F39F6] bg-white shadow-sm"
                    onKeyDown={(e) => {
                      if (e.key === "Escape" || e.key === "Enter") {
                        setIsCreatingRack(false);
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      setIsCreatingRack(false);
                      handleChange("rackNumber", book.rackNumber || book.location || "");
                    }}
                    className="mt-1 px-3 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <div 
                    className={`mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm flex items-center justify-between cursor-pointer border ${errors.rackNumber ? 'border-red-500 bg-red-50' : 'border-transparent focus-within:border-[#4F39F6]'} transition-all`}
                    onClick={() => setShowRackList(!showRackList)}
                  >
                    <input
                      type="text"
                      className="bg-transparent outline-none w-full cursor-pointer"
                      placeholder={formData.rackNumber || "Select or Search Rack"}
                      value={rackSearch}
                      onChange={(e) => {
                        setRackSearch(e.target.value);
                        setShowRackList(true);
                      }}
                    />
                    <ChevronDown size={16} className={`text-gray-400 transition-transform ${showCatList ? 'rotate-180' : ''}`} />
                  </div>

                  {showRackList && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-100">
                      <div 
                        className="px-4 py-2 text-sm text-[#4F39F6] font-bold hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                        onClick={() => {
                          setIsCreatingRack(true);
                          if (rackSearch) handleChange("rackNumber", rackSearch);
                          setShowRackList(false);
                        }}
                      >
                        + Create New Rack {rackSearch ? `"${rackSearch}"` : ""}
                      </div>
                      {racks
                        .filter(rack => rack.rackNumber.toLowerCase().includes(rackSearch.toLowerCase()))
                        .map((rack) => {
                          const totalQty = rack.totalQuantity || 0;
                          const capacity = rack.capacity || 50;
                          const isFull = totalQty >= capacity;
                          const isCurrentRack = rack.rackNumber === (book.rackNumber || book.location);

                          return (
                            <div 
                              key={rack.rackNumber} 
                              className={`px-4 py-2 text-sm flex justify-between items-center hover:bg-gray-50 cursor-pointer ${formData.rackNumber === rack.rackNumber ? 'bg-blue-50 text-[#4F39F6]' : ''} ${isFull && !isCurrentRack ? 'opacity-50 cursor-not-allowed' : ''}`}
                              onClick={() => {
                                if (!isFull || isCurrentRack) {
                                  handleChange("rackNumber", rack.rackNumber);
                                  setRackSearch("");
                                  setShowRackList(false);
                                }
                              }}
                            >
                              <span>{rack.rackNumber}</span>
                              <span className={`text-[10px] ${isFull && !isCurrentRack ? 'text-red-500' : 'text-gray-400'}`}>
                                {isFull && !isCurrentRack ? 'FULL' : `${totalQty}/${capacity} Filled`}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              )}
            </div>
            {errors.rackNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.rackNumber}</p>
            )}
            {(formData.rackNumber === "NEW_RACK_MODE" || (formData.rackNumber && !racks.find((r: any) => r.rackNumber === formData.rackNumber))) && (
              <p className="text-[10px] text-gray-400 mt-1">Press Enter to confirm or Esc to cancel</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium">Shelf Number</label>
            <div className="relative">
              {isCreatingShelf ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    value={formData.shelfNumber}
                    onChange={(e) => handleChange("shelfNumber", e.target.value)}
                    placeholder="e.g., S1, Shelf A"
                    className="mt-1 flex-1 rounded-lg px-4 py-3 text-sm outline-none border border-[#4F39F6] bg-white shadow-sm"
                    onKeyDown={(e) => {
                      if (e.key === "Escape" || e.key === "Enter") {
                        setIsCreatingShelf(false);
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      setIsCreatingShelf(false);
                      handleChange("shelfNumber", book.shelfNumber || "");
                    }}
                    className="mt-1 px-3 bg-gray-100 text-gray-500 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <div 
                    className={`mt-1 w-full rounded-lg px-4 py-3 text-sm flex items-center justify-between cursor-pointer border transition-all ${!formData.rackNumber || isLoadingRacks ? 'bg-gray-100 cursor-not-allowed opacity-50 border-transparent' : errors.shelfNumber ? 'border-red-500 bg-red-50' : 'bg-[#F9FAFB] border-transparent focus-within:border-[#4F39F6]'}`}
                    onClick={() => formData.rackNumber && !isLoadingRacks && setShowShelfList(!showShelfList)}
                  >
                    <input
                      type="text"
                      disabled={!formData.rackNumber || isLoadingRacks}
                      className="bg-transparent outline-none w-full cursor-pointer disabled:cursor-not-allowed"
                      placeholder={formData.shelfNumber || (formData.rackNumber ? "Select or Search Shelf" : "Select Rack first")}
                      value={shelfSearch}
                      onChange={(e) => {
                        setShelfSearch(e.target.value);
                        setShowShelfList(true);
                      }}
                    />
                    <ChevronDown size={16} className={`text-gray-400 transition-transform ${showShelfList ? 'rotate-180' : ''}`} />
                  </div>

                  {showShelfList && formData.rackNumber && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-100">
                      <div 
                        className="px-4 py-2 text-sm text-[#4F39F6] font-bold hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                        onClick={() => {
                          setIsCreatingShelf(true);
                          if (shelfSearch) handleChange("shelfNumber", shelfSearch);
                          setShowShelfList(false);
                        }}
                      >
                        + Create New Shelf {shelfSearch ? `"${shelfSearch}"` : ""}
                      </div>
                      {(() => {
                        const selectedRack = racks.find((r: any) => r.rackNumber === formData.rackNumber);
                        if (!selectedRack || !selectedRack.shelves) return null;
                        
                        return Object.values(selectedRack.shelves)
                          .filter((shelf: any) => shelf.shelfNumber.toLowerCase().includes(shelfSearch.toLowerCase()))
                          .map((shelf: any) => {
                            const totalQty = shelf.totalQuantity || 0;
                            const capacity = shelf.capacity || 10;
                            const isFull = totalQty >= capacity;
                            const isCurrentShelf = shelf.shelfNumber === book.shelfNumber && formData.rackNumber === (book.rackNumber || book.location);

                            return (
                              <div 
                                key={shelf.shelfNumber} 
                                className={`px-4 py-2 text-sm flex justify-between items-center hover:bg-gray-50 cursor-pointer ${formData.shelfNumber === shelf.shelfNumber ? 'bg-blue-50 text-[#4F39F6]' : ''} ${isFull && !isCurrentShelf ? 'opacity-50 cursor-not-allowed' : ''}`}
                                onClick={() => {
                                  if (!isFull || isCurrentShelf) {
                                    handleChange("shelfNumber", shelf.shelfNumber);
                                    setShelfSearch("");
                                    setShowShelfList(false);
                                  }
                                }}
                              >
                                <span>{shelf.shelfNumber}</span>
                                <span className={`text-[10px] ${isFull && !isCurrentShelf ? 'text-red-500' : 'text-gray-400'}`}>
                                  {isFull && !isCurrentShelf ? 'FULL' : `${totalQty}/${capacity} Filled`}
                                </span>
                              </div>
                            );
                          });
                      })()}
                    </div>
                  )}
                </div>
              )}
            </div>
            {errors.shelfNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.shelfNumber}</p>
            )}
            {formData.shelfNumber === "NEW_SHELF_MODE" && (
              <p className="text-[10px] text-gray-400 mt-1">Press Enter to confirm or Esc to cancel</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Book Type <span className="text-red-500">*</span></label>
            <select
              value={formData.bookType}
              onChange={(e) => handleChange('bookType', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border border-transparent focus:border-[#4F39F6] outline-none">
              {Object.values(BookType).map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Condition <span className="text-red-500">*</span></label>
            <select
              value={formData.condition}
              onChange={(e) => handleChange('condition', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border border-transparent focus:border-[#4F39F6] outline-none">
              {Object.values(BookCondition).map((cond) => (
                <option key={cond} value={cond}>{cond}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Status <span className="text-red-500">*</span></label>
            <select
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border border-transparent focus:border-[#4F39F6] outline-none">
              {Object.values(BookStatus).map((stat) => (
                <option key={stat} value={stat}>{stat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">
              Quantity <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) => handleChange('quantity', e.target.value)}
              className={`mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border ${errors.quantity ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-[#4F39F6]'} transition-all outline-none`}
            />
            {errors.quantity && (
              <p className="text-red-500 text-xs mt-1">{errors.quantity}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium">Damaged Copies</label>
            <input
              type="number"
              min="0"
              value={formData.damagedQuantity}
              onChange={(e) => handleChange('damagedQuantity', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border border-transparent focus:border-[#4F39F6] transition-all outline-none"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Lost Copies</label>
            <input
              type="number"
              min="0"
              value={formData.lostQuantity}
              onChange={(e) => handleChange('lostQuantity', e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm border border-transparent focus:border-[#4F39F6] transition-all outline-none"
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
              className={`mt-1 w-full rounded-lg px-4 py-3 text-sm bg-[#F9FAFB] border ${errors.rating ? 'border-red-500 bg-red-50' : 'border-transparent focus:border-[#4F39F6]'} transition-all outline-none`}
            />
            {errors.rating && (
              <p className="text-red-500 text-xs mt-1">{errors.rating}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Enter book description..."
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm min-h-[100px] border border-transparent focus:border-[#4F39F6] outline-none transition-all"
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
    </div>
  );
};

export default EditNewBookModal;
