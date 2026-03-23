import { X } from "lucide-react";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { approveBookRequest, fetchAllRequests } from "../../store/slices/requestsSlice";
import image from "../../assets/image 1.png"
import accept from "../../assets/accept.png"
import toast from "react-hot-toast";

type ApproveBookRequestProps = {
  onClose: () => void;
  request?: {
    _id?: string;
    requestId?: string;
    book?: {
      _id?: string;
      bookId?: string;
      title?: string;
      author?: string;
    };
    member?: {
      _id?: string;
      memberId?: string;
      name?: string;
      email?: string;
    };
  };
};

const ApproveBook: React.FC<ApproveBookRequestProps> = ({ onClose, request = {} }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [adminNotes, setAdminNotes] = useState("");
  const [isApproving, setIsApproving] = useState(false);

  const book = request?.book || {};
  const member = request?.member || {};
  const requestId = request?._id;

  const handleApprove = async () => {
    if (!requestId) return;
    
    setIsApproving(true);
    try {
      await dispatch(approveBookRequest(requestId)).unwrap();
      toast.success("Request approved successfully!");
      // Refresh requests after approve
      dispatch(fetchAllRequests());
      onClose();
    } catch (error) {
      console.error("Approval failed:", error);
      toast.error("Failed to approve request. Please try again.");
    } finally {
      setIsApproving(false);
    }
  };
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-lg">
        <div className="flex items-start justify-between ">
          <div>
              <h2 className="text-lg font-bold mb-1">Approve Book Request</h2>
        <p className="text-sm text-gray-500 mb-4">
          Approve this request and add optional notes for the member
        </p>
                  </div>
        <button onClick={onClose}>
            < X className="h-5 w-5 text-gray-500" />
          </button>
        </div>
        <div className="mb-4 space-y-3 border px-2 bg-blue-50 border-gray-200">
          <p className="text-sm">
            <span className="font-semibold">Book:</span> {book?.title || "Unknown"}
          </p>
          <p className="text-sm">
            <span className="font-semibold">Member:</span> {member?.name || "Unknown"}
          </p>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium mb-1">
            Admin Notes (Optional)
          </label>
          <textarea
            placeholder="Add collection instructions or notes..."
            className="w-full border border-gray-300 rounded-lg p-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-black"
            value={adminNotes}
            onChange={(e) => setAdminNotes(e.target.value)}
            disabled={isApproving}
          />
        </div>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isApproving}
            className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-100 disabled:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleApprove}
            disabled={isApproving || !requestId}
            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm flex items-center gap-2 hover:bg-green-700 disabled:bg-green-400"
          >
            {isApproving ? "Approving..." : "Approve Request"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApproveBook;
