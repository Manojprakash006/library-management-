import {
  Search,
  Bell,
  Settings,
  Users,
  BookOpen,
  AlertTriangle,
  ClipboardCheck,
  TrendingUp,
  UserCheck,
  Send,
} from "lucide-react";

const Reports = () => {
  const stats = [
    {
      title: "Issued Books",
      value: "1,284",
      icon: BookOpen,
      color: "from-indigo-500 to-indigo-700",
    },
    {
      title: "Lost Books",
      value: "32",
      icon: AlertTriangle,
      color: "from-red-500 to-red-700",
    },
    {
      title: "Damaged Books",
      value: "18",
      icon: ClipboardCheck,
      color: "from-orange-400 to-orange-600",
    },
    {
      title: "Total Staff",
      value: "46",
      icon: Users,
      color: "from-emerald-500 to-emerald-700",
    },
  ];

  const staffPerformance = [
    {
      name: "John Mathew",
      role: "Librarian",
      attendance: "98%",
      issued: 320,
      fines: "₹12,400",
      performance: "Excellent",
    },
    {
      name: "Sarah Wilson",
      role: "Assistant",
      attendance: "92%",
      issued: 210,
      fines: "₹7,200",
      performance: "Good",
    },
    {
      name: "David Lee",
      role: "Manager",
      attendance: "88%",
      issued: 170,
      fines: "₹4,500",
      performance: "Average",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FB] p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-4xl font-extrabold text-[#202047]">
            Library Reports
          </h1>

          <p className="text-gray-500 mt-2">
            Complete analytics & management overview
          </p>
        </div>

        <div className="flex items-center gap-4">

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-4 h-4 w-4 text-gray-400" />

            <input
              type="text"
              placeholder="Search..."
              className="w-[280px] bg-white rounded-full py-3 pl-11 pr-4 outline-none shadow-sm"
            />
          </div>

          {/* Icons */}
          <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm cursor-pointer">
            <Settings className="h-5 w-5 text-gray-500" />
          </div>

          <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm relative cursor-pointer">
            <Bell className="h-5 w-5 text-gray-500" />

            <span className="absolute top-3 right-3 h-2 w-2 bg-red-500 rounded-full"></span>
          </div>

          {/* Profile */}
          <img
            src="https://i.pravatar.cc/100"
            alt=""
            className="h-12 w-12 rounded-full object-cover"
          />
        </div>
      </div>

      {/* TOP STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className={`bg-gradient-to-r ${item.color} rounded-[28px] p-6 text-white shadow-lg`}
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-white/80 text-sm">
                    {item.title}
                  </p>

                  <h2 className="text-4xl font-extrabold mt-3">
                    {item.value}
                  </h2>
                </div>

                <div className="h-16 w-16 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Icon className="h-8 w-8" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-12 gap-6">

        {/* LEFT */}
        <div className="col-span-12 xl:col-span-8 space-y-6">

          {/* ATTENDANCE */}
          <div className="bg-white rounded-[30px] p-6 shadow-sm">

            <div className="flex items-center justify-between mb-8">

              <div>
                <h2 className="text-2xl font-bold text-[#202047]">
                  Staff Attendance
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  Monthly & yearly attendance overview
                </p>
              </div>

              <div className="flex gap-3">
                <button className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-xl text-sm font-semibold">
                  Monthly
                </button>

                <button className="bg-[#F5F7FB] text-gray-600 px-4 py-2 rounded-xl text-sm font-semibold">
                  Yearly
                </button>
              </div>
            </div>

            {/* Fake Chart */}
            <div className="flex items-end justify-between h-[280px]">

              {[220, 260, 200, 300, 250, 340, 290, 320, 210, 280].map(
                (height, index) => (
                  <div
                    key={index}
                    className="w-10 bg-gradient-to-t from-indigo-600 to-cyan-400 rounded-t-2xl"
                    style={{ height: `${height}px` }}
                  ></div>
                )
              )}
            </div>
          </div>

          {/* STAFF PERFORMANCE TABLE */}
          <div className="bg-white rounded-[30px] shadow-sm overflow-hidden">

            <div className="p-6 border-b border-gray-100">

              <h2 className="text-2xl font-bold text-[#202047]">
                Staff Performance
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Track performance, issued books & fines
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full">

                <thead className="bg-[#F9FAFB] text-left">
                  <tr className="text-gray-500 text-sm uppercase">

                    <th className="px-6 py-5">Staff</th>
                    <th className="px-6 py-5">Attendance</th>
                    <th className="px-6 py-5">Issued Books</th>
                    <th className="px-6 py-5">Fine Collection</th>
                    <th className="px-6 py-5">Performance</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">

                  {staffPerformance.map((staff, index) => (
                    <tr
                      key={index}
                      className="hover:bg-[#F9FAFB] transition-all"
                    >

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">

                          <img
                            src={`https://i.pravatar.cc/100?img=${index + 10}`}
                            alt=""
                            className="h-12 w-12 rounded-full object-cover"
                          />

                          <div>
                            <h3 className="font-bold text-[#202047]">
                              {staff.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                              {staff.role}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5 font-semibold text-indigo-600">
                        {staff.attendance}
                      </td>

                      <td className="px-6 py-5">
                        {staff.issued}
                      </td>

                      <td className="px-6 py-5 text-green-600 font-semibold">
                        {staff.fines}
                      </td>

                      <td className="px-6 py-5">

                        <span className="bg-green-100 text-green-600 px-4 py-1 rounded-full text-xs font-semibold">
                          {staff.performance}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-12 xl:col-span-4 space-y-6">

          {/* RECENT ACTIVITY */}
          <div className="bg-white rounded-[30px] p-6 shadow-sm">

            <h2 className="text-2xl font-bold text-[#202047] mb-6">
              Recent Activity
            </h2>

            <div className="space-y-5">

              {[
                {
                  title: "Book Returned",
                  desc: "Atomic Habits returned",
                  color: "bg-green-100",
                  icon: BookOpen,
                },
                {
                  title: "Book Lost",
                  desc: "The Alchemist reported lost",
                  color: "bg-red-100",
                  icon: AlertTriangle,
                },
                {
                  title: "New Staff Joined",
                  desc: "Emma joined library",
                  color: "bg-indigo-100",
                  icon: Users,
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-4"
                  >
                    <div
                      className={`h-14 w-14 rounded-2xl ${item.color} flex items-center justify-center`}
                    >
                      <Icon className="h-6 w-6 text-[#202047]" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#202047]">
                        {item.title}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* LIBRARY PERFORMANCE */}
          <div className="bg-white rounded-[30px] p-6 shadow-sm">

            <h2 className="text-2xl font-bold text-[#202047] mb-8">
              Library Performance
            </h2>

            <div className="space-y-6">

              {[
                {
                  label: "Book Issue Rate",
                  value: "84%",
                  color: "bg-indigo-500",
                },
                {
                  label: "Fine Recovery",
                  value: "68%",
                  color: "bg-green-500",
                },
                {
                  label: "Attendance",
                  value: "91%",
                  color: "bg-pink-500",
                },
                {
                  label: "Inventory Health",
                  value: "74%",
                  color: "bg-orange-500",
                },
              ].map((item, index) => (
                <div key={index}>

                  <div className="flex justify-between mb-2">
                    <p className="text-sm font-medium text-[#202047]">
                      {item.label}
                    </p>

                    <p className="text-sm font-semibold text-gray-600">
                      {item.value}
                    </p>
                  </div>

                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`${item.color} h-full rounded-full`}
                      style={{ width: item.value }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* QUICK ACTION */}
          <div className="bg-gradient-to-r from-[#4F46E5] to-[#6D28D9] rounded-[30px] p-6 text-white shadow-lg">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="text-2xl font-bold">
                  Quick Actions
                </h2>

                <p className="text-white/80 mt-2 text-sm">
                  Manage library instantly
                </p>
              </div>

              <div className="h-16 w-16 rounded-2xl bg-white/20 flex items-center justify-center">
                <TrendingUp className="h-8 w-8" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">

              <button className="bg-white/20 hover:bg-white/30 transition-all rounded-2xl py-4 font-semibold">
                Add Book
              </button>

              <button className="bg-white/20 hover:bg-white/30 transition-all rounded-2xl py-4 font-semibold">
                Add Staff
              </button>

              <button className="bg-white/20 hover:bg-white/30 transition-all rounded-2xl py-4 font-semibold">
                Issue Book
              </button>

              <button className="bg-white/20 hover:bg-white/30 transition-all rounded-2xl py-4 font-semibold">
                Reports
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;