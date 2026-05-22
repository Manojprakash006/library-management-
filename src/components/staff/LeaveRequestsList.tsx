import React, { useState, useEffect } from 'react';
import httpClient from '../../api/httpClient';
import { FileText, Check, X, Clock, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import type { Staff } from "../../types/Types";

interface LeaveRequestListProps {
  staffData: Staff[];
}

const LeaveRequestsList = ({staffData}: LeaveRequestListProps) => {
  const [requests, setRequests] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useSelector((state: RootState) => state.auth);
  const { profile } = useSelector((state: RootState) => state.profile);
  
  // Try to find a valid Mongo ID from profile or user state
  const adminId = profile?._id || profile?.id || user?.id;

  const fetchRequests = async () => {
    setIsLoading(true);
    try {
      const response = await httpClient.get('/library/members/leave-management/requests');
      setRequests(response.data);
      console.log('response on leave', response);
    } catch (error) {
      console.error("Failed to fetch leave requests:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (id: string, status: 'Approved' | 'Rejected') => {
    if (!adminId) {
      toast.error("Admin session error. Please refresh.");
      return;
    }
    try {
      await httpClient.patch(`/library/members/leave-management/status/${id}`, {
        status,
        adminId,
        adminRemarks: `Processed via Admin Dashboard on ${new Date().toLocaleString('en-IN')}`
      });
      toast.success(`Leave request ${status.toLowerCase()} successfully`);
      fetchRequests();
    } catch (error: any) {
      toast.error(error.response?.data?.message || `Failed to update leave request`);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex items-center gap-2 bg-gray-50/50">
        <FileText className="h-5 w-5 text-orange-600" />
        <h3 className="font-bold text-gray-800">Leave & Permission Requests</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4 text-left">Staff</th>
              <th className="px-6 py-4 text-left">Designation</th>
              <th className="px-6 py-4 text-left">Type</th>
              <th className="px-6 py-4 text-left">Duration</th>
              <th className="px-6 py-4 text-left">Reason</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr><td colSpan={6} className="py-10 text-center text-gray-400">Loading requests...</td></tr>
            ) : requests.length === 0 ? (
              <tr><td colSpan={6} className="py-10 text-center text-gray-400">No pending leave requests</td></tr>
            ) : (
              requests.map((request) => {

                const matchedStaff = staffData.find( (staff) =>
                    staff._id === request.staffId?._id ||
                    staff.staffId === request.staffId?.staffId
                );
                return (
                <tr key={request._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-[10px] font-bold">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{request.staffId?.fullName}</p>
                        <p className="text-[10px] text-gray-400">ID: {request.staffId?.staffId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold uppercase">
                      {matchedStaff?.designation || '-'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-600 text-[10px] font-bold uppercase">
                      {request.leaveType}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    <p>{new Date(request.startDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</p>
                    {request.leaveType === 'Personal Permission' && request.fromTime ? (
                      <p className="text-[10px] font-bold text-orange-600 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {request.fromTime} - {request.toTime}
                      </p>
                    ) : request.permissionHours ? (
                      <p className="text-[10px] font-bold text-blue-600">{request.permissionHours} hrs @ {request.permissionTime || 'N/A'}</p>
                    ) : request.startDate !== request.endDate && (
                      <p className="text-[10px] text-gray-400">to {new Date(request.endDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</p>
                    )}
                  </td>
                  <td className="px-6 py-4 max-w-xs truncate text-gray-500 italic" title={request.reason}>
                    "{request.reason}"
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      request.status === 'Approved' ? 'bg-green-100 text-green-700' :
                      request.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {request.status === 'Pending' && <Clock className="w-3 h-3" />}
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {request.status === 'Pending' ? (
                      <div className="flex justify-center gap-2">
                        <button 
                          onClick={() => handleStatusUpdate(request._id, 'Approved')}
                          className="p-1.5 rounded-lg bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition-all border border-green-200"
                          title="Approve"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate(request._id, 'Rejected')}
                          className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all border border-red-200"
                          title="Reject"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <p className="text-[10px] text-center text-gray-400 font-medium italic">Processed</p>
                    )}
                  </td>
                </tr>
              )
              }
            )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaveRequestsList;
