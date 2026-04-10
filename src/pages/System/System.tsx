import { useEffect, useRef } from "react";
import clock from "../../assets/clock black.png";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { fetchActivityLogs } from "../../features/ActivityLogs/thunks";
import { setPagination } from "../../store/slices/activityLogsSlice";
import Loader from "../../components/shared/Loader";
import Pagination from "../../components/shared/Pagination";

const System = () => {
  const dispatch = useAppDispatch();
  const { logs, isLoading, error, total, page, limit, totalPages } = useAppSelector((state) => state.activityLogs);
  const lastFetchRef = useRef<{page:number, limit:number}>({page: 0, limit: 0});

  useEffect(() => {
    const lastFetch = lastFetchRef.current;
    if (lastFetch.page !== page || lastFetch.limit !== limit) {
      dispatch(fetchActivityLogs({ page, limit }));
      lastFetchRef.current = { page, limit };
    }
  }, [dispatch, page, limit]);

  const handlePageChange = (newPage: number) => {
    dispatch(setPagination({ page: newPage, limit }));
  };

  return (
    <div className="p-4 rounded-md">
      {/* Header with clock icon */}
      <div className="flex items-center gap-2 mb-4 text-[#2B3674]" style={{ fontFamily: 'DM Sans, sans-serif' }}>
        <img src={clock} alt="clock" className="w-4 h-4" />
        <h1 className="font-bold text-lg">Recent Activity Log (History)</h1>
      </div>

      {isLoading ? (
        <Loader text="Loading activity logs..." className="min-h-[200px]" />
      ) : error ? (
        <div className="text-center text-sm text-red-500 py-10">Error loading activity logs: {error}</div>
      ) : logs && logs.length === 0 ? (
        <div className="text-center text-sm text-gray-500 py-10">No activity logs found.</div>
      ) : logs ? (
        <>
          <div className=" rounded-md space-y-4 mb-6">
            {logs.map((log: any, idx: number) => (
              <div key={idx} className="border-[#ECEEF2] border pb-4 last:pb-0 p-3 rounded-xl hover:bg-gray-50 transition-colors shadow-sm bg-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold bg-[#F4F7FE] text-[#4318FF] rounded-xl px-2.5 py-1 uppercase">
                    {log.action || log.status || "ACTION"}
                  </span>
                  <span className="text-xs text-[#A3AED0]">
                    {log.createdAt ? new Date(log.createdAt).toLocaleString() : log.dateTime}
                  </span>
                </div>
                <p className="text-sm font-bold text-[#2B3674] mt-1">
                  {log.entityType ? log.entityType.toUpperCase() : "Details"}: {log.entityId || log.title || "N/A"}
                </p>
                <p className="text-xs text-[#707EAE] mt-2 leading-relaxed">
                  <strong>Details:</strong>{" "}
                  {log.details 
                    ? (typeof log.details === 'object' ? JSON.stringify(log.details) : log.details)
                    : `Book ID: ${log.id} - Rack: ${log.rack}`}
                </p>
                <p className="text-xs text-[#707EAE] mt-1 italic">
                  <strong>Admin:</strong> {log.adminId?.name || log.details?.email || (typeof log.adminId === 'string' ? log.adminId : null) || log.member || "Unknown"}
                </p>
              </div>
            ))}
          </div>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            totalEntries={total}
            limit={limit}
          />
        </>
      ) : null}
    </div>
  );
};

export default System;

