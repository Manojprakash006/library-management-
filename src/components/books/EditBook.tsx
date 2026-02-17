import { X } from "lucide-react";
import print from "../../assets/print.png";
import add from "../../assets/addnew.png";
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


interface EditNewBookModalProps {
  book: Book;   
  onClose: () => void;
}


const EditNewBookModal: React.FC<EditNewBookModalProps> = ({ onClose }) => {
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
              value="BK1769253368226"
              disabled
              className="mt-1 w-full rounded-lg bg-[#F3F3F5] px-4 py-3 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium">ISBN</label>
            <input
              value="978-3-16-148410-0"
              disabled
              className="mt-1 w-full rounded-lg bg-[#F3F3F5] px-4 py-3 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Book Title <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Enter book title"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Author <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Enter author name"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Category <span className="text-red-500">*</span>
            </label>
            <select className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm">
              <option>Select category</option>
              <option>Fiction</option>
              <option>Non Fiction</option>
              <option>Science</option>
              <option>Technology</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">
              Rack Number <span className="text-red-500">*</span>
            </label>
            <select className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm">
              <option>Select rack</option>
              <option>Rack A</option>
              <option>Rack B</option>
              <option>Rack C</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Shelf Number</label>
            <input
              placeholder="e.g., S1, S2"
              className="mt-1 w-full rounded-lg px-4 py-3 text-sm bg-[#F3F3F5]"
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

          <button className="rounded-lg bg-[#4F39F6] px-4 py-2 text-sm text-white flex items-center justify-center gap-2 w-full sm:w-auto">
            <img src={print} alt="" className="h-5 w-5" />
            Add Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditNewBookModal;
