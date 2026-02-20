import React, { useState } from "react";
import { FONTS } from "../../uiconstants/constants";
import location from "../../assets/locationblack.png";
import RackDetails from "../../components/rack/Rackdetail";
const racks = [
  {
    id: "Rack 01",
    location: "Main Hall",
    books: 2,
    available: 2,
    issued: 0,
    capacity: 50,
    recentBooks: ["The Great Gatsby", "To Kill a Mockingbird"],
  },
  {
    id: "Rack 02",
    location: "Main Hall",
    books: 2,
    available: 2,
    issued: 0,
    capacity: 50,
    recentBooks: ["Sapiens", "Educated"],
  },
  {
    id: "Rack 03",
    location: "Main Hall",
    books: 2,
    available: 2,
    issued: 0,
    capacity: 50,
    recentBooks: ["Sapiens", "Educated"],
  },
  {
    id: "Rack 04",
    location: "Main Hall",
    books: 2,
    available: 2,
    issued: 0,
    capacity: 50,
    recentBooks: ["Sapiens", "Educated"],
  },
];

const RackWiseBookManagement = () => {
  const [showrackdetails,setrackdetails]=useState(false);
  return (
    <div className="p-6 bg-white">
      {/* Title */}
      <div className="flex justify-between items-center mb-4">
        <h2 style={{ ...FONTS.model.header }}>
          Rack-Wise Book Management
        </h2>

        <button className="bg-black text-white px-4 py-2 rounded-lg text-sm">
          + Issue Book
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 py-5 gap-6">
        {racks.map((rack, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            {/* Header */}
            <div className="flex justify-between items-center bg-blue-50 p-3 rounded-lg mb-4">
              <div className="flex items-center gap-2">
                <img src={location} alt="location" className="w-5 h-5" />
                <div>
                  <p className="font-semibold">{rack.id}</p>
                  <p className="text-sm text-gray-500">{rack.location}</p>
                </div>
              </div>

              <span className="text-sm border border-gray-200 px-3 py-1 rounded-full"
                          onClick={() => setrackdetails(true)}
>
                {rack.books} books
              </span>
            </div>

            {/* Stats */}
            <div className="space-y-2 text-sm text-gray-500 mb-4">
              <div className="flex justify-between">
                <p>Available:</p>
                <p className="text-green-600 font-semibold">
                  {rack.available}
                </p>
              </div>

              <div className="flex justify-between">
                <p>Issued:</p>
                <p className="text-red-600 font-semibold">
                  {rack.issued}
                </p>
              </div>

              <div className="flex justify-between">
                <p>Capacity:</p>
                <p className="font-semibold text-black">
                  {rack.capacity}
                </p>
              </div>
            </div>

            <hr className="my-1 border border-gray-200" />

            {/* Recent Books */}
            <p className="font-semibold text-sm text-gray-500 mb-2">
              Recent Books:
            </p>

            <div className="space-y-2">
              {rack.recentBooks.map((book, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center bg-gray-50 p-2 rounded-lg text-sm"
                >
                  <p>{book}</p>
                  <span className="bg-green-100 border border-gray-300 text-green-700 px-2 py-0.5 rounded-full text-xs">
                    A
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {showrackdetails && (
  <RackDetails onClose={() => setrackdetails(false)} />
)}
    </div>
  );
};

export default RackWiseBookManagement;
