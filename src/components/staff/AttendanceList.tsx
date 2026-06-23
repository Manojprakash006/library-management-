import React, { useState, useEffect } from 'react';
import httpClient from '../../api/httpClient';
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';

const AttendanceList = () => {
  const [attendance, setAttendance] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [selectedStaffId, setSelectedStaffId] = useState<string>('');
  const [staffList, setStaffList] = useState<any[]>([]);
  const [staffAttendance, setStaffAttendance] = useState<any[]>([]);
  const [staffLeaves, setStaffLeaves] = useState<any[]>([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const fetchStaffList = async () => {
    try {
      const response = await httpClient.get('/library/members/staff?limit=100');
      const data = response.data?.data || [];
      setStaffList(data);
      if (data.length > 0 && !selectedStaffId) {
        setSelectedStaffId(data[0]._id);
      }
    } catch (error) {
      console.error("Failed to fetch staff list:", error);
    }
  };

  const fetchStaffData = async () => {
    if (!selectedStaffId || viewMode !== 'calendar') return;
    setIsLoading(true);
    try {
      const [attRes, leaveRes] = await Promise.all([
        httpClient.get(`/library/members/attendance/staff/${selectedStaffId}`),
        httpClient.get(`/library/members/leave-management/staff/${selectedStaffId}`)
      ]);
      setStaffAttendance(attRes.data || []);
      setStaffLeaves(leaveRes.data || []);
    } catch (error) {
      console.error("Failed to fetch staff calendar data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStaffList();
  }, []);

  useEffect(() => {
    if (viewMode === 'calendar') {
      fetchStaffData();
    }
  }, [selectedStaffId, viewMode]);

  const fetchAttendance = async () => {
    setIsLoading(true);
    try {
      const response = await httpClient.get(`/library/members/attendance/all?date=${selectedDate}`);
      setAttendance(response.data);
    } catch (error) {
      console.error("Failed to fetch attendance:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, [selectedDate]);

  const formatDuration = (minutes: number) => {
    if (!minutes) return '0m';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-purple-600" />
          <h3 className="font-bold text-gray-800">Attendance Monitoring</h3>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-4 p-4 bg-white border-b border-gray-100">
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => setViewMode('list')}
            className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${viewMode === 'list' ? 'bg-white text-purple-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Daily Monitoring
          </button>
          <button 
            onClick={() => setViewMode('calendar')}
            className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${viewMode === 'calendar' ? 'bg-white text-purple-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Staff History
          </button>
        </div>

        {viewMode === 'calendar' && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase">Staff:</span>
            <select 
              value={selectedStaffId}
              onChange={(e) => setSelectedStaffId(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 ring-purple-100 bg-white text-gray-700 font-medium min-w-[200px]"
            >
              <option value="" disabled>Select staff...</option>
              {staffList.map(s => (
                <option key={s._id} value={s._id}>{s.fullName} ({s.staffId})</option>
              ))}
            </select>
          </div>
        )}
        
        {viewMode === 'list' && (
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-purple-400"
          />
        )}

        {viewMode === 'list' && (
          <div className="ml-auto flex items-center gap-4">
             <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-green-500"></div>
               <span className="text-[10px] font-bold text-gray-500 uppercase">Present: {attendance.filter(a => a.status === 'Present' || a.status === 'Late').length}</span>
             </div>
             <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-red-500"></div>
               <span className="text-[10px] font-bold text-gray-500 uppercase">Absent: {attendance.filter(a => a.status === 'Absent').length}</span>
             </div>
          </div>
        )}
      </div>

      {viewMode === 'list' ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4 text-left">Staff Info</th>
              <th className="px-6 py-4 text-left">Designation</th>
              <th className="px-6 py-4 text-left">Check In</th>
              <th className="px-6 py-4 text-left">Break Time</th>
              <th className="px-6 py-4 text-left">Check Out</th>
              <th className="px-6 py-4 text-left">Work Duration</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-left">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr><td colSpan={7} className="py-10 text-center text-gray-400">Loading records...</td></tr>
            ) : attendance.length === 0 ? (
              <tr><td colSpan={7} className="py-10 text-center text-gray-400">No records found</td></tr>
            ) : (
              attendance.map((record) => (
                <tr key={record._id || record.staffId?._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800">{record.staffId?.fullName}</span>
                      <span className="text-[10px] text-gray-400">
                        {record.staffId?.staffId} • {record.staffId?.shift?.name || 'General'} 
                        ({record.staffId?.shift?.startTime || '09:00 AM'} - {record.staffId?.shift?.endTime || '06:00 PM'})
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-500">
                      {record.staffId?.designation}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-gray-700 font-medium">
                        {record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                      </span>
                      {record.status === 'Late' && (
                        <span className="text-[9px] text-red-500 font-bold uppercase">Late Arrival</span>
                      )}
                      {record.status === 'Half-day' && (
                        <span className="text-[9px] text-orange-500 font-bold uppercase">Half Day</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-orange-600 font-bold">{formatDuration(record.breakDuration)}</span>
                      <span className="text-[10px] text-gray-400">{record.breaks?.length || 0} breaks</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-500">
                      {record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-purple-700 font-bold">{formatDuration(record.workDuration)}</span>
                      <div className="w-16 h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                        <div 
                          className="h-full bg-purple-500" 
                          style={{ width: `${Math.min(100, (record.workDuration / 480) * 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      record.status === 'Present' ? 'bg-green-100 text-green-700' :
                      record.status === 'Absent' ? 'bg-red-100 text-red-700' :
                      record.status === 'Late' ? 'bg-amber-100 text-amber-700' :
                      record.status === 'Half-day' ? 'bg-orange-100 text-orange-700' :
                      record.status === 'Not Checked In' ? 'bg-gray-100 text-gray-400' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {record.status === 'Present' && <CheckCircle className="w-3 h-3" />}
                      {record.status === 'Absent' && <XCircle className="w-3 h-3" />}
                      {record.status === 'Late' && <Clock className="w-3 h-3" />}
                      {record.status === 'Half-day' && <Clock className="w-3 h-3" />}
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[11px] text-gray-400 max-w-[150px] truncate">
                    {record.remarks || '-'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      ) : (
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-gray-700">Staff History View</h4>
            <div className="flex gap-2 bg-gray-50 p-1 rounded-lg">
              <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))} className="p-1 hover:bg-white hover:shadow-sm rounded transition-all text-gray-400">&lt;</button>
              <span className="text-xs font-bold text-gray-600 px-4 flex items-center">
                {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </span>
              <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))} className="p-1 hover:bg-white hover:shadow-sm rounded transition-all text-gray-400">&gt;</button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-[10px] font-bold text-gray-400 uppercase text-center mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-3">
            {(() => {
              const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
              const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
              
              return Array.from({ length: 42 }, (_, i) => {
                const day = i - firstDayOfMonth + 1;
                if (day > 0 && day <= daysInMonth) {
                  const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const dayLeaves = staffLeaves.filter(l => l.startDate.startsWith(dateStr));
                  const dayAttendance = staffAttendance.find(a => a.date === dateStr);
                  
                  return (
                    <div 
                      key={i} 
                      className={`aspect-[4/3] border border-gray-100 rounded-xl flex flex-col p-2 relative transition-all bg-gray-50/20 hover:bg-white hover:shadow-lg group
                        ${dayLeaves.length || dayAttendance ? 'ring-1 ring-purple-100' : ''}
                      `}
                    >
                      <span className={`text-[10px] font-bold ${dayAttendance?.status === 'Present' ? 'text-green-600' : dayAttendance?.status === 'Absent' ? 'text-red-500' : 'text-gray-400'}`}>
                        {day}
                      </span>
                      <div className="flex flex-col gap-1 mt-1">
                        {dayAttendance && (
                          <div className={`px-1.5 py-0.5 rounded-[4px] text-[7px] font-bold uppercase truncate text-center ${
                            dayAttendance.status === 'Present' ? 'bg-green-100 text-green-700' :
                            dayAttendance.status === 'Absent' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {dayAttendance.status}
                            {dayAttendance.workDuration > 0 && <span className="block opacity-60">{formatDuration(dayAttendance.workDuration)}</span>}
                          </div>
                        )}
                        {dayLeaves.map((l, idx) => (
                          <div key={idx} className={`px-1.5 py-0.5 rounded-[4px] text-[7px] font-bold uppercase truncate text-center ${
                            l.status === 'Approved' ? 'bg-purple-100 text-purple-700' :
                            l.status === 'Rejected' ? 'bg-red-50 text-red-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {l.leaveType}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                return <div key={i} className="aspect-[4/3]" />;
              });
            })()}
          </div>
          
          <div className="mt-8 flex flex-wrap gap-6 pt-6 border-t border-gray-100">
            <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase">
              <div className="w-2.5 h-2.5 rounded bg-green-500" /> Present
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase">
              <div className="w-2.5 h-2.5 rounded bg-red-500" /> Absent
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase">
              <div className="w-2.5 h-2.5 rounded bg-purple-500" /> Leave
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase">
              <div className="w-2.5 h-2.5 rounded bg-amber-400" /> Late
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceList;
