import React from "react";
import location from "../../assets/locationblack.png";
import view from "../../assets/view.png";
import openbook from "../../assets/open book.png";
import arrival from "../../assets/araivals.png";
import accept from "../../assets/accept.png";
import reject from "../../assets/reject.png";

const RackDetails = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white w-[700px] rounded-xl p-5 shadow-lg">

        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3">
          <div className="flex items-center gap-2">
            <img src={location} alt="location" className="w-5 h-5" />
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
            <p className="text-blue-600 text-xl font-bold">4</p>
            <img src={openbook} alt="" className="w-6 h-6 mx-auto my-1" />
            <p className="text-sm">Total Books</p>
          </div>

          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <p className="text-green-600 text-xl font-bold">4</p>
            <img src={accept} alt="" className="w-6 h-6 mx-auto my-1" />
            <p className="text-sm">Available</p>
          </div>

          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <p className="text-red-600 text-xl font-bold">0</p>
            <img src={reject} alt="" className="w-6 h-6 mx-auto my-1" />
            <p className="text-sm">Issued</p>
          </div>

          <div className="border border-gray-300 p-3 rounded-lg text-center">
            <p className="text-purple-600 text-xl font-bold">8%</p>
            <img src={arrival} alt="" className="w-6 h-6 mx-auto my-1" />
            <p className="text-sm">Capacity</p>
          </div>

        </div>

        {/* Capacity & Value */}
        <div className="flex justify-between mt-4 border border-gray-300 p-3 rounded-lg">
          <div>
            <p className="text-sm text-gray-500">Capacity</p>
            <p className="font-semibold">4 / 50 books</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Value</p>
            <p className="font-semibold">₹0.00</p>
          </div>
        </div>

        {/* Fiction Header */}
        <div className="flex justify-between items-center mt-5">
          <h3 className="font-semibold text-blue-600">Fiction</h3>
          <span className="text-sm border px-2 py-1 rounded-full">
            4 books
          </span>
        </div>

        {/* Books */}
        <div className="grid grid-cols-2 gap-4 mt-3">

          {/* Book 1 */}
          <div className="border border-green-300 bg-green-50 p-4 rounded-lg">
            <div className="flex justify-between">
              <p className="text-sm text-blue-600">ID: 4</p>
              <img src={view} alt="" className="w-4 h-4" />
            </div>
            <h4 className="font-semibold">To Kill a Mockingbird</h4>
            <p className="text-sm text-gray-500">Harper Lee</p>
            <span className="inline-block mt-2 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
              ✔ Available
            </span>
            <p className="text-xs text-gray-400 mt-4">Added: 05 Feb 2024</p>
          </div>

          {/* Book 2 */}
          <div className="border border-green-200 bg-green-50 p-4 rounded-lg">
            <div className="flex justify-between">
              <p className="text-sm text-blue-600">ID: 3</p>
              <img src={view} alt="" className="w-4 h-4" />
            </div>
            <h4 className="font-semibold">The Great Gatsby</h4>
            <p className="text-sm text-gray-500">F. Scott Fitzgerald</p>
            <span className="inline-block mt-2 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
              ✔ Available
            </span>
            <p className="text-xs text-gray-400 mt-4">Added: 01 Feb 2024</p>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-6 border-t pt-3">
          <div className="flex gap-4 text-sm">
            <span className="text-green-800">● 4 Available</span>
            <span className="text-red-900">● 0 Issued</span>
            <span className="text-purple-600">⬛ 8.0% Full</span>
          </div>
          <button onClick={onClose} className="border px-4 py-1 rounded-lg">
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

export default RackDetails;
