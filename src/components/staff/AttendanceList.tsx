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

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-purple-600" />
          <h3 className="font-bold text-gray-800">Daily Attendance</h3>
        </div>
      </div>
      
      <div className="flex gap-4 p-4 bg-white border-b border-gray-100">
        <button 
          onClick={() => setViewMode('list')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'list' ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
        >
          Daily List
        </button>
        <button 
          onClick={() => setViewMode('calendar')}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === 'calendar' ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
        >
          Staff Calendar
        </button>

        {viewMode === 'calendar' && (
          <div className="ml-auto flex items-center gap-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase">Select Staff:</span>
            <select 
              value={selectedStaffId}
              onChange={(e) => setSelectedStaffId(e.target.value)}
              className="border border-purple-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:ring-2 ring-purple-100 bg-purple-50/30 text-purple-700 font-medium min-w-[200px]"
            >
              <option value="" disabled>Choose a staff member...</option>
              {staffList.map(s => (
                <option key={s._id} value={s._id}>{s.fullName || s.name} ({s.staffId || 'No ID'})</option>
              ))}
            </select>
          </div>
        )}
        
        {viewMode === 'list' && (
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="ml-auto border border-gray-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-purple-400"
          />
        )}
      </div>

      {viewMode === 'list' ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4 text-left">Staff ID</th>
              <th className="px-6 py-4 text-left">Staff Name</th>
              <th className="px-6 py-4 text-left">Check In</th>
              <th className="px-6 py-4 text-left">Break Start</th>
              <th className="px-6 py-4 text-left">Break End</th>
              <th className="px-6 py-4 text-left">Check Out</th>
              <th className="px-6 py-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr><td colSpan={7} className="py-10 text-center text-gray-400">Loading attendance...</td></tr>
            ) : attendance.length === 0 ? (
              <tr><td colSpan={7} className="py-10 text-center text-gray-400">No attendance records for this date</td></tr>
            ) : (
              attendance.map((record) => (
                <tr key={record._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-700">{record.staffId?.staffId || '-'}</td>
                  <td className="px-6 py-4">{record.staffId?.fullName || 'Unknown'}</td>
                  <td className="px-6 py-4 text-gray-500">
                    {record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                  </td>
                  <td className="px-6 py-4 text-orange-500 font-medium">
                    {record.breakStartTime ? new Date(record.breakStartTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                  </td>
                  <td className="px-6 py-4 text-orange-500 font-medium">
                    {record.breakEndTime ? new Date(record.breakEndTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {record.checkOutTime ? new Date(record.checkOutTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      record.status === 'Present' ? 'bg-green-100 text-green-700' :
                      record.status === 'Absent' ? 'bg-red-100 text-red-700' :
                      record.status === 'Late' ? 'bg-amber-100 text-amber-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {record.status === 'Present' && <CheckCircle className="w-3 h-3" />}
                      {record.status === 'Absent' && <XCircle className="w-3 h-3" />}
                      {record.status === 'Late' && <Clock className="w-3 h-3" />}
                      {record.status === 'Half-day' && <Clock className="w-3 h-3" />}
                      {record.status}
                    </span>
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
            <h4 className="font-bold text-gray-700">Monthly Attendance & Leave</h4>
            <div className="flex gap-2">
              <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-400">&lt;</button>
              <span className="text-sm font-bold text-gray-600 min-w-[120px] text-center">
                {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </span>
              <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-400">&gt;</button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-[10px] font-bold text-gray-400 uppercase text-center mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
          </div>

          <div className="grid grid-cols-7 gap-2">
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
                      className={`aspect-[4/3] border border-gray-50 rounded-xl flex flex-col p-2 relative transition-all bg-gray-50/30 hover:bg-white hover:shadow-md
                        ${dayLeaves.length || dayAttendance ? 'ring-1 ring-purple-100/50' : ''}
                      `}
                    >
                      <span className={`text-[11px] font-bold ${dayAttendance?.status === 'Present' ? 'text-green-600' : dayAttendance?.status === 'Absent' ? 'text-red-500' : 'text-gray-400'}`}>
                        {day}
                      </span>
                      <div className="flex flex-col gap-1 mt-1">
                        {dayAttendance && (
                          <div className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase truncate text-center ${
                            dayAttendance.status === 'Present' ? 'bg-green-100 text-green-700' :
                            dayAttendance.status === 'Absent' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {dayAttendance.status}
                          </div>
                        )}
                        {dayLeaves.map((l, idx) => (
                          <div key={idx} className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase truncate text-center ${
                            l.status === 'Approved' ? 'bg-purple-100 text-purple-700' :
                            l.status === 'Rejected' ? 'bg-red-50 text-red-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {l.leaveType === 'Personal Permission' ? 'Permission' : 'Leave'}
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
          
          <div className="mt-8 flex flex-wrap gap-6 pt-6 border-t border-gray-50">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
              <div className="w-3 h-3 rounded-md bg-green-500" /> Present
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
              <div className="w-3 h-3 rounded-md bg-red-500" /> Absent
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
              <div className="w-3 h-3 rounded-md bg-purple-500" /> Approved Permission
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
              <div className="w-3 h-3 rounded-md bg-orange-400" /> Pending Permission
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceList;
