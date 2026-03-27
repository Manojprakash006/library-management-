import React, { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import { approveBookRequest, fetchAllRequests } from "../../../store/slices/requestsSlice";
import image from "../../../assets/image 1.png"
import accept from "../../../assets/accept.png"
import SuccessModal from "./Approvesucess";
import toast from "react-hot-toast";

type Props = {
  onClose: () => void;
  request?: {
    _id?: string;
    requestId?: string;
    book?: any;
    bookId?: any;
    member?: any;
    memberId?: any;
  };
};

const ApproveBookRequest: React.FC<Props> = ({ onClose, request = {} }) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [adminNotes, setAdminNotes] = useState("");
  const [isApproving, setIsApproving] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  
  // Get books and members from Redux for lookup
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  
  // Create lookup maps
  const booksMap = useMemo(() => {
    const map: Record<string, any> = {};
    books?.forEach((b: any) => { map[b._id] = b; });
    return map;
  }, [books]);
  
  const membersMap = useMemo(() => {
    const map: Record<string, any> = {};
    members?.forEach((m: any) => { map[m._id] = m; });
    return map;
  }, [members]);
  
  // Get book data - check both populated object and ID lookup
  const getBookData = () => {
    if (request?.book?.title) return request.book;
    const bookIdObj = request?.bookId;
    if (typeof bookIdObj === "object" && bookIdObj?.title) return bookIdObj;
    const bookIdStr = typeof request?.book === "string" ? request.book : typeof bookIdObj === "string" ? bookIdObj : undefined;
    return bookIdStr ? booksMap[bookIdStr] : null;
  };
  
  // Get member data - check both populated object and ID lookup
  const getMemberData = () => {
    if (request?.member?.name) return request.member;
    const memberIdObj = request?.memberId;
    if (typeof memberIdObj === "object" && memberIdObj?.name) return memberIdObj;
    const memberIdStr = typeof request?.member === "string" ? request.member : typeof memberIdObj === "string" ? memberIdObj : undefined;
    return memberIdStr ? membersMap[memberIdStr] : null;
  };

  const book = getBookData() || {};
  const member = getMemberData() || {};
  const requestId = request?._id || request?.requestId;

  const handleApprove = async () => {
    if (!requestId) return;
    
    setIsApproving(true);
    try {
      const result = await dispatch(approveBookRequest(requestId)).unwrap();
      console.log('Approval successful:', result);
      toast.success("Request approved successfully!");
      // Refresh requests list from API
      dispatch(fetchAllRequests());
      // Show success modal briefly then close
      setShowSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (error) {
      console.error('Approval failed:', error);
      toast.error('Failed to approve request. Please try again.');
    } finally {
      setIsApproving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-3 m-3 relative">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold">Approve Book Request</h2>
            <p className="text-gray-500 text-sm mt-1">
              Approve this request and add optional notes for the member
            </p>
          </div>
          <button onClick={onClose} className="text-gray-500 text-xl">×</button>
        </div>
        <hr className="my-4 border border-gray-100" />
        <div className="flex gap-4 items-start">
          <div className="  rounded-xl flex items-center justify-center ">
            <img
              src={image}
              alt="book"
              className="w-28 h-36 object-contain"/>
          </div>
          <div className="flex flex-col m-4 gap-2">
            <h3 className="text-lg font-semibold">{book?.title || 'Unknown Title'}</h3>
            <p className="text-gray-500">by {book?.author || 'Unknown'}</p>
            <p className="text-gray-500">Request ID: {requestId || 'N/A'}</p>
          </div>
        </div>
        <div className="mt-6">
          <label className="font-medium text-sm block mb-2">
            Admin Notes (Optional)
          </label>
          <textarea
            placeholder="Add collection instructions or notes..."
            className="w-full h-24 p-3  border border-gray-200 rounded-lg"
            value={adminNotes}
            onChange={(e) => setAdminNotes(e.target.value)}
            disabled={isApproving}
          />
        </div>
        <div className="mt-6 flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100" >
            Cancel
          </button>

          <button
            onClick={handleApprove}
            disabled={isApproving || !requestId}
            className="px-6 py-2 bg-green-500 text-white rounded-lg flex items-center gap-2 hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed">
            <span className="text-white">   <img src={accept} alt="" className="h-4 w-4"/>
</span>
            {isApproving ? 'Approving...' : 'Approve Request'}
          </button>
        </div>
      </div>
      {showSuccess && (
        <SuccessModal onClose={() => setShowSuccess(false)} />
      )}
    </div>
  );
};

export default ApproveBookRequest;