import date from "../../assets/dateblack.png";
import overdue from "../../assets/overdueblack.png";
import location from "../../assets/locationblack.png";
import users from "../../assets/usersblack.png";
import { FONTS } from "../../uiconstants/constants";

const Reports = () => {
  return (
    <div className="p-6  min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">  
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <img src={date} alt="" className="w-5 h-5" />
            <h2 className="font-semibold text-gray-700">
              Daily Issue & Return Report
            </h2>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-[#1C398E] font-medium" style={{...FONTS.Boldtext}}>
              Today's Activity - 24-Jan-2026
            </p>

            <div className="flex justify-between mt-3">
              <div>
                <p className="text-xs text-gray-500">Books Issued</p>
                <p className="text-lg font-bold text-blue-700">0</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Books Returned</p>
                <p className="text-lg font-bold text-green-600">1</p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm font-medium text-[#0A0A0A]" style={{...FONTS.Boldtext}}>
            Books Issued Today:
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <img src={overdue} alt="" className="w-5 h-5" />
            <h2 className="font-semibold text-gray-700">Overdue Report</h2>
          </div>

          <div className="bg-red-50 rounded-lg p-4">
            <p className="text-sm text-[#82181A]" style={{...FONTS.Boldtext}}>
              Overdue Status
            </p>
            <p className="text-2xl font-bold text-red-600 mt-2">0</p>
            <p className="text-sm text-red-500">Books Overdue</p>
          </div>

          <p className="mt-4 text-sm text-[#0A0A0A]" style={{...FONTS.Boldtext}}>
            No overdue books:
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <img src={location} alt="" className="w-5 h-5" />
            <h2 className="font-semibold text-gray-700">
              Rack-wise Inventory Report
            </h2>
          </div>

          {["Rack 01", "Rack 02", "Rack 03"].map((rack, index) => (
            <div
              key={index}
              className="border border-[#0000001A] rounded-lg p-4 mb-4 last:mb-0"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-[#0A0A0A]" style={{...FONTS.Boldtext}}>{rack}</p>
                  <p className="text-xs text-gray-400">Main Hall</p>
                </div>

                <span className="text-xs bg-black text-white px-2 py-1 rounded-full">
                  4% Full
                </span>
              </div>

              <div className="flex gap-30 mt-3 text-sm"style={{...FONTS.Boldtext}}>
                <p>
                  Total <p className="font-semibold">2</p>
                </p>
                <p className="text-green-600"style={{...FONTS.Boldtext}}>
                  Available <p className="font-semibold">2</p>
                </p>
                <p className="text-red-500"style={{...FONTS.Boldtext}}>
                  Issued <p className="font-semibold">0</p>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <img src={users} alt="" className="w-5 h-5" />
            <h2 className="font-semibold text-gray-700">
              Member Activity Report
            </h2>
          </div>

          <div className="flex gap-4 mb-4">
            <div className="flex-1 bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Active Members</p>
              <p className="text-2xl font-bold text-green-600">102</p>
            </div>

            <div className="flex-1 bg-gray-100 p-4 rounded-lg">
              <p className="text-sm text-gray-600">Inactive Members</p>
              <p className="text-2xl font-bold text-gray-600">5</p>
            </div>
          </div>

          <p className= "text-[#0A0A0A] mb-2"style={{...FONTS.Boldtext}}>
            Top Active Members:
          </p>

          {["Arun Kumar", "Priya Sharma", "Rajesh Verma"].map(
            (member, index) => (
              <div
                key={index}
                className="flex justify-between items-center border border-[#0000001A] p-2 mb-2 rounded-lg"
              >
                <div>
                  <p className="text-[#0A0A0A]" style={{...FONTS.Boldtext}}>
                    {member}
                  </p>
                  <p className="text-xs text-gray-400">
                    Total borrowed: 1 books
                  </p>
                </div>

                <span className="text-xs bg-gray-200 px-2 py-1 rounded-full">
                  0 active
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
