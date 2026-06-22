import { useState } from "react";
import { 
  BarChart3, 
  Users, 
  BookOpen, 
  CreditCard, 
  ClipboardList, 
  LayoutDashboard,
  Activity,
  Star
} from "lucide-react";
import ReportFilters from "../../components/Reports/ReportFilters";
import ReportOverview from "../../components/Reports/ReportOverview";
import StaffPerformanceReport from "../../components/Reports/StaffPerformanceReport";
import BookPerformanceReport from "../../components/Reports/BookPerformanceReport";
import MemberPerformanceReport from "../../components/Reports/MemberPerformanceReport";
import PaymentReport from "../../components/Reports/PaymentReport";
import RequestReport from "../../components/Reports/RequestReport";
import BookReviewReport from "../../components/Reports/BookReviewReport";

const Reports = () => {
  const [activeTab, setActiveTab] = useState("overview");
<<<<<<< HEAD
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [endDate, setEndDate] = useState<Date | null>(new Date());
  const [filterType, setFilterType] = useState<'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom'>('daily');
=======
  const [startDate, setStartDate] = useState<Date | null>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d;
  });
  const [endDate, setEndDate] = useState<Date | null>(new Date());
  const [filterType, setFilterType] = useState<'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom'>('monthly');
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798

  const handleDateChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  const handleFilterTypeChange = (type: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom') => {
    setFilterType(type);
    const today = new Date();
    let start = new Date();
    if (type === 'daily') {
      start = new Date();
    } else if (type === 'weekly') {
      start.setDate(today.getDate() - 7);
    } else if (type === 'monthly') {
      start.setDate(today.getDate() - 30);
    } else if (type === 'yearly') {
      start.setDate(today.getDate() - 365);
    }

    if (type !== 'custom') {
      setStartDate(start);
      setEndDate(today);
    }
  };

  const tabs = [
    { id: "overview", label: "System Overview", icon: LayoutDashboard, color: "text-blue-600", bg: "bg-blue-50" },
    { id: "staff", label: "Staff Performance", icon: Users, color: "text-emerald-600", bg: "bg-emerald-50" },
    { id: "books", label: "Inventory Analysis", icon: BookOpen, color: "text-indigo-600", bg: "bg-indigo-50" },
    { id: "members", label: "Member Engagement", icon: BarChart3, color: "text-purple-600", bg: "bg-purple-50" },
    { id: "payments", label: "Financial Reports", icon: CreditCard, color: "text-amber-600", bg: "bg-amber-50" },
    { id: "requests", label: "Requests & Trends", icon: ClipboardList, color: "text-rose-600", bg: "bg-rose-50" },
    { id: "reviews", label: "Book Reviews", icon: Star, color: "text-yellow-600", bg: "bg-yellow-50" },
  ];

  const renderActiveReport = () => {
    const reportProps = { filterType, startDate, endDate };

    switch (activeTab) {
      case "staff":
        return <StaffPerformanceReport {...reportProps} />;
      case "books":
        return <BookPerformanceReport {...reportProps} />;
      case "members":
        return <MemberPerformanceReport {...reportProps} />;
      case "payments":
        return <PaymentReport {...reportProps} />;
      case "requests":
        return <RequestReport {...reportProps} />;
      case "reviews":
        return <BookReviewReport {...reportProps} />;
      case "overview":
      default:
        return <ReportOverview {...reportProps} />;
    }
  };

  return (
    <div className="p-8 min-h-screen bg-[#F8FAFC]">
      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-1">Administrative Analytics</h1>
          <div className="flex items-center gap-2 text-gray-500 font-medium">
             <Activity className="w-4 h-4 text-emerald-500" />
             <span>Real-time library insights and performance metrics</span>
          </div>
        </div>
      </div>

      <ReportFilters 
        startDate={startDate} 
        endDate={endDate} 
        onDateChange={handleDateChange}
        filterType={filterType}
        onFilterTypeChange={handleFilterTypeChange}
      />

      {/* Modern Segmented Navigation */}
      <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-1 mb-8 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                isActive
                  ? `${tab.bg} ${tab.color} shadow-sm ring-1 ring-inset ring-current/5`
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`}
            >
              <tab.icon className={`w-4 h-4 ${isActive ? tab.color : 'text-gray-400'}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Reporting Canvas */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {renderActiveReport()}
      </div>
    </div>
  );
};

export default Reports;

