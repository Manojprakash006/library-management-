import React, { useState } from 'react';
import { Search, ChevronDown, User, Receipt } from 'lucide-react';
import { FONTS } from '../../uiconstants/constants';

interface Member {
  memberId: string;
  email: string;    
  name: string;
  phone: string;  
}

interface Fine {
  id: string;
  memberId: string;
  issueId: string;
  reason: string;
  amount: number;
}

const mockMembers: Member[] = [
  { memberId: 'M1001', email: 'john@example.com', name: 'John Doe', phone: '+91 9876543210' },
  { memberId: 'M1002', email: 'jane@example.com', name: 'Jane Smith', phone: '+91 8765432109' },
  { memberId: 'M1003', email: 'sam@example.com', name: 'Sam Wilson', phone: '+91 7654321098' }
];

const allFines: Fine[] = [
  { id: '7001', memberId: 'M1001', issueId: 'I1000001', reason: 'Overdue by 5 days', amount: 15.00 },
  { id: '7002', memberId: 'M1001', issueId: 'I1000002', reason: 'Book physical damage', amount: 150.00 },
  { id: '7003', memberId: 'M1002', issueId: 'I1000003', reason: 'Overdue by 2 days', amount: 10.00 },
  { id: '7004', memberId: 'M1002', issueId: 'I1000004', reason: 'Overdue by 4 days', amount: 20.00 },
  { id: '7005', memberId: 'M1003', issueId: 'I1000005', reason: 'Lost book penalty', amount: 500.00 },
];

