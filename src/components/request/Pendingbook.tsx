import { X } from "lucide-react";
import pending from "../../assets/pending.png";
import openbook from "../../assets/open book.png";
import member from "../../assets/userblue.png";

interface RequestDetailsModalProps {
  onClose: () => void;
}

const Pendingbook: React.FC<RequestDetailsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-4xl rounded-3xl bg-white p-6 shadow-lg max-h-[90vh] overflow-y-auto scrollbar-hide">
        
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 ">
            <img src={pending} alt="" className="w-8 h-8     rounded-lg" />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Request Details
              </h2>
              <p className="text-sm text-gray-500">
                Complete information about this book request
              </p>
            </div>
          </div>

          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Pending Banner */}
        <div className="mt-6 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl p-4 flex items-center gap-3">
          <div className="bg-white/100 p-2 rounded-lg">
            <img src={pending} alt="" className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-semibold">PENDING APPROVAL</h3>
            <p className="text-sm opacity-90">
              Awaiting admin review and decision
            </p>
          </div>
        </div>

        {/* Request Information */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <img src={pending} alt="" className="w-5 h-5" />
            <h3 className="text-sm font-semibold">Request Information</h3>
          </div>

          <div className="bg-gray-50  border border-gray-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Request ID</p>
              <p className="font-medium">#REQ001</p>
            </div>

            <div>
              <p className="text-gray-500">Request Date</p>
              <p className="font-medium">25 Jan 2026, 05:30 AM</p>
            </div>

            <div>
              <p className="text-gray-500">Status</p>
              <span className="inline-block bg-orange-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                PENDING
              </span>
            </div>
          </div>
        </div>

        {/* Requested Book */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <img src={openbook} alt="" className="w-5 h-5" />
            <h3 className="text-sm font-semibold">Requested Book</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Book ID</p>
              <p className="font-medium">4</p>
            </div>

            <div>
              <p className="text-gray-500">Title</p>
              <p className="font-medium">To Kill a Mockingbird</p>
            </div>

            <div>
              <p className="text-gray-500">Author</p>
              <p className="font-medium">Harper Lee</p>
            </div>

            <div>
              <p className="text-gray-500">Location</p>
              <p className="font-medium">Rack 01</p>
            </div>
            <div>
              <p className="text-gray-500">Category</p>
              <p className="font-medium">Computer Science </p>
            </div>

            <div >
              <p className="text-gray-500">Current Status</p>
              <span className="inline-block bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                Available
              </span>
            </div>
          </div>
        </div>

        {/* Member Information */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <img src={member} alt="" className="w-5 h-5" />
            <h3 className="text-sm font-semibold">Member Information</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Member ID</p>
              <p className="font-medium">1</p>
            </div>

            <div>
              <p className="text-gray-500">Name</p>
              <p className="font-medium">Arun Kumar</p>
            </div>

            <div>
              <p className="text-gray-500">Email</p>
              <p className="font-medium">arun@example.com</p>
            </div>

            <div>
              <p className="text-gray-500">Phone</p>
              <p className="font-medium">+91-9876543210</p>
            </div>

            <div>
              <p className="text-gray-500">Member Since</p>
              <p className="font-medium">15 Jun 2026</p>
            </div>
            <div>
              <p className="text-gray-500">Adrees</p>
              <p className="font-medium">1sdfghj</p>
            </div>
          </div>
        </div>

        {/* Borrowing Status */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold mb-3">Borrowing Status</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-indigo-50 rounded-xl p-4">
              <p className="text-sm text-gray-500">Currently Borrowed</p>
              <p className="text-2xl font-semibold text-indigo-600">2</p>
              <p className="text-xs text-gray-500">Active book(s)</p>
            </div>

            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm text-gray-500">Total History</p>
              <p className="text-2xl font-semibold text-purple-600">7</p>
              <p className="text-xs text-gray-500">Book(s) borrowed</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm"
          >
            Close
          </button>

          <button className="rounded-lg bg-green-600 text-white px-4 py-2 text-sm">
            Approve
          </button>

          <button className="rounded-lg bg-red-600 text-white px-4 py-2 text-sm">
            Reject
          </button>
        </div>

      </div>
    </div>
  );
};

export default Pendingbook;