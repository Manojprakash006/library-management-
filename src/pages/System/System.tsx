import React, { useEffect, useRef, useState, useMemo } from "react";
import { History, Settings as SettingsIcon, Save, Info, LayoutGrid, Layers, Database } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { fetchActivityLogs } from "../../features/ActivityLogs/thunks";
import { setPagination } from "../../store/slices/activityLogsSlice";
import { fetchLibraryConfig, updateLibraryConfig } from "../../store/slices/configSlice";
import { fetchRacks } from "../../store/slices/racksSlice";
import ListSkeleton from "../../components/shared/ListSkeleton";
import Pagination from "../../components/shared/Pagination";
import toast from "react-hot-toast";

const System = () => {
  const dispatch = useAppDispatch();
  const [activeTab, setActiveTab] = useState<'logs' | 'config'>('logs');
  
  const { logs, isLoading: logsLoading, error: logsError, total, page, limit, totalPages } = useAppSelector((state) => state.activityLogs);
  const hasFetchedLogs = useRef(false);

  const { config, isLoading: configLoading } = useAppSelector((state) => state.config);
  const { racks } = useAppSelector((state) => state.racks);
  const [tempConfig, setTempConfig] = useState({ maxRackCapacity: 50, maxShelfCapacity: 10 });

  useEffect(() => {
    if (activeTab === 'logs') {
      dispatch(fetchActivityLogs({ page, limit })).finally(() => {
        hasFetchedLogs.current = true;
      });
    } else {
      dispatch(fetchLibraryConfig());
      dispatch(fetchRacks());
    }
  }, [dispatch, page, limit, activeTab]);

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
          className={`pb-4 px-2 text-xs md:text-sm font-medium transition-colors relative shrink-0 ${
            activeTab === 'logs' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Activity History
          {activeTab === 'logs' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
        </button>
        <button
          onClick={() => setActiveTab('config')}
          className={`pb-4 px-2 text-xs md:text-sm font-medium transition-colors relative shrink-0 ${
            activeTab === 'config' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Storage Settings
          {activeTab === 'config' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600" />}
        </button>
      </div>

      {activeTab === 'logs' ? (
        <div className="animate-in fade-in duration-500">
          {(logsLoading || !hasFetchedLogs.current) ? (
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
      ) : (
        <div className="max-w-4xl animate-in slide-in-from-bottom-2 duration-500">
          {/* Storage Usage Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                  <Database size={20} />
                </div>
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Total Books</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{storageStats.totalBooks}</p>
              <p className="text-[11px] text-gray-400 mt-1">Currently in inventory</p>
            </div>

            <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 bg-purple-50 text-purple-600 rounded-lg">
                  <LayoutGrid size={20} />
                </div>
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Racks in Use</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{storageStats.totalRacks}</p>
              <p className="text-[11px] text-gray-400 mt-1">Active storage locations</p>
            </div>

            <div className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 bg-orange-50 text-orange-600 rounded-lg">
                  <Layers size={20} />
                </div>
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Peak Occupancy</span>
              </div>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-gray-900">{storageStats.maxBooksInRack}</p>
                <span className="text-xs text-gray-400 font-medium">/ {tempConfig.maxRackCapacity} books</span>
              </div>
              <p className="text-[11px] text-gray-400 mt-1">Most filled rack</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-8 shadow-sm max-w-xl mx-auto md:mx-0">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <SettingsIcon size={22} className="text-gray-400" />
              Global Capacity Configuration
            </h3>

            <div className="space-y-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700">Max Rack Capacity</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={tempConfig.maxRackCapacity}
                    onChange={(e) => setTempConfig({ ...tempConfig, maxRackCapacity: parseInt(e.target.value) || 0 })}
                    className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                  />
                  <span className="text-xs text-gray-400 font-medium w-12 text-right">Books</span>
                </div>
                <p className="text-[11px] text-gray-400 italic">Sets the total number of books allowed per rack.</p>
              </div>

              <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
                <label className="text-sm font-semibold text-gray-700">Max Shelf Capacity</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    value={tempConfig.maxShelfCapacity}
                    onChange={(e) => setTempConfig({ ...tempConfig, maxShelfCapacity: parseInt(e.target.value) || 0 })}
                    className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                  />
                  <span className="text-xs text-gray-400 font-medium w-12 text-right">Books</span>
                </div>
                <p className="text-[11px] text-gray-400 italic">Sets the total number of books allowed per single shelf row.</p>
              </div>

              <div className="pt-6">
                <button
                  disabled={configLoading}
                  onClick={handleSaveConfig}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-sm font-bold py-4 rounded-xl transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {configLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save size={18} />
                      Update Settings
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-4">
            <Info size={20} className="text-blue-500 shrink-0 mt-0.5" />
            <p className="text-xs text-blue-700 leading-relaxed">
              <strong>Tip:</strong> Increasing the capacity will allow adding more books to existing racks. Reducing it will only affect new additions; existing racks already above the new limit will remain unchanged.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default System;
