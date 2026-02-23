import React, { useState } from "react";
import location from "../../assets/rackdetail/RegisterDialog.png";
import view from "../../assets/view.png";
import openbook from "../../assets/rackdetail/Container (1).png";
import availble from "../../assets/rackdetail/Container (2).png";
import capacity from "../../assets/rackdetail/Container (4).png";
import reject from "../../assets/rackdetail/Container (3).png";
import rupes from "../../assets/rackdetail/Icon (1).png";
import cube from "../../assets/rackdetail/Vector.png";
import arival from "../../assets/araivals.png";
import RackViews from "../../components/rack/Rackview";

interface RackDetailsProps {
  onClose: () => void;
}

const RackDetails: React.FC<RackDetailsProps> = ({ onClose }) => {

  const [showrackview, setrackview] = useState(false);
  const [bookStatus, setBookStatus] = useState<"Available" | "Issued">("Available");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 ">
      <div className="w-full max-w-3xl rounded-3xl bg-white p-3 px-9 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide">

        {/* Header */}
        <div className="flex justify-between items-center  pb-3">
          <div className="flex items-center gap-2">
            <img src={location} className="w-10 h-10" />
            <div>
              <h2 className="text-lg font-bold">Rack 01</h2>
              <p className="text-sm text-gray-500">Main Hall</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 text-xl">✕</button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mt-4">

          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2">
              <img src={openbook} className="w-9 h-9" />
              <p className="text-blue-600 text-xl font-bold">4</p>
            </div>
            <p className="text-sm mt-1">Total Books</p>
          </div>

          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2">
              <img src={availble} className="w-9 h-9" />
              <p className="text-green-600 text-xl font-bold">4</p>
            </div>
            <p className="text-sm mt-1">Available</p>
          </div>

          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2">
              <img src={reject} className="w-9 h-9" />
              <p className="text-red-600 text-xl font-bold">0</p>
            </div>
            <p className="text-sm mt-1">Issued</p>
          </div>

          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <div className="flex items-center justify-center gap-2">
              <img src={capacity} className="w-9 h-9" />
              <p className="text-purple-600 text-xl font-bold">8%</p>
            </div>
            <p className="text-sm mt-1">Capacity</p>
          </div>

        </div>

        <div className="flex  gap-45 mt-4 border border-gray-300 p-3 rounded-lg">

          <div className="flex gap-2">
            <img src={arival} className="w-5 h-5 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Capacity</p>
              <p className="font-semibold">4 / 50 books</p>
            </div>
          </div>

          <div className="flex gap-2">
            <img src={rupes} className="w-5 h-5 mt-1" />
            <div>
              <p className="text-sm text-gray-500">Total Value</p>
              <p className="font-semibold">₹0.00</p>
            </div>
          </div>

        </div>

        {/* Fiction Header */}
        <div className="flex justify-between items-center mt-5">
          <h3 className="font-semibold text-blue-600">Fiction</h3>
          <span className="text-sm border border-gray-300 px-2 py-1 rounded-full">4 books</span>
        </div>

        {/* Books */}
        <div className="grid grid-cols-2 gap-4 mt-3">

          {/* Available Book */}
          <div className="border border-green-300 bg-green-50 p-4 rounded-lg">
            <div className="flex justify-between">
              <p className="text-sm text-blue-600">ID: 4</p>
              <img  
                src={view}
                className="w-4 h-4 cursor-pointer"
                onClick={() => {
                  setBookStatus("Available");
                  setrackview(true);
                }}
              />
            </div>

            <h4 className="font-semibold">To Kill a Mockingbird</h4>
            <p className="text-sm text-gray-500">Harper Lee</p>

            <span className="inline-block mt-2 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
              ✔ Available
            </span>

            <hr className="my-3" />

            <div className="text-sm text-gray-600 space-y-1">
              <p><b>ISBN:</b> 978-0-553-10953-5</p>
              <p><b>Publisher:</b> Bantam Books</p>
              <p><b>Year:</b> 1988</p>
            </div>

            <p className="text-xs text-gray-400 mt-3">Added: 10 Mar 2024</p>
          </div>

          {/* Issued Book */}
          <div className="border border-red-300 bg-red-50 p-4 rounded-lg">
            <div className="flex justify-between">
              <p className="text-sm text-blue-600">ID: 3</p>
              <img 
                src={view} 
                className="w-4 h-4 cursor-pointer"
                onClick={() => {
                  setBookStatus("Issued");
                  setrackview(true);
                }}
              />
            </div>

            <h4 className="font-semibold">The Great Gatsby</h4>
            <p className="text-sm text-gray-500">F. Scott Fitzgerald</p>

            <span className="inline-block mt-2 bg-red-600 text-white text-xs px-3 py-1 rounded-full">
              ✖ Issued
            </span>

            <hr className="my-3" />

            <div className="bg-red-100 border border-red-300 p-3 rounded-lg text-sm text-red-800 space-y-1">
              <p><b>Issued To:</b> Priya Sharma</p>
              <p><b>Due:</b> 05-Feb-2026</p>
              <p><b>Member ID:</b> 2</p>
            </div>

            <p className="text-xs text-gray-400 mt-3">Added: 15 Mar 2024</p>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-6 border border-gray-300 pt-3">
          <div className="flex gap-4 text-sm items-center">
            <span className="text-green-800">● 4 Available</span>
            <span className="text-red-900">● 0 Issued</span>
            <span className="text-purple-600 flex items-center gap-1">
              <img src={cube} className="w-4 h-4" /> 8.0% Full
            </span>
          </div>
          <button onClick={onClose} className="border border-gray-300 px-4 py-1 rounded-lg">
            Close
          </button>
        </div>

      </div>     

      {showrackview && (
        <RackViews
           status={bookStatus}
          onClose={() => setrackview(false)}
        />
      )}

    </div>
  );
};

export default RackDetails;
