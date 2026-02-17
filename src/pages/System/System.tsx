import clock from "../../assets/clock black.png";

const activityLogs = [
  {
    id: 12,
    title: "Sapiens",
    rack: "02",
    member: "Arun Kumar",
    status: "active",
    dateTime: "27-Jan-2026 05:30 AM",
  },
  {
    id: 12,
    title: "Sapiens",
    rack: "02",
    member: "Arun Kumar",
    status: "active",
    dateTime: "27-Jan-2026 05:30 AM",
  },
  {
    id: 12,
    title: "Sapiens",
    rack: "02",
    member: "Arun Kumar",
    status: "active",
    dateTime: "27-Jan-2026 05:30 AM",
  },
];

const System = () => {
  return (
    <div className="p-4 rounded-md">
      {/* Header with clock icon */}
      <div className="flex items-center gap-2 mb-4">
        <img src={clock} alt="clock" className="w-4 h-4" />
        <h1 className="font-semibold text-lg">Recent Activity Log (History)</h1>
      </div>

      {/* Activity logs container */}
      <div className=" rounded-md space-y-4">
        {activityLogs.map((log, idx) => (
          <div key={idx} className="border-[#ECEEF2] border pb-4 last:pb-0 p-3 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold bg-[#ECEEF2] text-gray-600 rounded-xl px-2 py-0.5 uppercase">
                {log.status}
              </span>
              <span className="text-xs text-gray-600">{log.dateTime}</span>
            </div>
            <p className="text-sm font-semibold">
              Book ID: {log.id} - {log.title}
            </p>
            <p className="text-xs text-gray-700">Rack: {log.rack}</p>
            <p className="text-xs text-gray-700 mt-2">
              <strong>Member:</strong> {log.member}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default System;
