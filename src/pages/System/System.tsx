import  { useEffect, useState, useMemo } from "react";
import { Settings as SettingsIcon, Save, Info, LayoutGrid, Layers, Database, Phone, MapPin, Clock, ShieldAlert, Edit3, X } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { fetchActivityLogs } from "../../features/ActivityLogs/thunks";
import { setPagination } from "../../store/slices/activityLogsSlice";
import { fetchLibraryConfig, updateLibraryConfig } from "../../store/slices/configSlice";
import { fetchLibraryInfo, updateLibraryInfo as updatePublicInfo } from "../../store/slices/contactSlice";
import { fetchSystemSettings, updateSystemSettings } from "../../store/slices/systemSettingsSlice";
import { fetchRacks } from "../../store/slices/racksSlice";
import ListSkeleton from "../../components/shared/ListSkeleton";
import Pagination from "../../components/shared/Pagination";
import toast from "react-hot-toast";
import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import holidayIcon from "../../assets/Systems/holidayIcon.png"

const System = () => {

  const dispatch = useAppDispatch();
  const [activeTab, setActiveTab] = useState<'logs' | 'config' | 'info' | 'settings'>('logs');

  const { logs, isLoading: logsLoading, error: logsError, total, page, limit, totalPages } = useAppSelector((state) => state.activityLogs);

  const { config, isLoading: configLoading } = useAppSelector((state) => state.config);
  const { libraryInfo, isLoading: infoLoading } = useAppSelector((state) => state.contact);
  const { racks } = useAppSelector((state) => state.racks);
  const { settings, isLoading: settingsLoading } = useAppSelector((state) => state.systemSettings);
  
  const [tempConfig, setTempConfig] = useState<any>({ 
    maxRackCapacity: 50, 
    maxShelfCapacity: 10,
    overdueFinePerDay: 10,
    damagedFinePercent: 50,
    lostFinePercent: 100
  });
  const [tempInfo, setTempInfo] = useState<any>({});
  const [isEditingInfo, setIsEditingInfo] = useState(false);

  useEffect(() => {
    if (activeTab === 'logs') {
      const loadLogs = async () => {
        await dispatch(fetchActivityLogs({ page, limit }));
      };
      loadLogs();
    }
  }, [dispatch, page, limit, activeTab]);

  useEffect(() => {
    if (activeTab === 'config') {
      const loadConfig = async () => {
        await Promise.all([
          dispatch(fetchLibraryConfig()),
          dispatch(fetchRacks())
        ]);
      };
      loadConfig();
    }
  }, [dispatch, activeTab]);

  useEffect(() => {
    if (activeTab === 'info') {
      const loadInfo = async () => {
        await dispatch(fetchLibraryInfo());
      };
      loadInfo();
    }
    if (activeTab === 'settings') {
      const loadSettings = async () => {
        await Promise.all([
          dispatch(fetchLibraryConfig()),
          dispatch(fetchSystemSettings())
        ]);
      };
      loadSettings();
    }
  }, [dispatch, activeTab]);

  useEffect(() => {
    if (libraryInfo) {
      setTempInfo(libraryInfo);
    }
  }, [libraryInfo]);

  const storageStats = useMemo(() => {
    let totalBooks = 0;
    let maxBooksInRack = 0;
    let maxBooksInShelf = 0;

    racks.forEach((rack: any) => {
      totalBooks += rack.totalQuantity || 0;
      if ((rack.totalQuantity || 0) > maxBooksInRack) maxBooksInRack = rack.totalQuantity;

      if (rack.shelves) {
        Object.values(rack.shelves).forEach((shelf: any) => {
          if ((shelf.totalQuantity || 0) > maxBooksInShelf) maxBooksInShelf = shelf.totalQuantity;
        });
      }
    });

    return { totalBooks, totalRacks: racks.length, maxBooksInRack, maxBooksInShelf };
  }, [racks]);

  useEffect(() => {
    if (config) {
      setTempConfig({
        maxRackCapacity: config.maxRackCapacity ?? 50,
        maxShelfCapacity: config.maxShelfCapacity ?? 10,
        overdueFinePerDay: config.overdueFinePerDay ?? 10,
        damagedFinePercent: config.damagedFinePercent ?? 50,
        lostFinePercent: config.lostFinePercent ?? 100
      });
    }
  }, [config]);

  const [tempSettings, setTempSettings] = useState<any>({});
  useEffect(() => {
    if (settings) {
      setTempSettings(settings);
    }
  }, [settings]);

  const handlePageChange = (newPage: number) => {
    dispatch(setPagination({ page: newPage, limit }));
  };

  const handleSaveConfig = async () => {
    try {
      const cleanedConfig = {
        maxRackCapacity: tempConfig.maxRackCapacity,
        maxShelfCapacity: tempConfig.maxShelfCapacity,
        overdueFinePerDay: tempConfig.overdueFinePerDay,
        damagedFinePercent: tempConfig.damagedFinePercent,
        lostFinePercent: tempConfig.lostFinePercent
      };
      await dispatch(updateLibraryConfig(cleanedConfig)).unwrap();
      toast.success("Configuration updated successfully");
    } catch (err: any) {
      toast.error(err || "Update failed");
    }
  };

  const formatDisplayTime = (time?: string) => {
    if (!time) return "N/A";

    return dayjs(`2024-01-01 ${time}`).format("h:mm A");
  };

  const isPublicHoliday = tempInfo.holidaysInfo === "Closed on public holidays";

  return (
      <div className="p-4 md:p-8 max-w-6xl mx-auto">
        {/* Header Area */}
        <div className="mb-6 md:mb-8 border-b border-gray-200 pb-4 md:pb-6">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-900">System Management</h1>
          <p className="text-xs md:text-sm text-gray-500 mt-1">Audit logs and global storage configuration</p>
        </div>

        {/* Professional Tabs - Scrollable on mobile */}
        <div className="flex overflow-x-auto no-scrollbar gap-4 md:gap-8 border-b border-gray-200 mb-6 md:mb-8 whitespace-nowrap">
          <button
            onClick={() => setActiveTab('logs')}
            className={`pb-4 px-2 text-xs md:text-sm font-medium transition-colors relative shrink-0 ${activeTab === 'logs' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            Activity History
            {activeTab === 'logs' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
          </button>
          <button
            onClick={() => setActiveTab('config')}
            className={`pb-4 px-2 text-xs md:text-sm font-medium transition-colors relative shrink-0 ${activeTab === 'config' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            Storage Settings
            {activeTab === 'config' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
          </button>
          <button
            onClick={() => setActiveTab('info')}
            className={`pb-4 px-2 text-xs md:text-sm font-medium transition-colors relative shrink-0 ${activeTab === 'info' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            Library Info
            {activeTab === 'info' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`pb-4 px-2 text-xs md:text-sm font-medium transition-colors relative shrink-0 ${activeTab === 'settings' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            Policy Settings
            {activeTab === 'settings' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
          </button>
        </div>

        {activeTab === 'logs' ? (
          <div className="animate-in fade-in duration-500">
            {(logsLoading && logs.length === 0) ? (
              <ListSkeleton count={5} />
            ) : logsError ? (
              <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-100 text-sm">
                Failed to load logs: {logsError}
              </div>
            ) : logs.length === 0 ? (
              <div className="p-12 text-center text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                No activity logs found.
              </div>
            ) : (
              <div className="space-y-3">
                {logs.map((log: any, idx: number) => (
                  <div key={idx} className="bg-white border border-gray-200 p-4 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-blue-200 transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-gray-100 text-gray-600 rounded border border-gray-200">
                          {log.action?.toUpperCase() || "LOG"}
                        </span>
                        <span className="text-[11px] text-gray-400">
                          {log.createdAt ? new Date(log.createdAt).toLocaleString() : 'Just now'}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {log.entityType?.toUpperCase()}: <span className="text-blue-600">{log.entityName || log.entityId}</span>
                      </p>

                      <p className="text-xs text-gray-500 mt-1 line-clamp-2 md:line-clamp-none">
                        {log.details ? (typeof log.details === 'object' ? JSON.stringify(log.details) : log.details) : "No details available"}
                      </p>
                    </div>
                    <div className="text-left md:text-right border-t md:border-t-0 md:border-l border-gray-100 pt-3 md:pt-0 md:pl-6 md:min-w-37.5">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Initiated By</p>
                      <p className="text-xs font-semibold text-gray-700 truncate">{log.adminName || "System"}</p>
                    </div>
                  </div>
                ))}
                <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
                  <p className="text-xs text-gray-500 font-medium text-center md:text-left">
                    Showing <span className="text-gray-900">{((page - 1) * limit) + 1}</span> to <span className="text-gray-900">{Math.min(page * limit, total)}</span> of <span className="text-gray-900">{total}</span> activity logs
                  </p>
                  <div className="w-full md:w-auto flex justify-center">
                    <Pagination
                      currentPage={page}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                      totalEntries={total}
                      limit={limit}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : activeTab === 'config' ? (
          <div className="max-w-4xl animate-in slide-in-from-bottom-2 duration-500">
            {/* Storage Usage Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                    <Database size={22} />
                  </div>
                  <div className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full uppercase">Live</div>
                </div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Books</p>
                <p className="text-3xl font-extrabold text-gray-900">{storageStats.totalBooks}</p>
                <div className="mt-4 h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '70%' }} />
                </div>
              </div>

              <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl">
                    <LayoutGrid size={22} />
                  </div>
                  <div className="text-[10px] font-bold text-purple-500 bg-purple-50 px-2 py-0.5 rounded-full uppercase">Active</div>
                </div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Racks in Use</p>
                <p className="text-3xl font-extrabold text-gray-900">{storageStats.totalRacks}</p>
                <div className="mt-4 h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: '45%' }} />
                </div>
              </div>

              <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all sm:col-span-2 md:col-span-1">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 bg-orange-50 text-orange-600 rounded-xl">
                    <Layers size={22} />
                  </div>
                  {storageStats.maxBooksInRack >= tempConfig.maxRackCapacity * 0.9 && (
                    <div className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full uppercase">Near Full</div>
                  )}
                </div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Peak Occupancy</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-extrabold text-gray-900">{storageStats.maxBooksInRack}</p>
                  <span className="text-xs text-gray-400 font-medium italic">/ {tempConfig.maxRackCapacity}</span>
                </div>
                <div className="mt-4 h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${(storageStats.maxBooksInRack / tempConfig.maxRackCapacity) > 0.9 ? 'bg-red-500' : 'bg-orange-500'
                      }`}
                    style={{ width: `${Math.min((storageStats.maxBooksInRack / tempConfig.maxRackCapacity) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3">
                <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 bg-gray-900 text-white rounded-lg">
                      <SettingsIcon size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">Storage Configuration</h3>
                      <p className="text-xs text-gray-500">Fine-tune your library's capacity limits</p>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="group">
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-bold text-gray-700 group-focus-within:text-blue-600 transition-colors">Max Rack Capacity</label>
                        <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded uppercase">Global Limit</span>
                      </div>
                      <div className="relative">
                        <input
                          type="number"
                          value={tempConfig.maxRackCapacity}
                          onChange={(e) => setTempConfig({ ...tempConfig, maxRackCapacity: parseInt(e.target.value) || 0 })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all pr-16"
                        />
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">Books</div>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-2 ml-1">Maximum number of books each rack can hold.</p>
                    </div>

                    <div className="group">
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-bold text-gray-700 group-focus-within:text-blue-600 transition-colors">Max Shelf Capacity</label>
                        <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded uppercase">Per Row</span>
                      </div>
                      <div className="relative">
                        <input
                          type="number"
                          value={tempConfig.maxShelfCapacity}
                          onChange={(e) => setTempConfig({ ...tempConfig, maxShelfCapacity: parseInt(e.target.value) || 0 })}
                          className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all pr-16"
                        />
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">Books</div>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-2 ml-1">Maximum number of books per individual shelf.</p>
                    </div>

                    <div className="pt-4">
                      <button
                        disabled={configLoading}
                        onClick={handleSaveConfig}
                        className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-300 text-white text-sm font-bold py-4 rounded-2xl transition-all shadow-lg shadow-gray-200 active:scale-[0.98] flex items-center justify-center gap-3"
                      >
                        {configLoading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Save size={18} />
                            Save Configuration
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-100 relative overflow-hidden group">
                  <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    <Info size={120} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="p-1.5 bg-white/20 rounded-lg">
                        <Info size={16} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider">Storage Tip</span>
                    </div>
                    <h4 className="font-bold mb-2">How limits work?</h4>
                    <p className="text-xs text-blue-100 leading-relaxed">
                      Increasing capacity allows more books to be added to existing racks. Reducing it only affects new additions; current racks above the new limit won't be forced to move.
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Storage Overview</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Rack Avg. Fill</span>
                      <span className="font-bold text-gray-900">{storageStats.totalRacks > 0 ? Math.round(storageStats.totalBooks / storageStats.totalRacks) : 0} books</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Shelf Peak</span>
                      <span className="font-bold text-gray-900">{storageStats.maxBooksInShelf} books</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'info' ? (
          <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 px-2">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-100 ring-4 ring-white">
                  <LayoutGrid size={32} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Library Identity</h2>
                  <p className="text-gray-500 font-medium mt-1">Configure your library's public presence and contact details</p>
                </div>
              </div>
              
              {!isEditingInfo ? (
                <button 
                  onClick={() => {
                    setTempInfo(libraryInfo);
                    setIsEditingInfo(true);
                  }}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 transition-all font-bold shadow-lg shadow-gray-200 active:scale-95 cursor-pointer"
                >
                  <Edit3 size={18} />
                  <span>Edit Profile</span>
                </button>
              ) : (
                <div className="flex gap-3">
                  <button 
                    onClick={() => setIsEditingInfo(false)}
                    className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-2xl hover:bg-gray-50 transition-all font-bold cursor-pointer"
                  >
                    <X size={18} />
                    <span>Cancel</span>
                  </button>
                  <button
                  type="button"
                    disabled={infoLoading}
                    onClick={async () => {
                      try {

                        const isDateRequired =
                          tempInfo.holidaysInfo &&
                          tempInfo.holidaysInfo !== "Closed on public holidays";

                        if (!tempInfo.holidaysInfo) {
                          toast.error("Please select the reason for holiday");
                          return;
                        }

                        if (isDateRequired) {
                          if (!tempInfo.holidayFromDate || !tempInfo.holidayToDate) {
                            toast.error("Please select both From Date and To Date");
                            return;
                          }
                        }

                        if (
                          tempInfo.holidayFromDate &&
                          tempInfo.holidayToDate &&
                          dayjs(tempInfo.holidayToDate).isBefore(dayjs(tempInfo.holidayFromDate))
                        ) {
                          toast.error("To Date cannot be before From Date");
                          return;
                        }

                        const today = dayjs().startOf('day');
                          if (
                            tempInfo.holidayFromDate &&
                            tempInfo.holidayToDate
                          ) {
                            const fromDate = dayjs(tempInfo.holidayFromDate).startOf('day');
                            const toDate = dayjs(tempInfo.holidayToDate).startOf('day');
                            if (fromDate.isSame(today) && toDate.isSame(today)) {
                              toast.error("Please select at least next day for holiday");
                              return;
                            }
                          }

                        await dispatch(updatePublicInfo(tempInfo)).unwrap();

                        await dispatch(fetchLibraryInfo());

                        toast.success("Library profile updated");
                        setIsEditingInfo(false);

                      } catch (err: any) {
                        toast.error(err || "Update failed");
                      }
                    }}
                    className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-all font-bold shadow-lg shadow-blue-100 active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    {infoLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Save size={18} />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white border border-gray-100 rounded-4xl shadow-sm overflow-hidden">
              {/* 1. General Section */}
              <div className="p-8 md:p-10 border-b border-gray-50">
                <div className="flex items-center gap-3 mb-8">
                  <MapPin size={18} className="text-blue-600" />
                  <h3 className="font-bold text-gray-900 text-lg">General Information</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-8">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Official Library Name</label>
                      {!isEditingInfo ? (
                        <p className="text-xl font-bold text-gray-900">{tempInfo?.libraryName  ||libraryInfo?.libraryName || "Not Configured"}</p>
                      ) : (
                        <input
                          type="text"
                          value={tempInfo.libraryName || ""}
                          onChange={(e) => setTempInfo({ ...tempInfo, libraryName: e.target.value })}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-gray-900 font-bold focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all"
                          placeholder="Library Name"
                        />
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Physical Location</label>
                      {!isEditingInfo ? (
                        <p className="text-gray-700 font-semibold leading-relaxed text-base">{libraryInfo?.address || "No address specified"}</p>
                      ) : (
                        <textarea
                          value={tempInfo.address || ""}
                          onChange={(e) => setTempInfo({ ...tempInfo, address: e.target.value })}
                          rows={3}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 text-gray-900 font-bold focus:bg-white focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all resize-none"
                          placeholder="Full Address"
                        />
                      )}
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-3xl p-6 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                      <Database size={24} className="text-gray-400" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm">Visibility Status</h4>
                    <p className="text-xs text-gray-500 mt-1">This info is visible to all members and visitors on the public portal.</p>
                  </div>
                </div>
              </div>

              {/* 2. Contact Section */}
              <div className="p-8 md:p-10 border-b border-gray-50 bg-gray-50/20">
                <div className="flex items-center gap-3 mb-5">
                  <Phone size={18} className="text-green-600" />
                  <h3 className="font-bold text-gray-900 text-lg">Contact Channels</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Main Contact Line</label>
                      {!isEditingInfo ? (
                        <p className="text-gray-900 font-bold text-lg">{tempInfo?.phone ||libraryInfo?.phone || "—"}</p>
                      ) : (
                        <input
                          type="text"
                          value={tempInfo.phone || ""}
                          onChange={(e) => setTempInfo({ ...tempInfo, phone: e.target.value })}
                          className="w-full bg-white border border-gray-100 rounded-2xl px-5 py-3.5 text-gray-900 font-bold focus:ring-4 focus:ring-green-500/5 focus:border-green-500 outline-none transition-all shadow-sm"
                        />
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Support Email</label>
                      {!isEditingInfo ? (
                        <p className="text-gray-900 font-bold text-lg">{libraryInfo?.email || "—"}</p>
                      ) : (
                        <input
                          type="email"
                          value={tempInfo.email || ""}
                          onChange={(e) => setTempInfo({ ...tempInfo, email: e.target.value })}
                          className="w-full bg-white border border-gray-100 rounded-2xl px-5 py-3.5 text-gray-900 font-bold focus:ring-4 focus:ring-green-500/5 focus:border-green-500 outline-none transition-all shadow-sm"
                        />
                      )}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Reference Desk</label>
                      {!isEditingInfo ? (
                        <p className="text-gray-900 font-bold text-lg">{libraryInfo?.referencePhone || "—"}</p>
                      ) : (
                        <input
                          type="text"
                          value={tempInfo.referencePhone || ""}
                          onChange={(e) => setTempInfo({ ...tempInfo, referencePhone: e.target.value })}
                          className="w-full bg-white border border-gray-100 rounded-2xl px-5 py-3.5 text-gray-900 font-bold focus:ring-4 focus:ring-green-500/5 focus:border-green-500 outline-none transition-all shadow-sm"
                        />
                      )}
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Membership Queries</label>
                      {!isEditingInfo ? (
                        <p className="text-gray-900 font-bold text-lg">{libraryInfo?.membershipEmail || "—"}</p>
                      ) : (
                        <input
                          type="email"
                          value={tempInfo.membershipEmail || ""}
                          onChange={(e) => setTempInfo({ ...tempInfo, membershipEmail: e.target.value })}
                          className="w-full bg-white border border-gray-100 rounded-2xl px-5 py-3.5 text-gray-900 font-bold focus:ring-4 focus:ring-green-500/5 focus:border-green-500 outline-none transition-all shadow-sm"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Availability Section */}
              <div className="p-8 md:p-10 border-b border-gray-50">
                <div className="flex items-center gap-3 mb-4">
                  <Clock size={18} className="text-orange-600" />
                  <h3 className="font-bold text-gray-900 text-lg">Operating Schedule</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                  <div className="bg-gray-50/50 border border-gray-50 rounded-3xl p-6">
                    <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-3">
                      Weekdays ({libraryInfo?.weekdaysLabel})
                    </label>

                    {!isEditingInfo ? (
                      <p className="text-xl font-bold text-gray-900">
                        {formatDisplayTime(libraryInfo?.weekdaysOpen)} -{" "}
                        {formatDisplayTime(libraryInfo?.weekdaysClose)}
                      </p>
                    ) : (
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <div className="bg-gray-50/50 border border-gray-50 rounded-3xl p-6 space-y-5">

                          <div>
                            <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">
                              Edit Days
                            </label>

                            {!isEditingInfo ? (
                              <p className="text-sm font-semibold text-gray-700">
                                {libraryInfo?.weekdaysLabel}
                              </p>
                            ) : (
                              <input
                                type="text"
                                value={tempInfo.weekdaysLabel || ""}
                                onChange={(e) =>
                                  setTempInfo({
                                    ...tempInfo,
                                    weekdaysLabel: e.target.value,
                                  })
                                }
                                placeholder="e.g Monday - Friday"
                                className="w-full bg-white border border-gray-100 rounded-2xl px-5 py-3 text-gray-900 font-semibold outline-none"
                              />
                            )}
                          </div>

                          <div>
                            <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-3">
                              Operating Time
                            </label>

                            {!isEditingInfo ? (
                              <p className="text-xl font-bold text-gray-900">
                                {formatDisplayTime(tempInfo?.weekdaysOpen || libraryInfo?.weekdaysOpen)}-{" "}
                                {formatDisplayTime(tempInfo?.weekdaysClose || libraryInfo?.weekdaysClose)}
                              </p>
                            ) : (
                              <div className="flex flex-col md:flex-row gap-4">

                                <TimePicker
                                  label="Open Time"
                                  value={
                                    tempInfo.weekdaysOpen
                                      ? dayjs(`2025-01-01T${tempInfo.weekdaysOpen}`)
                                      : null
                                  }
                                  onChange={(value) =>
                                    setTempInfo({
                                      ...tempInfo,
                                      weekdaysOpen: value ? value.format("HH:mm") : "",
                                    })
                                  }
                                  slotProps={{
                                    textField: {
                                      fullWidth: true,
                                    },
                                  }}
                                />

                                <TimePicker
                                  label="Close Time"
                                  value={
                                    tempInfo.weekdaysClose
                                      ? dayjs(`2025-01-01T${tempInfo.weekdaysClose}`)
                                      : null
                                  }
                                  onChange={(value) =>
                                    setTempInfo({
                                      ...tempInfo,
                                      weekdaysClose: value ? value.format("HH:mm") : "",
                                    })
                                  }
                                  slotProps={{
                                    textField: {
                                      fullWidth: true,
                                    },
                                  }}
                                />

                              </div>
                            )}
                          </div>

                        </div>
                      </LocalizationProvider>
                    )}
                  </div>

                  <div className="bg-gray-50/50 border border-gray-50 rounded-3xl p-6">
                    <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-3">
                      Weekend Days ({libraryInfo?.weekendLabel})
                    </label>
 
                    {!isEditingInfo ? (
                      <p className="text-xl font-bold text-gray-900">
                        {formatDisplayTime(libraryInfo?.weekendOpen)} -{" "}
                        {formatDisplayTime(libraryInfo?.weekendClose)}
                      </p>
                    ) : (
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <div className="bg-gray-50/50 border border-gray-50 rounded-3xl p-6 space-y-5">

                          <div>
                            <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">
                              Edit Days
                            </label>

                            {!isEditingInfo ? (
                              <p className="text-sm font-semibold text-gray-700">
                                {libraryInfo?.weekendLabel}
                              </p>
                            ) : (
                              <input
                                type="text"
                                value={tempInfo.weekendLabel || ""}
                                onChange={(e) =>
                                  setTempInfo({
                                    ...tempInfo,
                                    weekendLabel: e.target.value,
                                  })
                                }
                                placeholder="e.g Monday - Friday"
                                className="w-full bg-white border border-gray-100 rounded-2xl px-5 py-3 text-gray-900 font-semibold outline-none"
                              />
                            )}
                          </div>

                          <div>
                            <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-3">
                              Operating Time
                            </label>

                            {!isEditingInfo ? (
                              <p className="text-xl font-bold text-gray-900">
                                {formatDisplayTime(libraryInfo?.weekendOpen)} -{" "}
                                {formatDisplayTime(libraryInfo?.weekendClose)}
                              </p>
                            ) : (
                              <div className="flex flex-col md:flex-row gap-4">

                                <TimePicker
                                  label="Open Time"
                                  value={
                                    tempInfo.weekendOpen
                                      ? dayjs(`2025-01-01T${tempInfo.weekendOpen}`)
                                      : null
                                  }
                                  onChange={(value) =>
                                    setTempInfo({
                                      ...tempInfo,
                                      weekendOpen: value ? value.format("HH:mm") : "",
                                    })
                                  }
                                  slotProps={{
                                    textField: {
                                      fullWidth: true,
                                    },
                                  }}
                                />

                                <TimePicker
                                  label="Close Time"
                                  value={
                                    tempInfo.weekendClose
                                      ? dayjs(`2025-01-01T${tempInfo.weekendClose}`)
                                      : null
                                  }
                                  onChange={(value) =>
                                    setTempInfo({
                                      ...tempInfo,
                                      weekendClose: value ? value.format("HH:mm") : "",
                                    })
                                  }
                                  slotProps={{
                                    textField: {
                                      fullWidth: true,
                                    },
                                  }}
                                />

                              </div>
                            )}
                          </div>

                        </div>
                      </LocalizationProvider>
                    )}
                  </div>
                  
                  {!isEditingInfo ? (
                    <div className="group relative overflow-hidden rounded-3xl bg-linear-to-br from-blue-600 via-indigo-600 to-violet-600 p-px shadow-xl shadow-blue-200 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200">

                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-white/10 blur-3xl" />

                      <div className="relative flex items-center gap-4 rounded-3xl bg-white/10 backdrop-blur-xl px-5 py-4 border border-white/10">

                        <div className="relative shrink-0">
                          <div className="absolute inset-0 rounded-full bg-white/20 animate-ping" />

                          <div className="relative w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center border border-white/20 shadow-inner">
                            <img
                              src={holidayIcon}
                              alt="holidayIcon"
                              className="w-7 h-7 object-contain"
                            />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">

                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />

                            <p className="text-[11px] uppercase tracking-[0.2em] font-black text-blue-100">
                              Holiday Schedule
                            </p>
                          </div>

                          {libraryInfo?.isHolidayActive ? (

                            libraryInfo?.holidaysInfo === "Closed on public holidays" ? (
                              <h3 className="text-white font-bold text-lg leading-snug tracking-tight">
                                {libraryInfo?.holidaysInfo}
                              </h3>
                            ) : (
                              <div>
                                <h3 className="text-white font-bold text-lg leading-snug tracking-tight">
                                  {libraryInfo?.holidaysInfo}
                                </h3>

                                <p className="text-sm text-blue-100 font-medium mt-1">
                                  {dayjs(libraryInfo?.holidayFromDate).isSame(
                                    dayjs(libraryInfo?.holidayToDate),
                                    "day"
                                  ) ? (
                                    dayjs(libraryInfo?.holidayFromDate).format("DD MMM YYYY")
                                  ) : (
                                    <>
                                      {dayjs(libraryInfo?.holidayFromDate).format("DD MMM")} —{" "}
                                      {dayjs(libraryInfo?.holidayToDate).format("DD MMM YYYY")}
                                    </>
                                  )}
                                </p>
                              </div>
                            )    

                          ) : libraryInfo?.holidaysInfo === "Closed on public holidays" ? (

                            <h3 className="text-white font-bold text-lg leading-snug tracking-tight">
                              Closed on public holidays
                            </h3>

                          ) : (

                            <div>
                              <h3 className="text-white font-bold text-lg">
                                No Active Leave
                              </h3>

                              <p className="text-sm text-blue-100 mt-1">
                                Library operating normally
                              </p>
                            </div>

                          )}
                        </div>

                        <div className="hidden md:flex items-center justify-center px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] uppercase tracking-wider font-black text-white backdrop-blur-md">
                          Active
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}

                  {isEditingInfo && (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <div className="mt-6 bg-gray-50 border border-gray-100 rounded-3xl p-6 space-y-5">

                        <div>
                          <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-3">
                            Leave Schedule
                          </label>

                          <select
                            value={tempInfo.holidaysInfo || ""}
                            onChange={(e) => {
                              const value = e.target.value;

                              setTempInfo({
                                ...tempInfo,
                                holidaysInfo: value,
                                isHolidayActive: true,

                                holidayFromDate:
                                  value === "Closed on public holidays"
                                    ? null
                                    : tempInfo.holidayFromDate,

                                holidayToDate:
                                  value === "Closed on public holidays"
                                    ? null
                                    : tempInfo.holidayToDate,
                              });
                            }}
                            className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 text-sm font-semibold text-gray-800 outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 cursor-pointer"
                          >
                            <option value="">Select Leave Reason</option>

                            <option value="Closed on public holidays">
                              Closed on public holidays
                            </option>

                            <option value="Closed for Maintenance">
                              Closed for Maintenance
                            </option>

                            <option value="Closed on Festival holidays">
                              Closed on Festival holidays
                            </option>

                            <option value="Closed on Local holidays">
                              Closed on Local holidays
                            </option>
                          </select>
                        </div>

                        {!isPublicHoliday && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <DatePicker
                              label="From Date"
                              format="DD MMM YYYY"
                              value={
                                tempInfo.holidayFromDate
                                  ? dayjs(tempInfo.holidayFromDate)
                                  : null
                              }

                              minDate={dayjs()}

                              onChange={(value) => {

                                const formattedDate = value
                                  ? dayjs(value).format('YYYY-MM-DD')
                                  : null;

                                let updatedToDate = tempInfo.holidayToDate;

                                if (
                                  updatedToDate &&
                                  value &&
                                  dayjs(updatedToDate).isBefore(value, "day")
                                ) {
                                  updatedToDate = null;

                                  toast.error(
                                    "To Date cleared because it was before From Date"
                                  );
                                }

                                setTempInfo({
                                  ...tempInfo,
                                  holidayFromDate: formattedDate,
                                  holidayToDate: updatedToDate,
                                });
                              }}
                            />

                            <DatePicker
                              label="To Date"
                              format="DD MMM YYYY"
                              value={
                                tempInfo.holidayToDate
                                  ? dayjs(tempInfo.holidayToDate)
                                  : null
                              }

                              minDate={
                                tempInfo.holidayFromDate
                                  ? dayjs(tempInfo.holidayFromDate)
                                  : undefined
                              }

                              onChange={(value) => {

                                if (
                                  value &&
                                  tempInfo.holidayFromDate &&
                                  value.isBefore(dayjs(tempInfo.holidayFromDate), "day")
                                ) {
                                  toast.error(
                                    "To Date cannot be before From Date"
                                  );
                                  return;
                                }

                                setTempInfo({
                                  ...tempInfo,
                                  holidayToDate: value
                                    ? value.toISOString()
                                    : null,
                                });
                              }}
                            />
                          </div>
                        )}
                      </div>
                    </LocalizationProvider>
                  )}
                </div>
              </div>


              {/* 4. Policy Section */}
              <div className="p-8 md:p-10 bg-gray-900 text-white">
                <div className="flex items-center gap-3 mb-8">
                  <ShieldAlert size={18} className="text-blue-400" />
                  <h3 className="font-bold text-lg">Terms & Privacy Policies</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-black text-gray-500 block mb-3">Privacy Statement</label>
                    {!isEditingInfo ? (
                      <p className="text-sm text-gray-400 font-medium leading-relaxed line-clamp-4">{libraryInfo?.privacyPolicy || "No privacy policy defined for this library."}</p>
                    ) : (
                      <textarea
                        value={tempInfo.privacyPolicy || ""}
                        onChange={(e) => setTempInfo({ ...tempInfo, privacyPolicy: e.target.value })}
                        rows={5}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-medium focus:bg-white/10 focus:border-blue-400 outline-none transition-all resize-none text-sm"
                      />
                    )}
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-black text-gray-500 block mb-3">Terms of Usage</label>
                    {!isEditingInfo ? (
                      <p className="text-sm text-gray-400 font-medium leading-relaxed line-clamp-4">{libraryInfo?.termsOfService || "No terms of service defined for this library."}</p>
                    ) : (
                      <textarea
                        value={tempInfo.termsOfService || ""}
                        onChange={(e) => setTempInfo({ ...tempInfo, termsOfService: e.target.value })}
                        rows={5}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white font-medium focus:bg-white/10 focus:border-blue-400 outline-none transition-all resize-none text-sm"
                      />
                    )}
                  </div>
                </div>
            </div>
          </div>
        </div>
        ) : activeTab === 'settings' ? (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Fine Settings */}
              <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                    <ShieldAlert size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Fine Policies</h3>
                    <p className="text-xs text-gray-500">Configure penalty amounts</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Overdue Fine (Per Day)</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={tempConfig.overdueFinePerDay}
                        onChange={(e) => setTempConfig({ ...tempConfig, overdueFinePerDay: parseInt(e.target.value) || 0 })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all"
                      />
                      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">₹</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Damaged Book Fine (%)</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={tempConfig.damagedFinePercent}
                        onChange={(e) => setTempConfig({ ...tempConfig, damagedFinePercent: parseInt(e.target.value) || 0 })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all"
                      />
                      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">% of Price</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Lost Book Fine (%)</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={tempConfig.lostFinePercent}
                        onChange={(e) => setTempConfig({ ...tempConfig, lostFinePercent: parseInt(e.target.value) || 0 })}
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all"
                      />
                      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">% of Price</span>
                    </div>
                  </div>

                  <button
                    onClick={handleSaveConfig}
                    className="w-full bg-gray-900 text-white font-bold py-3 rounded-2xl hover:bg-black transition-all flex items-center justify-center gap-2 mt-4"
                  >
                    <Save size={16} /> Save Fines
                  </button>
                </div>
              </div>

              {/* Attendance Settings */}
              <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Attendance Policies</h3>
                    <p className="text-xs text-gray-500">Staff shift & rules</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Shift Start</label>
                      <input
                        type="text"
                        value={tempSettings.shiftStartTime || ""}
                        onChange={(e) => setTempSettings({ ...tempSettings, shiftStartTime: e.target.value })}
                        placeholder="09:00 AM"
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-bold outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Shift End</label>
                      <input
                        type="text"
                        value={tempSettings.shiftEndTime || ""}
                        onChange={(e) => setTempSettings({ ...tempSettings, shiftEndTime: e.target.value })}
                        placeholder="06:00 PM"
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-bold outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-black text-gray-400 block mb-2">Grace Period (Mins)</label>
                    <input
                      type="number"
                      value={tempSettings.gracePeriod || 0}
                      onChange={(e) => setTempSettings({ ...tempSettings, gracePeriod: parseInt(e.target.value) || 0 })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-bold outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <div>
                      <p className="text-sm font-bold text-gray-700">Auto Absent</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Run daily at 11 PM</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={tempSettings.autoAbsentEnabled || false}
                        onChange={(e) => setTempSettings({ ...tempSettings, autoAbsentEnabled: e.target.checked })}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <button
                    disabled={settingsLoading}
                    onClick={async () => {
                      try {
                        const cleanedSettings = {
                          shiftStartTime: tempSettings.shiftStartTime,
                          shiftEndTime: tempSettings.shiftEndTime,
                          gracePeriod: tempSettings.gracePeriod,
                          autoAbsentEnabled: tempSettings.autoAbsentEnabled
                        };
                        await dispatch(updateSystemSettings(cleanedSettings)).unwrap();
                        toast.success("Attendance settings updated");
                      } catch (err: any) {
                        toast.error(err || "Update failed");
                      }
                    }}
                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2 mt-4"
                  >
                    <Save size={16} /> {settingsLoading ? "Saving..." : "Save Policies"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    );
};

export default System;
