import React, { useEffect, useRef, useState, useMemo } from "react";
import { History, Settings as SettingsIcon, Save, Info, LayoutGrid, Layers, Database } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { fetchActivityLogs } from "../../features/ActivityLogs/thunks";
import { setPagination } from "../../store/slices/activityLogsSlice";
import { fetchLibraryConfig, updateLibraryConfig } from "../../store/slices/configSlice";
import { fetchLibraryInfo, updateLibraryInfo as updatePublicInfo } from "../../store/slices/contactSlice";
import { fetchRacks } from "../../store/slices/racksSlice";
import ListSkeleton from "../../components/shared/ListSkeleton";
import Pagination from "../../components/shared/Pagination";
import toast from "react-hot-toast";

const System = () => {
  const dispatch = useAppDispatch();
  const [activeTab, setActiveTab] = useState<'logs' | 'config' | 'info'>('logs');

  const { logs, isLoading: logsLoading, error: logsError, total, page, limit, totalPages } = useAppSelector((state) => state.activityLogs);
  const [hasFetchedLogs, setHasFetchedLogs] = useState(false);

  const { config, isLoading: configLoading } = useAppSelector((state) => state.config);
  const { libraryInfo, isLoading: infoLoading } = useAppSelector((state) => state.contact);
  const { racks, isLoading: racksLoading } = useAppSelector((state) => state.racks);
  const [hasFetchedConfig, setHasFetchedConfig] = useState(false);
  const [hasFetchedInfo, setHasFetchedInfo] = useState(false);
  const [tempConfig, setTempConfig] = useState({ maxRackCapacity: 50, maxShelfCapacity: 10 });
  const [tempInfo, setTempInfo] = useState<any>({});

  useEffect(() => {
    if (activeTab === 'logs') {
      const loadLogs = async () => {
        await dispatch(fetchActivityLogs({ page, limit }));
        setHasFetchedLogs(true);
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
        setHasFetchedConfig(true);
      };
      loadConfig();
    }
  }, [dispatch, activeTab]);

  useEffect(() => {
    if (activeTab === 'info') {
      const loadInfo = async () => {
        await dispatch(fetchLibraryInfo());
        setHasFetchedInfo(true);
      };
      loadInfo();
    }
  }, [dispatch, activeTab]);

  useEffect(() => {
    if (libraryInfo) {
      setTempInfo(libraryInfo);
    }
  }, [libraryInfo]);

  // Calculate usage stats
  const storageStats = useMemo(() => {
    let totalBooks = 0;
    let maxBooksInRack = 0;
    let maxBooksInShelf = 0;

    racks.forEach(rack => {
      totalBooks += rack.totalQuantity || 0;
      if ((rack.totalQuantity || 0) > maxBooksInRack) maxBooksInRack = rack.totalQuantity;

      if (rack.shelves) {
        Object.values(rack.shelves).forEach(shelf => {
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
        maxShelfCapacity: config.maxShelfCapacity ?? 10
      });
    }
  }, [config]);

  const handlePageChange = (newPage: number) => {
    dispatch(setPagination({ page: newPage, limit }));
  };

  const handleSaveConfig = async () => {
    try {
      await dispatch(updateLibraryConfig(tempConfig)).unwrap();
      toast.success("Configuration updated successfully");
    } catch (err: any) {
      toast.error(err || "Update failed");
    }
  };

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
                  <div className="text-left md:text-right border-t md:border-t-0 md:border-l border-gray-100 pt-3 md:pt-0 md:pl-6 md:min-w-[150px]">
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
      ) : (
        <div className="max-w-4xl animate-in slide-in-from-bottom-2 duration-500">
          <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-blue-600 text-white rounded-lg">
                <Info size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Library Contact Information</h3>
                <p className="text-xs text-gray-500">This information will be displayed on the public Contact Us page</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4 md:col-span-2">
                <label className="text-sm font-bold text-gray-700">Library Name</label>
                <input
                  type="text"
                  value={tempInfo.libraryName || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, libraryName: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-4 md:col-span-2">
                <label className="text-sm font-bold text-gray-700">Address</label>
                <textarea
                  value={tempInfo.address || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, address: e.target.value })}
                  rows={2}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all resize-none"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700">Phone (Main)</label>
                <input
                  type="text"
                  value={tempInfo.phone || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, phone: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700">Phone (Reference)</label>
                <input
                  type="text"
                  value={tempInfo.referencePhone || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, referencePhone: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700">Email (General)</label>
                <input
                  type="email"
                  value={tempInfo.email || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, email: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700">Email (Membership)</label>
                <input
                  type="email"
                  value={tempInfo.membershipEmail || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, membershipEmail: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700">Weekday Hours</label>
                <input
                  type="text"
                  value={tempInfo.weekdaysHours || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, weekdaysHours: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700">Weekend Hours</label>
                <input
                  type="text"
                  value={tempInfo.weekendHours || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, weekendHours: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-4 md:col-span-2">
                <label className="text-sm font-bold text-gray-700">Privacy Policy</label>
                <textarea
                  value={tempInfo.privacyPolicy || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, privacyPolicy: e.target.value })}
                  rows={4}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                  placeholder="Enter library privacy policy..."
                />
              </div>

              <div className="space-y-4 md:col-span-2">
                <label className="text-sm font-bold text-gray-700">Terms of Service</label>
                <textarea
                  value={tempInfo.termsOfService || ""}
                  onChange={(e) => setTempInfo({ ...tempInfo, termsOfService: e.target.value })}
                  rows={4}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-sm font-semibold focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                  placeholder="Enter library terms and conditions..."
                />
              </div>

              <div className="md:col-span-2 pt-6">
                <button
                  disabled={infoLoading}
                  onClick={async () => {
                    try {
                      await dispatch(updatePublicInfo(tempInfo)).unwrap();
                      toast.success("Library info updated successfully");
                    } catch (err: any) {
                      toast.error(err || "Update failed");
                    }
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white text-sm font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-3"
                >
                  {infoLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save size={18} />
                      Update Public Info
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default System;
