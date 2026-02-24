import React, { useState } from "react";
import image from "../../../assets/image 1.png"
import accept from "../../../assets/accept.png"
import SuccessModal from "./Approvesucess";
type Props = {
  onClose: () => void;
};

const ApproveBookRequest: React.FC<Props> = ({ onClose }) => {
        const [showSuccessModal, setSuccessModal] = useState<any | null>(null);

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
            <h3 className="text-lg font-semibold">The Pragmatic Programmer</h3>
        <p className="text-gray-500">by Steve McConnell</p>
            <p className="text-gray-500">Total No of Pages: 206</p>
          </div>
        </div>
        <div className="mt-6">
          <label className="font-medium text-sm block mb-2">
            Admin Notes (Optional)
          </label>
          <textarea
            placeholder="Add collection instructions or notes..."
            className="w-full h-24 p-3  border border-gray-200 rounded-lg   "/>
        </div>
        <div className="mt-6 flex justify-end gap-4">
          <button
          onClick={onClose}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100" >
            Cancel
          </button>

          <button
                onClick={() => {
                setSuccessModal(true);}}
       className="px-6 py-2 bg-green-500 text-white rounded-lg flex items-center gap-2 hover:bg-green-600">
            <span className="text-white">   <img src={accept} alt="" className="h-4 w-4"/>
</span>
            Approve Request
          </button>
      </div>
      </div>
      {showSuccessModal&&(
        <SuccessModal
        onClose={()=>setSuccessModal(false)}/>
      )}
    </div>
  );
};

export default ApproveBookRequest;