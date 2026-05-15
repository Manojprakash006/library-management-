import React, { useState } from 'react';
import { X, Search, Book, User, Plus } from 'lucide-react';
import httpClient from '../../api/httpClient';
import toast from 'react-hot-toast';

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

const LogSuggestionPopup = ({ onClose, onSuccess }: Props) => {
  const [step, setStep] = useState(1);
  const [memberSearch, setMemberSearch] = useState('');
  const [foundMember, setFoundMember] = useState<any>(null);
  const [isLoadingMember, setIsLoadingMember] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    remarks: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSearchMember = async () => {
    if (!memberSearch) return;
    setIsLoadingMember(true);
    try {
      const response = await httpClient.get(`/library/members/members?memberId=${memberSearch}`);
      const data = response.data?.data;
      if (data && data.length > 0) {
        setFoundMember(data[0]);
        setStep(2);
      } else {
        toast.error("Member not found with this ID");
      }
    } catch (error) {
      toast.error("Error searching member");
    } finally {
      setIsLoadingMember(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await httpClient.post('/library/requests/suggestions', {
        ...formData,
        memberId: foundMember._id,
        loggedBy: localStorage.getItem('userId') // Assuming userId is in localStorage
      });
      toast.success("Member suggestion logged successfully!");
      onSuccess();
      onClose();
    } catch (error) {
      toast.error("Failed to log suggestion");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Plus className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-bold text-gray-800 text-lg">Log Member Suggestion</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-6">
          {step === 1 ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-500">Search for the member who is requesting the book:</p>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    type="text"
                    placeholder="Enter Member ID (e.g. MEM001)"
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all"
                    value={memberSearch}
                    onChange={(e) => setMemberSearch(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearchMember()}
                  />
                </div>
                <button 
                  onClick={handleSearchMember}
                  disabled={isLoadingMember}
                  className="px-6 py-2 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 disabled:opacity-50 transition-all shadow-lg shadow-purple-100"
                >
                  {isLoadingMember ? '...' : 'Search'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl border border-purple-100 mb-4">
                <div className="p-2 bg-white rounded-full shadow-sm">
                  <User className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{foundMember.fullName}</p>
                  <p className="text-xs text-purple-600 font-medium">ID: {foundMember.memberId}</p>
                </div>
                <button 
                  type="button" 
                  onClick={() => setStep(1)}
                  className="ml-auto text-[10px] font-bold text-purple-600 hover:underline"
                >
                  Change
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Book Title</label>
                <input 
                  type="text"
                  required
                  placeholder="The Name of the Wind"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Author Name</label>
                <input 
                  type="text"
                  required
                  placeholder="Patrick Rothfuss"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none"
                  value={formData.author}
                  onChange={(e) => setFormData({...formData, author: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 ml-1">Category (Optional)</label>
                <input 
                  type="text"
                  placeholder="Fantasy"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="flex-1 py-2.5 border border-gray-200 rounded-xl font-bold text-gray-500 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 shadow-lg shadow-purple-100 disabled:opacity-50"
                >
                  {isSubmitting ? 'Logging...' : 'Log Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LogSuggestionPopup;
