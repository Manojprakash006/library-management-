import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Calendar, AlertTriangle, MapPin, Users } from "lucide-react";
import { FONTS } from "../../uiconstants/constants";
import type { AppDispatch, RootState } from "../../store/store";
import {
  fetchDailyIssueReturn,
  fetchOverdueReport,
  fetchRackInventory,
  fetchMemberActivity,
} from "../../store/slices/reportsSlice";
import Loader from "../../components/shared/Loader";
import CardSkeleton from "../../components/shared/CardSkeleton";

const Reports = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    dailyIssueReturn,
    overdueReport,
    rackInventory,
    memberActivity,
    isLoading,
    error,
  } = useSelector((state: RootState) => state.reports);

  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    const initFetch = async () => {
      const promises = [];
      if (!dailyIssueReturn) promises.push(dispatch(fetchDailyIssueReturn()));
      if (!overdueReport) promises.push(dispatch(fetchOverdueReport()));
      if (!rackInventory || rackInventory.length === 0) promises.push(dispatch(fetchRackInventory()));
      if (!memberActivity) promises.push(dispatch(fetchMemberActivity()));
      
      if (promises.length > 0) {
        await Promise.all(promises);
      }
      setHasFetched(true);
    };

    if (!hasFetched) {
      initFetch();
    }
  }, [dispatch, hasFetched]);

  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).replace(/ /g, '-');

  // Get data with fallbacks
  const dailyData = dailyIssueReturn || {};
  const overdueData = overdueReport || {};
  const racks = rackInventory || [];
  const members = memberActivity || {};

  return (
    <div className="p-6 min-h-screen">
      {(isLoading || !hasFetched) && !dailyIssueReturn && !overdueReport && rackInventory.length === 0 && !memberActivity && (
        <CardSkeleton count={4} />
      )}

      {!isLoading && error && (
        <div className="text-center py-4 mb-4">
          <p className="text-red-500">Error: {error}</p>
        </div>
      )}

      {!error && (dailyIssueReturn || overdueReport || rackInventory.length > 0 || memberActivity) && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Daily Issue & Return Report */}
            <div className="bg-white rounded-xl shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h2 className="font-semibold text-gray-700">
                  Daily Issue & Return Report
                </h2>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-[#1C398E] font-medium" style={{ ...FONTS.Boldtext }}>
                  Today's Activity - {dailyData.date || today}
                </p>

                <div className="flex justify-between mt-3">
                  <div>
                    <p className="text-xs text-gray-500">Books Issued</p>
                    <p className="text-lg font-bold text-blue-700">{dailyData.booksIssued ?? 0}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">Books Returned</p>
                    <p className="text-lg font-bold text-green-600">{dailyData.booksReturned ?? 0}</p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm font-medium text-[#0A0A0A]" style={{ ...FONTS.Boldtext }}>
                Books Issued Today:
              </p>
              {(dailyData.issuedBooksList || []).length > 0 ? (
                <div className="mt-2 space-y-2">
                  {(dailyData.issuedBooksList || []).slice(0, 3).map((book: any, index: number) => (
                    <div key={index} className="text-sm text-gray-600 border-b pb-1">
                      {typeof book === 'string' ? book : book.title || 'Unknown Book'}
                    </div>
                  ))}
                </div>
              ) : !isLoading && dailyIssueReturn !== null ? (
                <p className="mt-2 text-sm text-gray-400 italic">No books issued today</p>
              ) : null}
            </div>

            {/* Overdue Report */}
            <div className="bg-white rounded-xl shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h2 className="font-semibold text-gray-700">Overdue Report</h2>
              </div>

              <div className="bg-red-50 rounded-lg p-4">
                <p className="text-sm text-[#82181A]" style={{ ...FONTS.Boldtext }}>
                  Overdue Status
                </p>

                <div className="flex justify-between mt-3">
                  <div>
                    <p className="text-xs text-red-500">Active Overdues</p>
                    <p className="text-lg font-bold text-red-600">{overdueData.overdueStatus ?? 0}</p>
                  </div>
                  <div>
                    <p className="text-xs text-red-500">Books Overdue</p>
                    <p className="text-lg font-bold text-red-600">{overdueData.booksOverdue ?? overdueData.totalOverdue ?? 0}</p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#0A0A0A]" style={{ ...FONTS.Boldtext }}>
                {(overdueData.overdueBooks || []).length > 0
                  ? `Overdue books:`
                  : !isLoading && overdueReport !== null ? "No overdue books" : ""}
              </p>
              {(overdueData.overdueBooks || []).length > 0 && (
                <div className="mt-2 space-y-2 max-h-32 overflow-y-auto">
                  {(overdueData.overdueBooks || []).map((book: any, index: number) => (
                    <div key={index} className="text-sm text-gray-600 border-b pb-1">
                      {typeof book === 'string' ? book : `${book.title || 'Unknown'} - ${book.member?.name || 'Unknown Member'}`}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Rack-wise Inventory Report */}
            <div className="bg-white rounded-xl shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-blue-600" />
                <h2 className="font-semibold text-gray-700">
                  Rack-wise Inventory Report
                </h2>
              </div>

              <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {racks.length > 0 ? (
                  racks.map((rack: any, index: number) => {
                    const total = rack.total || 0;
                    const capacity = rack.capacity || 50;
                    const percentFull = rack.capacityPercentage || (capacity > 0 ? Math.round((total / capacity) * 100) : 0);

                    return (
                      <div
                        key={index}
                        className="border border-[#0000001A] rounded-lg p-4 mb-4 last:mb-0"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium text-[#0A0A0A]" style={{ ...FONTS.Boldtext }}>
                              {rack.rackNumber || rack.rack || `Rack ${index + 1}`}
                            </p>
                            <p className="text-xs text-gray-400">{rack.location || 'Main Hall'}</p>
                          </div>

                          <span className="text-xs bg-black text-white px-2 py-1 rounded-full">
                            {percentFull}% Full
                          </span>
                        </div>

                        <div className="flex gap-30 mt-3 text-sm" style={{ ...FONTS.Boldtext }}>
                          <div>
                            Total <p className="font-semibold">{total}</p>
                          </div>
                          <div className="text-green-600" style={{ ...FONTS.Boldtext }}>
                            Available <p className="font-semibold">{rack.available ?? 0}</p>
                          </div>
                          <div className="text-red-500" style={{ ...FONTS.Boldtext }}>
                            Issued <p className="font-semibold">{rack.issued ?? 0}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : !isLoading && rackInventory.length === 0 && (
                  <p className="text-gray-400 italic">No rack data available</p>
                )}
              </div>
            </div>

            {/* Member Activity Report */}
            <div className="bg-white rounded-xl shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-green-600" />
                <h2 className="font-semibold text-gray-700">
                  Member Activity Report
                </h2>
              </div>

              <div className="flex gap-4 mb-4">
                <div className="flex-1 bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Active Members</p>
                  <p className="text-2xl font-bold text-green-600">{members.activeMembers ?? 0}</p>
                </div>

                <div className="flex-1 bg-gray-100 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">Inactive Members</p>
                  <p className="text-2xl font-bold text-gray-600">{members.inactiveMembers ?? 0}</p>
                </div>
              </div>

              <p className="text-[#0A0A0A] mb-2" style={{ ...FONTS.Boldtext }}>
                Top Active Members:
              </p>

              {(members.topMembers || []).length > 0 ? (
                (members.topMembers || []).map((member: any, index: number) => (
                  <div
                    key={index}
                    className="flex justify-between items-center border border-[#0000001A] p-2 mb-2 rounded-lg"
                  >
                    <div>
                      <p className="text-[#0A0A0A]" style={{ ...FONTS.Boldtext }}>
                        {typeof member === 'string' ? member : member.name || 'Unknown'}
                      </p>
                      <p className="text-xs text-gray-400">
                        Total borrowed: {member.totalBorrowed || member.borrowedBooks || 0} books
                      </p>
                    </div>

                    <span className="text-xs bg-gray-200 px-2 py-1 rounded-full">
                      {member.activeBooks || member.currentlyIssued || 0} active
                    </span>
                  </div>
                ))
              ) : !isLoading && memberActivity !== null ? (
                <p className="text-gray-400 italic">No member activity data</p>
              ) : null}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
export default Reports;
