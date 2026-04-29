import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FONTS } from "../../uiconstants/constants";
import { MapPin } from "lucide-react";
import RackDetails from "../../components/rack/Rackdetail";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchRacks } from "../../store/slices/racksSlice";
import CardSkeleton from "../../components/shared/CardSkeleton";
import IssueBook from "../../components/IssueBook/IssueBook";

const RackWiseBookManagement = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { racks, isLoading, error } = useSelector((state: RootState) => state.racks);
  const [showrackdetails, setrackdetails] = useState(false);
  const [selectedRack, setSelectedRack] = useState<any>(null);
  const [showIssueBook, setShowIssueBook] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [hasFetched, setHasFetched] = useState(false);

  const filteredRacks = racks?.filter((rack: any) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const rackNum = (rack.rackNumber || rack.rack || "").toLowerCase();
    const loc = (rack.location || "").toLowerCase();
    return rackNum.includes(term) || loc.includes(term);
  }) || [];

  useEffect(() => {
    const initFetch = async () => {
      if (!racks || racks.length === 0) {
        await dispatch(fetchRacks());
      }
      setHasFetched(true);
    };
    if (!hasFetched) {
      initFetch();
    }
  }, [dispatch, racks?.length, hasFetched]);

  return (
    <div className="p-6 bg-white">
      <div className="flex justify-between items-center mb-4">
        <h2 style={{ ...FONTS.model.header }}>
          Rack-Wise Book Management
        </h2>

        <div className="flex gap-4 items-center">
          <input
            type="text"
            placeholder="Search racks by number or location..."
            className="border border-gray-300 bg-gray-50 rounded-lg px-4 py-2 text-sm outline-none focus:border-black w-full md:w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button 
            className="bg-black text-white px-4 py-2 rounded-lg text-sm whitespace-nowrap"
            onClick={() => setShowIssueBook(true)}
          >
            + Issue Book
          </button>
        </div>
      </div>

      {(isLoading || (racks.length === 0 && !hasFetched)) && (
        <CardSkeleton count={3} />
      )}

      {error && (
        <div className="text-center py-8">
          <p className="text-red-500">Error: {error}</p>
        </div>
      )}

      {!error && (racks.length > 0 || !isLoading) && (
        <div className="grid grid-cols-1 md:grid-cols-3 py-5 gap-6">
          {filteredRacks.map((rack: any, index: number) => (
            <div
              key={rack._id || index}
              onClick={() => {
                setSelectedRack(rack);
                setrackdetails(true);
              }}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-center bg-blue-50 p-3 rounded-lg mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-semibold">{rack.rackNumber || rack.rack || `Rack ${index + 1}`}</p>
                    <p className="text-sm text-gray-500">{rack.location || 'Main Hall'}</p>
                  </div>
                </div>
                <span className="text-sm border border-gray-200 px-3 py-1 rounded-full">
                  {rack.totalBooks || 0} books
                </span>
              </div>
              <div className="space-y-2 text-sm text-gray-500 mb-4">
                <div className="flex justify-between">
                  <p>Available:</p>
                  <p className="text-green-600 font-semibold">
                    {rack.available ?? 0}
                  </p>
                </div>

                <div className="flex justify-between">
                  <p>Issued:</p>
                  <p className="text-red-600 font-semibold">
                    {rack.issued ?? 0}
                  </p>
                </div>

                <div className="flex justify-between">
                  <p>Capacity:</p>
                  <p className="font-semibold text-black">
                    {rack.capacity || 50}
                  </p>
                </div>
              </div>

              <hr className="my-1 border border-gray-200" />
              <p className="font-semibold text-sm text-gray-500 mb-2">
                Recent Books:
              </p>
              <div className="space-y-2">
                {(rack.recentBooks || []).slice(0, 2).map((book: any, i: number) => (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-gray-50 p-2 rounded-lg text-sm"
                  >
                    <p>{typeof book === 'string' ? book : book.title || 'Unknown'}</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${book.status === 'Issued' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {book.status === 'Issued' ? 'I' : 'A'}
                    </span>
                  </div>
                ))}
                {(rack.recentBooks || []).length === 0 && (
                  <p className="text-sm text-gray-400 italic">No recent books</p>
                )}
              </div>
            </div>
          ))}
          {!isLoading && hasFetched && filteredRacks.length === 0 && (
            <div className="col-span-3 text-center py-8">
              <p className="text-gray-500">No racks found matching your search</p>
            </div>
          )}
        </div>
      )}

      {showrackdetails && (
        <RackDetails rack={selectedRack} onClose={() => setrackdetails(false)} />
      )}

      {showIssueBook && (
        <IssueBook onClose={() => setShowIssueBook(false)} />
      )}
    </div>
  );
};

export default RackWiseBookManagement;
