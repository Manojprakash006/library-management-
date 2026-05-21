import { useState, useEffect, useMemo } from 'react';
import { Search, ChevronDown, User, Receipt, Plus, X, Printer, Edit2, Trash2 } from 'lucide-react';
import { FONTS } from '../../uiconstants/constants';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../store/store';
import { fetchAllSystemFines, createManualFine, payMemberFine, clearPaymentsError, clearSuccessMessage } from '../../store/slices/paymentsSlice';
import { fetchBooks } from '../../store/slices/booksSlice';
import { fetchMembers } from '../../store/slices/membersSlice';
import type { Fine } from '../../features/Payments/services';
import Client from '../../api';
import TableSkeleton from "../../components/shared/TableSkeleton";

export const FinePayments = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { fines, isLoading, error, successMessage, total } = useSelector(
    (state: RootState) => state.payments
  );
  const { issues } = useSelector((state: RootState) => state.issuedBooks);
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'Member ID' | 'Email'>('Member ID');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'pending' | 'paid'>('pending');

  // Create Fine Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createMemberId, setCreateMemberId] = useState('');
  const [createBookId, setCreateBookId] = useState('');
  const [createIssueId, setCreateIssueId] = useState('');
  const [bookPrice, setBookPrice] = useState<number | null>(null);
  const [createAmount, setCreateAmount] = useState('');
  const [createReason, setCreateReason] = useState('');

  // Payment Form
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'UPI' | 'CARD'>('CASH');
  const [referenceId, setReferenceId] = useState('');
  const [editingFine, setEditingFine] = useState<Fine | null>(null);

  // Fetch book price when bookId changes
  useEffect(() => {
    const fetchBookPrice = async () => {
      if (createBookId.trim().length >= 20) {
        try {
          const api = new Client();
          const response = await api.admin.books.getById(createBookId.trim());
          const bookData = response.data?.data || response.data;
          const price = bookData?.price;
          setBookPrice(price ? Number(price) : null);
        } catch (err) {
          console.error('Error fetching book price:', err);
          setBookPrice(null);
        }
      } else {
        setBookPrice(null);
      }
    };
    fetchBookPrice();
  }, [createBookId]);

  useEffect(() => {
    if (bookPrice !== null) {
      if (createReason === 'LOST') {
        setCreateAmount(bookPrice.toString());
      } else if (createReason === 'DAMAGE') {
        setCreateAmount((bookPrice / 2).toString());
      }
    }
  }, [createReason, bookPrice]);



  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim()) {
        handleSearch();
      } else {
        dispatch(fetchAllSystemFines({ page: 1, limit: 1000 }));
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [dispatch, searchQuery]);

  useEffect(() => {
    dispatch(fetchBooks({ page: 1, limit: 1000 }));
    dispatch(fetchMembers({ page: 1, limit: 1000 }));
  }, [dispatch]);


  const handleSearch = () => {
    if (searchQuery.trim()) {
      dispatch(fetchAllSystemFines({ page: 1, limit: 1000, search: searchQuery }));
    }
  };

  const pendingFines = useMemo(() => fines.filter((f: Fine) => f.status === 'pending' || f.status === 'UNPAID'), [fines]);
  const paidFines = useMemo(() => fines.filter((f: Fine) => f.status === 'paid' || f.status === 'PAID'), [fines]);

  const handleClearSearch = () => {
    setSearchQuery('');
    dispatch(fetchAllSystemFines({ page: 1, limit: 1000 }));
  };

  const booksMap = useMemo(() => {
    const map: Record<string, any> = {};
    books.forEach((b: any) => { map[b._id || b.id] = b.title; });
    return map;
  }, [books]);

  const memberRecentBooks = useMemo(() => {
    if (!createMemberId) return [];
    const mId = createMemberId.trim();
    return issues.filter((i: any) => {
      const member = typeof i.memberId === 'object' ? i.memberId?._id : i.memberId;
      return member === mId || (getMemberFromId(mId)?.memberId === member);
    });
  }, [createMemberId, issues, members]);

  const selectedMemberPaidFines = useMemo(() => {
    if (!selectedMemberId) return [];
    return paidFines.filter((f: Fine) => f.memberId === selectedMemberId);
  }, [selectedMemberId, paidFines]);


  const getBookTitle = (fine: any) => {
    if (fine.bookName) return fine.bookName;
    if (fine.bookTitle) return fine.bookTitle;
    const bookId = (typeof fine.bookId === 'object' ? fine.bookId?._id : fine.bookId) || fine.book;
    const book = books.find((b: any) => b._id === bookId);
    return book ? book.title : "N/A";
  };

  const getMemberInfo = (fine: any) => {
    if (fine.memberName) return { name: fine.memberName, id: fine.memberId || "N/A" };
    const memberId = (typeof fine.memberId === 'object' ? fine.memberId?._id : fine.memberId) || fine.member;
    const member = members.find((m: any) => m._id === memberId || m.memberId === memberId);
    return member ? { name: member.name, id: member.memberId } : { name: "Unknown", id: "N/A" };
  };

  const getMemberFromId = (id: string) => {
    return members.find(m => m._id === id || m.memberId === id);
  };

  const selectedMemberFines = selectedMemberId
    ? fines.filter((f: Fine) => f.memberId === selectedMemberId && (f.status === 'pending' || f.status === 'UNPAID'))
    : [];



  const totalPendingAmount = selectedMemberFines.reduce((sum: number, f: Fine) => sum + f.amount, 0);

  const handleRowClick = (memberId: string) => {
    setSelectedMemberId(memberId);
  };

  const handleCreateFine = async () => {
    if (!createMemberId || !createAmount || !createReason || !createIssueId) {
      alert('Please fill all fields and select a valid book issue');
      return;
    }

    if (editingFine) {
      const api = new Client();
      try {
        await api.admin.payment.updateFine(editingFine._id || editingFine.id || '', {
          amount: parseFloat(createAmount),
          reason: createReason,
        });
        dispatch(fetchAllSystemFines({ page: 1, limit: 1000 }));
        setShowCreateModal(false);
        setEditingFine(null);
      } catch (err) {
        alert('Failed to update fine');
      }
    } else {
      dispatch(
        createManualFine({
          memberId: createMemberId,
          bookId: createBookId,
          issueId: createIssueId,
          amount: parseFloat(createAmount),
          reason: createReason,
        })
      );
      setShowCreateModal(false);
    }
    
    setCreateMemberId('');
    setCreateBookId('');
    setCreateIssueId('');
    setCreateAmount('');
    setCreateReason('');
  };

  const handleProcessPayment = () => {
    if (!selectedMemberId || selectedMemberFines.length === 0) return;

    if ((paymentMethod === 'UPI' || paymentMethod === 'CARD') && !referenceId.trim()) {
      alert('Reference/Transaction ID is required for UPI/CARD payments.');
      return;
    }

    // Pay all pending fines for selected member
    selectedMemberFines.forEach((fine: Fine) => {
      dispatch(
        payMemberFine({
          fineId: fine._id || fine.id || '',
          data: { paymentMethod, referenceId: referenceId || undefined },
        })
      );
    });

    setReferenceId('');
    setPaymentMethod('CASH');
  };

  const getStatusDisplay = (status: string) => {
    if (status === 'pending' || status === 'UNPAID') return { text: 'Unpaid', className: 'bg-orange-100 text-orange-700' };
    if (status === 'paid' || status === 'PAID') return { text: 'Paid', className: 'bg-green-100 text-green-700' };
    return { text: status, className: 'bg-gray-100 text-gray-700' };
  };

  // Get display member info - API only returns memberId, not name/email/phone
  // Get display member info
  const displayMember = selectedMemberId ? (() => {
    const m = members.find((member: any) => (member._id || member.id) === selectedMemberId || member.memberId === selectedMemberId);
    return m ? {
      memberId: m.memberId || '',
      name: m.name || 'Unknown Member',
      email: m.email || '',
      phone: m.phone || '',
    } : null;
  })() : null;
  
  

  const displayedFines = activeTab === 'pending' ? pendingFines : paidFines;

  return (
    <div className="p-4 sm:p-6 min-h-screen pb-20">
      {/* Top Search Bar */}
      <div className="bg-white rounded-xl shadow-sm p-3 sm:p-2 sm:px-4 mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between border border-[#0000001A] gap-4">
        <div className="flex items-center flex-1 gap-2 sm:gap-3">
          <div className="relative">
            <div
              className="flex items-center gap-1.5 text-gray-500 cursor-pointer py-1"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <Search size={16} className="shrink-0" />
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">{searchType}</span>
              <ChevronDown size={14} className="shrink-0" />
            </div>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-3 bg-white border border-gray-100 shadow-xl rounded-lg outline-none overflow-hidden z-20 w-36">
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

          <div className="h-5 w-px bg-gray-300 mx-1 sm:mx-2"></div>

          <input
            type="text"
            placeholder={`Enter ${searchType}...`}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value === '') handleClearSearch();
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm text-gray-800 placeholder-gray-400 min-w-0"
          />
        </div>
        <div className="flex items-center">
          <button
            onClick={handleSearch}
            disabled={isLoading}
            className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isLoading ? 'Loading...' : 'Search'}
          </button>
        </div>
      </div>

      {/* Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 sm:p-4 mb-6 flex justify-between items-center gap-4">
          <span className="text-red-600 text-xs sm:text-sm">{error}</span>
          <button onClick={() => dispatch(clearPaymentsError())} className="text-red-600 text-[10px] sm:text-xs underline shrink-0">Dismiss</button>
        </div>
      )}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-3 sm:p-4 mb-6 flex justify-between items-center gap-4">
          <span className="text-green-600 text-xs sm:text-sm">{successMessage}</span>
          <button onClick={() => dispatch(clearSuccessMessage())} className="text-green-600 text-[10px] sm:text-xs underline shrink-0">Dismiss</button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-[#0000001A]">
          <p className="text-xs sm:text-sm text-gray-500">Total Fines</p>
          <p className="text-xl sm:text-2xl font-bold text-gray-800">{total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-[#0000001A]">
          <p className="text-xs sm:text-sm text-gray-500">Pending Fines</p>
          <p className="text-xl sm:text-2xl font-bold text-orange-600">
            {pendingFines.length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-[#0000001A] sm:col-span-2 md:col-span-1">
          <p className="text-xs sm:text-sm text-gray-500">Total Amount</p>
          <p className="text-xl sm:text-2xl font-bold text-red-600">
            ₹{pendingFines.reduce((sum: number, f: Fine) => sum + f.amount, 0).toFixed(2)}
          </p>
        </div>
      </div>

      {/* Two Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel: Fines Directory */}
        <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-[#0000001A] lg:col-span-2 overflow-hidden flex flex-col">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="font-semibold text-gray-800 text-base sm:text-lg mb-1" style={{ ...FONTS.Boldtext }}>
                {activeTab === 'pending' ? 'Pending Fines Directory' : 'Paid Fines History'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                {activeTab === 'pending' ? 'Click row to process payment' : 'View record of payments'}
              </p>
            </div>
            <div className="flex bg-gray-100 p-1 rounded-lg self-start">
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium rounded-md transition ${activeTab === 'pending' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Pending ({pendingFines.length})
              </button>
              <button
                onClick={() => setActiveTab('paid')}
                className={`px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-medium rounded-md transition ${activeTab === 'paid' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Paid ({paidFines.length})
              </button>
            </div>
          </div>

          <div className="overflow-x-auto w-full max-h-[500px] sm:max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead className="sticky top-0 bg-white z-10 shadow-sm">
                  <tr className="border-b border-gray-100">
                    <th className="pb-3 text-xs sm:text-sm font-medium text-gray-500">Fine ID</th>
                    <th className="pb-3 text-xs sm:text-sm font-medium text-gray-500">Member</th>
                    <th className="pb-3 text-xs sm:text-sm font-medium text-gray-500">Book</th>
                    <th className="pb-3 text-xs sm:text-sm font-medium text-gray-500">Reason</th>
                    <th className="pb-3 text-xs sm:text-sm font-medium text-gray-500 text-right">Amount</th>
                    <th className="pb-3 text-xs sm:text-sm font-medium text-gray-500 pl-4">Status</th>
                    <th className="pb-3 text-xs sm:text-sm font-medium text-gray-500 text-right pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {(isLoading && fines.length === 0) ? (
                    <TableSkeleton rows={8} columns={6} />
                  ) : displayedFines.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-xs sm:text-sm text-gray-400 bg-gray-50/50 rounded-lg">
                        {searchQuery ? 'No fines found matching search.' : 'No fines found in system.'}
                      </td>
                    </tr>
                  ) : (
                    displayedFines.map((fine: Fine) => {
                      const status = getStatusDisplay(fine.status);
                      const memberInfo = getMemberInfo(fine);
                      const bookTitle = getBookTitle(fine);

                      return (
                        <tr
                          key={fine._id || fine.id}
                          onClick={() => handleRowClick(fine.memberId)}
                          className={`border-b border-gray-50 hover:bg-blue-50/50 cursor-pointer transition ${selectedMemberId === fine.memberId ? 'bg-blue-50' : ''}`}
                        >
                          <td className="py-4 text-xs sm:text-sm text-gray-800 font-medium">{(fine._id || fine.id || '').slice(-6) || 'Manual'}</td>
                          <td className="py-4">
                            <div className="flex flex-col">
                              <span className="text-xs sm:text-sm text-blue-600 font-semibold">{memberInfo.name}</span>
                              {memberInfo.id && memberInfo.id.length <= 20 && (
                                <span className="text-[10px] text-gray-500">{memberInfo.id}</span>
                              )}
                            </div>
                          </td>
                          <td className="py-4">
                            <span className="text-xs sm:text-sm text-gray-700 block max-w-[120px] sm:max-w-[150px] truncate" title={bookTitle}>
                              {bookTitle}
                            </span>
                          </td>
                          <td className="py-4 text-xs sm:text-sm text-gray-600">{fine.reason}</td>
                          <td className="py-4 text-xs sm:text-sm text-gray-800 font-medium text-right">₹{fine.amount.toFixed(2)}</td>
                          <td className="py-4 pl-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium ${status.className}`}>
                            {status.text}
                          </span>
                        </td>
                        <td className="py-4 text-right pr-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                window.open(`http://localhost:3000/library/payments/fines/${fine._id || fine.id}/invoice`, '_blank');
                              }}
                              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                              title="Print Invoice"
                            >
                              <Printer size={14} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingFine(fine);
                                setCreateMemberId(fine.memberId);
                                setCreateBookId(fine.bookId || '');
                                setCreateIssueId(fine.issueId || '');
                                setCreateAmount(fine.amount.toString());
                                setCreateReason(fine.reason);
                                setShowCreateModal(true);
                              }}
                              className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition"
                              title="Edit Fine"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (window.confirm('Are you sure you want to delete this fine?')) {
                                  const api = new Client();
                                  api.admin.payment.deleteFine(fine._id || fine.id).then(() => {
                                    dispatch(fetchAllSystemFines({ page: 1, limit: 1000 }));
                                  });
                                }
                              }}
                              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Delete Fine"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                  )}
                </tbody>
            </table>
          </div>
        </div>

        {/* Right Panel: Payment Panel */}
        <div className="flex flex-col">
          <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 border border-[#0000001A] h-full flex flex-col">
            <div className="flex flex-wrap justify-between items-center mb-6 gap-3">
              <h2 className="font-semibold text-gray-800 text-base sm:text-lg" style={{ ...FONTS.Boldtext }}>Payment Panel</h2>
              <button
                onClick={() => {
                  setCreateMemberId(selectedMemberId || '');
                  setShowCreateModal(true);
                }}
                className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-green-700 transition flex items-center gap-2"
              >
                <Plus size={14} />
                Create Fine 
              </button>
            </div>

            {!displayMember ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4 opacity-70">
                <Receipt size={40} className="text-gray-300 mb-4" />
                <h3 className="text-gray-600 text-sm font-medium mb-1">No Member Selected</h3>
                <p className="text-xs text-gray-400">Click on any row to view details and process payment.</p>
              </div>
            ) : (
              <div className="animate-in fade-in duration-300">
                <div className={`mb-6 border rounded-xl p-3 sm:p-4 ${activeTab === 'pending' ? 'bg-blue-50 border-blue-100' : 'bg-green-50 border-green-100'}`}>
                  <div className={`flex items-center gap-2 font-medium text-sm sm:text-base mb-1 ${activeTab === 'pending' ? 'text-blue-900' : 'text-green-900'}`}>
                    <User size={16} className={activeTab === 'pending' ? 'text-blue-600' : 'text-green-600'} />
                    <span className="truncate">{displayMember.name}</span>
                    {displayMember.memberId && displayMember.memberId.length <= 20 && (
                      <span className="opacity-60 font-normal text-xs">({displayMember.memberId})</span>
                    )}
                  </div>
                  {displayMember.email && (
                    <div className={`text-[10px] sm:text-xs ml-6 truncate ${activeTab === 'pending' ? 'text-blue-700/80' : 'text-green-700/80'}`}>
                      {displayMember.email} {displayMember.phone && `• ${displayMember.phone}`}
                    </div>
                  )}
                </div>

                {activeTab === 'pending' ? (
                  <>
                    <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-1">Pending Fines ({selectedMemberFines.length})</h3>
                    <div className="text-2xl sm:text-3xl font-bold text-red-500 mb-6 tracking-tight">
                      ₹{totalPendingAmount.toFixed(2)}
                    </div>

                    {selectedMemberFines.length > 0 ? (
                      <div className="border border-[#0000001A] rounded-xl p-4 sm:p-5 bg-gray-50/50">
                        <h4 className="font-semibold text-gray-800 text-sm mb-4" style={{ ...FONTS.Boldtext }}>Payment Form</h4>

                        <div className="space-y-4 mb-5">
                          <div>
                            <label className="block text-[10px] font-medium text-gray-500 mb-1">Payment Method</label>
                            <div className="relative">
                              <select
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value as 'CASH' | 'UPI' | 'CARD')}
                                className="w-full appearance-none border border-gray-200 rounded-lg p-2 text-xs sm:text-sm text-gray-800 bg-white outline-none focus:border-blue-500 cursor-pointer shadow-sm"
                              >
                                <option value="CASH">CASH</option>
                                <option value="UPI">UPI</option>
                                <option value="CARD">CARD</option>
                              </select>
                              <ChevronDown size={14} className="absolute right-3 top-2.5 text-gray-500 pointer-events-none" />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-medium text-gray-500 mb-1">Reference ID</label>
                            <input
                              type="text"
                              placeholder={paymentMethod === 'CASH' ? 'Optional' : 'Required'}
                              value={referenceId}
                              onChange={(e) => setReferenceId(e.target.value)}
                              className="w-full border border-gray-200 rounded-lg p-2 text-xs sm:text-sm outline-none focus:border-blue-500 bg-white placeholder-gray-400 shadow-sm"
                            />
                            {paymentMethod !== 'CASH' && (
                              <p className="text-[10px] text-red-500 mt-1">Required for UPI/CARD</p>
                            )}
                          </div>
                        </div>

                        <button
                          onClick={handleProcessPayment}
                          disabled={isLoading || totalPendingAmount === 0}
                          className="w-full py-2.5 rounded-lg text-white text-xs sm:text-sm font-medium transition hover:shadow-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center bg-blue-600 shadow-sm"
                        >
                          {isLoading ? 'Processing...' : `Pay ₹${totalPendingAmount.toFixed(2)}`}
                        </button>
                      </div>
                    ) : (
                      <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-center">
                        <p className="text-green-700 text-xs sm:text-sm font-medium">No pending fines!</p>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-3">History ({selectedMemberPaidFines.length})</h3>
                    <div className="space-y-3 max-h-75 sm:max-h-100 overflow-y-auto pr-1">
                      {selectedMemberPaidFines.length > 0 ? (
                        selectedMemberPaidFines.map((fine: Fine) => (
                          <div key={fine._id || fine.id} className="border border-[#0000001A] rounded-xl p-3 bg-white shadow-sm">
                            <div className="flex justify-between items-start mb-2">
                              <div className="min-w-0">
                                <p className="font-semibold text-gray-800 text-xs truncate">{fine.reason}</p>
                                <p className="text-[9px] text-gray-400 font-mono truncate">{fine._id || fine.id}</p>
                              </div>
                              <span className="text-green-600 font-bold text-xs shrink-0">₹{fine.amount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center text-[9px]">
                              <span className="text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded truncate max-w-[80px]">
                                {fine.paymentMethod || 'SUCCESS'}
                              </span>
                              <span className="text-gray-400 truncate max-w-25">
                                {fine.referenceId ? `Ref: ${fine.referenceId}` : ''}
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-center py-8 text-gray-400 text-xs italic">No history found</p>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Fine Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl p-5 sm:p-6 w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                {editingFine ? 'Edit Fine Record' : 'Create Manual Fine'}
              </h3>
              <button onClick={() => { setShowCreateModal(false); setEditingFine(null); }} className="text-gray-400 hover:text-gray-600 p-1">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-medium text-gray-500 mb-1.5">Member Information</label>
                <div className="relative">
                  {(() => {
                    const m = getMemberFromId(createMemberId);
                    return m ? (
                      <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-lg p-2.5 px-3 shadow-sm animate-in fade-in slide-in-from-top-1 duration-200">
                        <div className="flex items-center gap-3">
                          <div className="bg-blue-600 text-white p-2 rounded-lg shrink-0">
                            <User size={14} />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="text-sm font-bold text-blue-900 leading-tight truncate">{m.name}</span>
                            {m.memberId && m.memberId.length <= 20 && (
                              <span className="text-[10px] text-blue-600/70 font-medium">{m.memberId}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <input
                          type="text"
                          value={createMemberId}
                          onChange={(e) => setCreateMemberId(e.target.value)}
                          placeholder="ID or Email..."
                          className="w-full border border-gray-200 rounded-lg p-2.5 pl-9 text-xs sm:text-sm outline-none focus:border-blue-500 shadow-sm"
                        />
                        <Search size={16} className="absolute left-3 top-3 text-gray-400" />
                      </div>
                    );
                  })()}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-medium text-gray-500 mb-1.5">Target Book</label>
                {memberRecentBooks.length > 0 ? (
                  <div className="relative">
                    <select
                      value={createBookId}
                      onChange={(e) => {
                        const bookId = e.target.value;
                        setCreateBookId(bookId);
                        const issue = memberRecentBooks.find(i => (i.bookId || i.book?._id) === bookId);
                        if (issue) setCreateIssueId(issue._id);
                        else setCreateIssueId('');
                      }}
                      className="w-full appearance-none border border-gray-200 rounded-lg p-2.5 text-xs sm:text-sm text-gray-800 bg-white outline-none focus:border-blue-500 cursor-pointer shadow-sm"
                    >
                      <option value="">Select Recent Activity</option>
                      {memberRecentBooks.map((issue: any) => {
                        const bookId = issue.bookId || issue.book?._id;
                        const bookTitle = booksMap[bookId] || issue.book?.title || 'Unknown Book';
                        return (
                          <option key={issue._id} value={bookId}>
                            {bookTitle} ({issue.status})
                          </option>
                        );
                      })}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-3.5 text-gray-500 pointer-events-none" />
                  </div>
                ) : (
                  <input
                    type="text"
                    value={createBookId}
                    onChange={(e) => setCreateBookId(e.target.value)}
                    placeholder="Enter Book ID"
                    className="w-full border border-gray-200 rounded-lg p-2.5 text-xs sm:text-sm outline-none focus:border-blue-500 shadow-sm"
                  />
                )}
                {bookPrice !== null && (
                  <p className="text-[10px] text-blue-600 mt-1 font-medium">Price detected: ₹{bookPrice.toFixed(2)}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-medium text-gray-500 mb-1.5">Amount (₹)</label>
                  <input
                    type="number"
                    value={createAmount}
                    onChange={(e) => setCreateAmount(e.target.value)}
                    placeholder="0.00"
                    className="w-full border border-gray-200 rounded-lg p-2.5 text-xs sm:text-sm outline-none focus:border-blue-500 shadow-sm"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-medium text-gray-500 mb-1.5">Reason</label>
                  <div className="relative">
                    <select
                      value={createReason}
                      onChange={(e) => setCreateReason(e.target.value)}
                      className="w-full appearance-none border border-gray-200 rounded-lg p-2.5 text-xs sm:text-sm text-gray-800 bg-white outline-none focus:border-blue-500 cursor-pointer shadow-sm"
                    >
                      <option value="">Select</option>
                      <option value="LOST">LOST</option>
                      <option value="DAMAGE">DAMAGE</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-3.5 text-gray-500 pointer-events-none" />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-xs sm:text-sm font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateFine}
                  disabled={isLoading}
                  className="flex-1 py-2.5 rounded-lg bg-green-600 text-white text-xs sm:text-sm font-medium hover:bg-green-700 disabled:opacity-50 shadow-sm"
                >
                  {isLoading ? 'Creating...' : 'Create Fine'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinePayments;
