import React, { useState, useEffect } from 'react';
import httpClient from '../../api/httpClient';
import { Plus, Edit2, Trash2, Clock, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import { Shift } from '../../types/Types';

const ShiftManagementList = () => {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingShift, setEditingShift] = useState<Shift | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    startTime: '09:00',
    endTime: '18:00',
    gracePeriod: 15,
    lunchDuration: 60,
    teaBreakDuration: 15,
    maxBreaks: 3,
  });

  const fetchShifts = async () => {
    try {
      setIsLoading(true);
      const response = await httpClient.get('/library/members/shifts');
      setShifts(response.data);
    } catch (error) {
      console.error('Failed to fetch shifts:', error);
      toast.error('Failed to load shifts');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchShifts();
  }, []);

  const formatTimeTo12h = (time24: string) => {
    const [hours, minutes] = time24.split(':');
    let h = parseInt(hours);
    const m = minutes;
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12; // the hour '0' should be '12'
    return `${h.toString().padStart(2, '0')}:${m} ${ampm}`;
  };

  const formatTimeTo24h = (time12: string) => {
    if (!time12) return '09:00';
    const [time, modifier] = time12.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') hours = '00';
    if (modifier === 'PM') hours = (parseInt(hours) + 12).toString();
    return `${hours.padStart(2, '0')}:${minutes}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        startTime: formatTimeTo12h(formData.startTime),
        endTime: formatTimeTo12h(formData.endTime),
      };
      if (editingShift) {
        await httpClient.update(`/library/members/shifts/${editingShift._id}`, payload);
        toast.success('Shift updated successfully');
      } else {
        await httpClient.post('/library/members/shifts', formData);
        toast.success('Shift created successfully');
      }
      setShowModal(false);
      setEditingShift(null);
      setFormData({ name: '', startTime: '09:00 AM', endTime: '06:00 PM', gracePeriod: 15, lunchDuration: 60, teaBreakDuration: 15 });
      fetchShifts();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save shift');
    }
  };

  const handleEdit = (shift: Shift) => {
    setEditingShift(shift);
    setFormData({
      name: shift.name,
      startTime: formatTimeTo24h(shift.startTime),
      endTime: formatTimeTo24h(shift.endTime),
      gracePeriod: shift.gracePeriod,
      lunchDuration: shift.lunchDuration,
      teaBreakDuration: shift.teaBreakDuration,
      maxBreaks: shift.maxBreaks,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this shift?')) return;
    try {
      await httpClient.delete(`/library/members/shifts/${id}`);
      toast.success('Shift deleted successfully');
      fetchShifts();
    } catch (error) {
      toast.error('Failed to delete shift');
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-purple-600" />
          <h3 className="font-bold text-gray-800 tracking-tight">Shift Management</h3>
        </div>
        <button
          onClick={() => {
            setEditingShift(null);
            setFormData({ name: '', startTime: '09:00 AM', endTime: '06:00 PM', gracePeriod: 15, lunchDuration: 60 });
            setShowModal(true);
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-md active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Create Shift
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-bold tracking-wider">
            <tr>
              <th className="px-6 py-4 text-left">Shift Name</th>
              <th className="px-6 py-4 text-left">Start Time</th>
              <th className="px-6 py-4 text-left">End Time</th>
              <th className="px-6 py-4 text-left">Grace Period</th>
              <th className="px-6 py-4 text-left">Lunch Break</th>
              <th className="px-6 py-4 text-left">Tea Break</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="py-10 text-center">
                  <div className="flex justify-center items-center gap-3 text-gray-400">
                    <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                    Loading shifts...
                  </div>
                </td>
              </tr>
            ) : shifts.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-gray-400 font-medium">
                  No shifts found. Create your first shift to get started.
                </td>
              </tr>
            ) : (
              shifts.map((shift) => (
                <tr key={shift._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-gray-700">{shift.name}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-50 text-green-700 px-2 py-1 rounded text-xs font-bold border border-green-100">
                      {shift.startTime}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold border border-blue-100">
                      {shift.endTime}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{shift.gracePeriod} mins</td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{shift.lunchDuration} mins</td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{shift.teaBreakDuration} mins</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(shift)}
                        className="p-1.5 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title="Edit Shift"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(shift._id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Shift"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-6 bg-purple-600 text-white flex justify-between items-center">
              <h3 className="text-xl font-bold">{editingShift ? 'Edit Shift' : 'Create New Shift'}</h3>
              <button onClick={() => setShowModal(false)} className="text-white/80 hover:text-white transition-colors">
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Shift Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. General Shift, Night Shift"
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-purple-500 transition-all bg-gray-50/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Start Time</label>
                  <div className="relative">
                    <input
                      type="time"
                      required
                      value={formData.startTime}
                      onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-purple-500 transition-all bg-gray-50/50 appearance-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">End Time</label>
                  <div className="relative">
                    <input
                      type="time"
                      required
                      value={formData.endTime}
                      onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-purple-500 transition-all bg-gray-50/50 appearance-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Grace Period (mins)</label>
                  <input
                    type="number"
                    required
                    value={formData.gracePeriod}
                    onChange={(e) => setFormData({ ...formData, gracePeriod: parseInt(e.target.value) })}
                    className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-purple-500 transition-all bg-gray-50/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Lunch Break (mins)</label>
                  <input
                    type="number"
                    value={formData.lunchDuration}
                    onChange={(e) => setFormData({ ...formData, lunchDuration: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-purple-500 transition-all bg-gray-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Tea Break (mins)</label>
                  <input
                    type="number"
                    value={formData.teaBreakDuration}
                    onChange={(e) => setFormData({ ...formData, teaBreakDuration: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-purple-500 transition-all bg-gray-50/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Max Breaks/Day</label>
                  <input
                    type="number"
                    required
                    value={formData.maxBreaks}
                    onChange={(e) => setFormData({ ...formData, maxBreaks: parseInt(e.target.value) })}
                    className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-purple-500 transition-all bg-gray-50/50"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-all active:scale-95"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-all shadow-md active:scale-95"
                >
                  {editingShift ? 'Update Shift' : 'Create Shift'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiftManagementList;
