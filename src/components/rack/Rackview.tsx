import React from "react";
import bookIcon from "../../assets/open book.png";
import idIcon from "../../assets/Id.png";
import locationIcon from "../../assets/location.png";
import isbnIcon from "../../assets/ISBN.png";
import dateIcon from "../../assets/date.png";
import user from "../../assets/userblue.png"
type RackViewsProps = {
    status: "Available" | "Issued";
    onClose: () => void;
};

const RackViews: React.FC<RackViewsProps> = ({ status, onClose }) => {
    return (
        <div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50  overflow-y-auto scrollbar-hide"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="w-full max-w-3xl rounded-3xl bg-white p-3 px-5 shadow-lg 
                      max-h-[90vh] overflow-y-auto scrollbar-hide">

                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-4 ">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                        <img src={bookIcon} className="w-5 h-5" />
                    </div>

                    <div>
                        <h2 className="font-bold text-gray-900">Book Details</h2>
                        <p className="text-xs text-gray-400">
                            View detailed information about the book, including its current status and issue history.
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="ml-auto text-gray-500 hover:bg-gray-100 rounded-lg px-2 py-1"
                    >
                        ✕
                    </button>
                </div>

                {/* Body */}
                <div className="p-5 space-y-5">

                    {/* Title Card */}
                    <div className="bg-indigo-50 rounded-xl p-4 border  ">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-lg">
                                    {status === "Issued" ? "The Origin of Species" : "The Great Gatsby"}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {status === "Issued" ? "by Charles Darwin" : "by F. Scott Fitzgerald"}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-semibold ${status === "Issued"
                                            ? "bg-red-500 text-white"
                                            : "bg-green-500 text-white"
                                        }`}
                                >
                                    {status}
                                </span>

                                <span className="px-3 py-1 rounded-full text-xs bg-purple-100 text-purple-700">
                                    {status === "Issued" ? "Science" : "Fiction"}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Info Grid */}
                   <div className="grid grid-cols-2 gap-y-4 text-sm">

  {/* Book ID */}
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
      <img src={idIcon} className="w-4 h-4" />
      <span className="text-gray-500">Book ID</span>
    </div>
    <span className="font-semibold">
      {status === "Issued" ? "7" : "3"}
    </span>
  </div>

  {/* Location */}
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
      <img src={locationIcon} className="w-4 h-4" />
      <span className="text-gray-500">Location</span>
    </div>
    <span className="font-semibold">
      {status === "Issued" ? "Rack 05" : "Rack 01"}
    </span>
  </div>

  {/* ISBN */}
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
      <img src={isbnIcon} className="w-4 h-4" />
      <span className="text-gray-500">ISBN</span>
    </div>
    <span className="font-semibold">N/A</span>
  </div>

  {/* Category */}
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
      <img src={bookIcon} className="w-4 h-4 " />
      <span className="text-gray-500">Category</span>
    </div>
    <span className="font-semibold">
      {status === "Issued" ? "Science" : "Fiction"}
    </span>
  </div>

  {/* Date Added */}
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
      <img src={dateIcon} className="w-4 h-4" />
      <span className="text-gray-500">Date Added</span>
    </div>
    <span className="font-semibold">
      {status === "Issued" ? "15 Mar 2024" : "01 Feb 2024"}
    </span>
  </div>

</div>

                    {/* Issued Section */}
                    {status === "Issued" && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4 space-y-2 ">
                            <p className="text-red-600 font-semibold">Currently Issued</p>

                            <div className="flex justify-between text-sm">
                                <span>Issued To</span>
                                <b>Priya Sharma (ID: 2)</b>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span>Issue Date</span>
                                <b>22 Jan 2026</b>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span>Due Date</span>
                                <b className="text-red-600">05 Feb 2026</b>
                            </div>

                            <span className="inline-block mt-2 px-3 py-1 bg-gray-200 text-xs rounded-full">
                                Take Home
                            </span>
                        </div>
                    )}

                    {/* Issue History */}
                    <div>
                        <h4 className=" font-semibold mb-2">Issue History</h4>

                        <div className="  border border-gray-200 rounded-xl p-3 flex justify-between items-center">
                            <div>
                                <div className="flex">
                                    
                         <img src={user} alt=""  className="w-4 h-4"/>

                                <p className="font-medium px-3">
                                    {status === "Issued" ? "Priya Sharma" : "Arun Kumar"}
                                </p>
                                </div>
                                <p className="text-xs text-gray-400 px-7">
                                    {status === "Issued"
                                        ? "22 Jan 2026 - Not returned"
                                        : "15 Dec 2025 - 27 Dec 2025"}
                                </p>
                            </div>

                            <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${status === "Issued"
                                        ? "bg-red-100 text-red-600"
                                        : "bg-green-100 text-green-600"
                                    }`}
                            >
                                {status === "Issued" ? "Active" : "Returned"}
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default RackViews;