export const FinePayments = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'Member ID' | 'Email'>('Member ID');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [fines, setFines] = useState<Fine[]>(allFines); // Show all initially
  
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'UPI' | 'CARD'>('CASH');
  const [referenceId, setReferenceId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Total amount is only calculated for the currently selected member's fines
  const selectedMemberFines = fines.filter(f => f.memberId === selectedMember?.memberId);
  const totalAmount = selectedMemberFines.reduce((sum, fine) => sum + fine.amount, 0);

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFines(allFines); // Clear search = show all
      setSelectedMember(null);
      return;
    }

    const query = searchQuery.trim().toLowerCase();
    const member = mockMembers.find(m => 
      searchType === 'Member ID' ? m.memberId.toLowerCase() === query : m.email.toLowerCase() === query
    );

    if (member) {
      setFines(allFines.filter(f => f.memberId === member.memberId));
      setSelectedMember(member);
    } else {
      setFines([]);
      setSelectedMember(null);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setFines(allFines);
    setSelectedMember(null);
  };

  const handleRowClick = (memberId: string) => {
    const member = mockMembers.find(m => m.memberId === memberId);
    if (member) {
      setSelectedMember(member);
    }
  };

  const handleProcessPayment = () => {
    if ((paymentMethod === 'UPI' || paymentMethod === 'CARD') && !referenceId.trim()) {
      alert("Reference/Transaction ID is required for UPI/CARD payments.");
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      // Remove paid fines from allFines conceptually (here we just remove them from current view)
      const remainingFines = fines.filter(f => f.memberId !== selectedMember?.memberId);
      setFines(remainingFines);
      setSelectedMember(null);
      setReferenceId('');
      alert(`Payment of ₹${totalAmount.toFixed(2)} processed successfully for ${selectedMember?.name}!`);
    }, 2000);
  };

  return (
    <div className="p-6 min-h-screen">
      {/* Top Search Bar */}
      <div className="bg-white rounded-xl shadow-sm p-2 px-4 mb-6 flex items-center justify-between border border-[#0000001A]">
        <div className="flex items-center flex-1 gap-3">
          
          <div className="relative">
            <div 
              className="flex items-center gap-2 text-gray-500 cursor-pointer py-1"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <Search size={18} />
              <span className="text-sm font-medium whitespace-nowrap">{searchType}</span>
              <ChevronDown size={14} />
            </div>
            
            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-3 bg-white border border-gray-100 shadow-xl rounded-lg outline-none overflow-hidden z-10 w-36">
                <div 
                  className="px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                  onClick={() => { setSearchType('Member ID'); setIsDropdownOpen(false); }}
                >
                  Member ID
                </div>
                <div 
                  className="px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer"
                  onClick={() => { setSearchType('Email'); setIsDropdownOpen(false); }}
                >
                  Email
                </div>
              </div>
            )}
          </div>

          <div className="h-5 w-[1px] bg-gray-300 mx-2"></div>
          
          <input 
            type="text" 
            placeholder={`Enter ${searchType}... (Try M1001)`}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value === '') handleClearSearch();
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 bg-transparent border-none outline-none text-sm text-gray-800 placeholder-gray-400"
          />
        </div>
        <button 
          onClick={handleSearch}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel: Pending Fines */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-[#0000001A] lg:col-span-2">
          <div className="mb-6 flex justify-between items-end">
            <div>
              <h2 className="font-semibold text-gray-800 text-lg mb-1" style={{ ...FONTS.Boldtext }}>Pending Fines Directory</h2>
              <p className="text-sm text-gray-500">
                Click any row to process payment for that member.
              </p>
            </div>
          </div>
          
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="pb-3 text-sm font-medium text-gray-500">Fine ID</th>
                  <th className="pb-3 text-sm font-medium text-gray-500">Member ID</th>
                  <th className="pb-3 text-sm font-medium text-gray-500">Issue ID</th>
                  <th className="pb-3 text-sm font-medium text-gray-500">Reason</th>
                  <th className="pb-3 text-sm font-medium text-gray-500 text-right pr-4">Amount</th>
                </tr>
              </thead>
              <tbody>
                {fines.length > 0 ? (
                  fines.map((fine, index) => (
                    <tr 
                      key={index} 
                      onClick={() => handleRowClick(fine.memberId)}
                      className={`border-b border-gray-50 hover:bg-blue-50/50 cursor-pointer transition ${selectedMember?.memberId === fine.memberId ? 'bg-blue-50/30' : ''}`}
                    >
                      <td className="py-4 text-sm text-gray-800 font-medium">{fine.id}</td>
                      <td className="py-4 text-sm text-blue-600 font-medium">{fine.memberId}</td>
                      <td className="py-4 text-sm text-gray-800">{fine.issueId}</td>
                      <td className="py-4 text-sm text-gray-600">{fine.reason}</td>
                      <td className="py-4 text-sm text-gray-800 font-medium text-right pr-4">₹{fine.amount.toFixed(2)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-sm text-gray-400 bg-gray-50/50 rounded-lg">
                      No pending fines found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel: Checkout / Empty State */}
        <div className="flex flex-col">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-[#0000001A] h-full flex flex-col">
            
            {!selectedMember ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 opacity-70">
                <Receipt size={48} className="text-gray-300 mb-4" />
                <h3 className="text-gray-600 font-medium mb-1">No Member Selected</h3>
                <p className="text-sm text-gray-400">Click on any row in the pending fines directory to view details and process payment.</p>
              </div>
            ) : (
              <div className="animate-in fade-in duration-300">
                <div className="mb-6 bg-blue-50 border border-blue-100 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-blue-900 font-medium text-base mb-1">
                    <User size={18} className="text-blue-600" /> 
                    {selectedMember.name} <span className="text-blue-500 font-normal">({selectedMember.memberId})</span>
                  </div>
                  <div className="text-blue-700/80 text-xs ml-6">
                    {selectedMember.email} • {selectedMember.phone}
                  </div>
                </div>

                <h3 className="text-sm font-medium text-gray-500 mb-1">Total Pending Amount</h3>
                <div className="text-3xl font-bold text-red-500 mb-6 tracking-tight">
                  ₹{totalAmount.toFixed(2)}
                </div>
                
                <div className="border border-[#0000001A] rounded-xl p-5 bg-gray-50/50">
                  <h4 className="font-semibold text-gray-800 mb-5" style={{ ...FONTS.Boldtext }}>Payment Form</h4>
                  
                  <div className="grid grid-cols-2 gap-4 mb-5">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Payment Method</label>
                      <div className="relative">
                        <select 
                          value={paymentMethod}
                          onChange={(e) => setPaymentMethod(e.target.value as any)}
                          className="w-full appearance-none border border-gray-200 rounded-lg p-2.5 text-sm text-gray-800 bg-white outline-none focus:border-blue-500 cursor-pointer shadow-sm"
                        >
                          <option value="CASH">CASH</option>
                          <option value="UPI">UPI</option>
                          <option value="CARD">CARD</option>
                        </select>
                        <ChevronDown size={14} className="absolute right-3 top-3.5 text-gray-500 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Reference/Transaction ID</label>
                      <input 
                        type="text" 
                        placeholder="Optional"
                        value={referenceId}
                        onChange={(e) => setReferenceId(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg p-2.5 text-sm outline-none focus:border-blue-500 bg-white placeholder-gray-400 shadow-sm"
                      />
                      <p className="text-[10px] text-red-500 mt-1.5 leading-[1.2]">
                        Visually suggested reference is required if UPI or CARD methods chosen.
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={handleProcessPayment}
                    disabled={isProcessing || totalAmount === 0 || !selectedMember}
                    className="w-full py-2.5 rounded-lg text-white text-sm font-medium transition hover:shadow-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center bg-blue-600 shadow-sm"
                  >
                    {isProcessing ? 'Processing...' : 'Process Payment'}
                  </button>
                </div>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
};
