import { useEffect } from "react";
import clock from "../../assets/clock black.png";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { fetchActivityLogs } from "../../features/ActivityLogs/thunks";
import Loader from "../../components/shared/Loader";

const System = () => {
  const dispatch = useAppDispatch();
  const { logs, isLoading, error } = useAppSelector((state) => state.activityLogs);

  useEffect(() => {
    dispatch(fetchActivityLogs());
  }, [dispatch]);

  return (
    <div className="p-4 rounded-md">
      {/* Header with clock icon */}
      <div className="flex items-center gap-2 mb-4">
        <img src={clock} alt="clock" className="w-4 h-4" />
        <h1 className="font-semibold text-lg">Recent Activity Log (History)</h1>
      </div>

      {isLoading ? (
        <Loader text="Loading activity logs..." className="min-h-[200px]" />
      ) : error ? (
        <div className="text-center text-sm text-red-500 py-10">Error loading activity logs: {error}</div>
      ) : logs && logs.length === 0 ? (
        <div className="text-center text-sm text-gray-500 py-10">No activity logs found.</div>
      ) : logs ? (
        <div className=" rounded-md space-y-4">
          {logs.map((log: any, idx: number) => (
            <div key={idx} className="border-[#ECEEF2] border pb-4 last:pb-0 p-3 rounded-xl">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold bg-[#ECEEF2] text-gray-600 rounded-xl px-2 py-0.5 uppercase">
                  {log.action || log.status || "ACTION"}
                </span>
                <span className="text-xs text-gray-600">
                  {log.createdAt ? new Date(log.createdAt).toLocaleString() : log.dateTime}
                </span>
              </div>
              <p className="text-sm font-semibold">
                {log.entityType ? log.entityType.toUpperCase() : "Details"}: {log.entityId || log.title || "N/A"}
              </p>
              <p className="text-xs text-gray-700 mt-2">
                <strong>Details:</strong>{" "}
                {log.details 
                  ? (typeof log.details === 'object' ? JSON.stringify(log.details) : log.details)
                  : `Book ID: ${log.id} - Rack: ${log.rack}`}
              </p>
              <p className="text-xs text-gray-700 mt-1">
                <strong>Admin:</strong> {log.adminId?.name || log.details?.email || (typeof log.adminId === 'string' ? log.adminId : null) || log.member || "Unknown"}
              </p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default System;

