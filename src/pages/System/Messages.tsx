import React, { useEffect, useState } from 'react';
import { Mail, User, Phone, Calendar, CheckCircle, Clock, Trash2, ChevronRight, MessageSquare, Search, Send, ArrowLeft, Filter, Inbox, ExternalLink } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/redux';
import { fetchContactMessages, updateMessageStatus, sendReply } from '../../store/slices/contactSlice';
import ListSkeleton from '../../components/shared/ListSkeleton';
import toast from 'react-hot-toast';

const Messages = () => {
  const dispatch = useAppDispatch();
  const { messages, isLoading } = useAppSelector((state) => state.contact);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'unread' | 'read'>('unread');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    dispatch(fetchContactMessages());
  }, [dispatch]);

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await dispatch(updateMessageStatus({ id, status })).unwrap();
      if (selectedMessage?._id === id) {
        setSelectedMessage((prev: any) => ({ ...prev, status }));
      }
    } catch (err: any) {
      const errorMsg = typeof err === 'string' ? err : (err?.message || "Failed to update status");
      toast.error(errorMsg);
    }
  };

  const handleSendReply = async () => {
    if (!replyText.trim()) return;
    try {
      setIsSending(true);
      await dispatch(sendReply({ id: selectedMessage._id, message: replyText })).unwrap();
      toast.success("Reply sent successfully via email!");
      setReplyText('');
      setSelectedMessage((prev: any) => ({ ...prev, status: 'replied' }));
    } catch (err: any) {
      const errorMsg = typeof err === 'string' ? err : (err?.message || "Failed to send reply");
      toast.error(errorMsg);
    } finally {
      setIsSending(false);
    }
  };

  const handleSelectMessage = (msg: any) => {
    setSelectedMessage(msg);
    setReplyText('');
    if (msg.status === 'unread') {
      handleStatusUpdate(msg._id, 'read');
    }
  };

  const filteredMessages = messages
    .filter(m => {
      const matchesTab = activeTab === 'unread' ? m.status === 'unread' : (m.status === 'read' || m.status === 'replied');
      const matchesSearch = 
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        m.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.email.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  if (isLoading && messages.length === 0) {
    return (
      <div className="p-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
           <div className="w-12 h-12 bg-gray-100 rounded-2xl animate-pulse"></div>
           <div className="space-y-2">
             <div className="w-48 h-6 bg-gray-100 rounded-lg animate-pulse"></div>
             <div className="w-32 h-4 bg-gray-100 rounded-lg animate-pulse"></div>
           </div>
        </div>
        <ListSkeleton count={6} />
      </div>
    );
  }

  const unreadCount = messages.filter(m => m.status === 'unread').length;

  return (
    <div className="h-[calc(100vh-80px)] bg-gray-50/50 flex flex-col">
      {/* Top Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100">
            <Inbox className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Visitor Inquiries</h1>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Communication Center</p>
          </div>
        </div>

        <div className="flex items-center bg-gray-100/80 p-1 rounded-xl border border-gray-200">
          <button
            onClick={() => setActiveTab('unread')}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${
              activeTab === 'unread'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            New Messages
            {unreadCount > 0 && (
              <span className="ml-2 bg-indigo-600 text-white px-2 py-0.5 rounded-full text-[10px] font-black">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('read')}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${
              activeTab === 'read'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Archive
          </button>
        </div>
      </div>

      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar: List */}
        <div className={`w-full lg:w-[400px] border-r border-gray-200 bg-white flex flex-col shrink-0 ${selectedMessage ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div className="flex-grow overflow-y-auto custom-scrollbar">
            {filteredMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <Mail className="text-gray-300" size={32} />
                </div>
                <p className="text-gray-400 text-sm font-medium">No messages found in {activeTab}</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {filteredMessages.map((msg) => (
                  <div
                    key={msg._id}
                    onClick={() => handleSelectMessage(msg)}
                    className={`p-5 cursor-pointer transition-all border-l-4 ${
                      selectedMessage?._id === msg._id
                        ? 'border-indigo-600 bg-indigo-50/30'
                        : 'border-transparent hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className={`text-sm truncate pr-4 ${msg.status === 'unread' ? 'font-black text-gray-900' : 'font-semibold text-gray-600'}`}>
                        {msg.subject}
                      </h4>
                      <span className="text-[10px] text-gray-400 font-bold whitespace-nowrap uppercase tracking-tighter">
                        {new Date(msg.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500 shrink-0">
                        {msg.name.charAt(0)}
                      </div>
                      <p className="text-xs text-gray-500 font-medium truncate">{msg.name}</p>
                    </div>
                    <p className="text-xs text-gray-400 line-clamp-1 leading-relaxed">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content: View */}
        <div className={`flex-grow bg-white flex flex-col min-w-0 ${!selectedMessage ? 'hidden lg:flex' : 'flex'}`}>
          {selectedMessage ? (
            <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
              {/* Message Header */}
              <div className="p-6 border-b border-gray-100 bg-white sticky top-0 z-10">
                <div className="flex items-center gap-4 mb-6 lg:hidden">
                  <button 
                    onClick={() => setSelectedMessage(null)}
                    className="p-2 hover:bg-gray-100 rounded-xl transition-colors text-gray-500"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <span className="font-bold text-gray-900">Back to Inbox</span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-700 font-black text-xl shrink-0 border-2 border-white shadow-sm">
                      {selectedMessage.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-2xl font-black text-gray-900 leading-tight mb-1 truncate">
                        {selectedMessage.subject}
                      </h2>
                      <div className="flex flex-wrap items-center gap-y-1 gap-x-4">
                        <div className="flex items-center gap-1.5 text-sm text-gray-700 font-bold">
                          {selectedMessage.name}
                        </div>
                        <div className="hidden md:block w-1 h-1 bg-gray-300 rounded-full"></div>
                        <div className="text-sm text-gray-500 font-medium">{selectedMessage.email}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-[11px] text-gray-400 font-bold uppercase tracking-widest bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                    <Clock size={12} />
                    {new Date(selectedMessage.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Message Content */}
              <div className="flex-grow p-6 lg:p-10 overflow-y-auto bg-gray-50/30">
                <div className="max-w-4xl mx-auto space-y-6">
                   <div className="flex flex-wrap gap-3">
                      {selectedMessage.phone && (
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-100 rounded-xl text-xs font-bold text-gray-600 shadow-sm">
                          <Phone size={14} className="text-indigo-500" />
                          {selectedMessage.phone}
                        </div>
                      )}
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-100 rounded-xl text-xs font-bold text-gray-600 shadow-sm">
                        <Mail size={14} className="text-indigo-500" />
                        {selectedMessage.email}
                      </div>
                   </div>

                   <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm leading-relaxed text-gray-800 text-base whitespace-pre-wrap relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600"></div>
                      {selectedMessage.message}
                   </div>
                </div>
              </div>

              {/* Footer Actions / Reply Box */}
              <div className="p-6 border-t border-gray-100 bg-white shrink-0">
                <div className="max-w-4xl mx-auto space-y-4">
                  {selectedMessage.status === 'replied' ? (
                    <div className="space-y-4">
                      <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center gap-3 text-green-700 text-sm font-bold">
                         <CheckCircle size={18} />
                         This message has been replied to.
                      </div>
                      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm relative">
                        <div className="absolute -top-3 left-6 px-3 bg-indigo-50 text-[10px] font-bold text-indigo-600 uppercase tracking-widest border border-indigo-100 rounded-full">
                          Your Reply
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                          {selectedMessage.replyMessage}
                        </p>
                        <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase">
                          <span>Replied via System</span>
                          <span>{selectedMessage.repliedAt ? new Date(selectedMessage.repliedAt).toLocaleString() : ''}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <textarea
                        placeholder="Type your reply here..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all min-h-[120px] resize-none"
                      />
                      <div className="flex items-center justify-between">
                        <button
                          onClick={handleSendReply}
                          disabled={isSending || !replyText.trim()}
                          className="flex items-center gap-3 px-8 py-3.5 bg-indigo-600 text-white text-sm font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none"
                        >
                          {isSending ? (
                             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          ) : (
                            <Send size={18} />
                          )}
                          {isSending ? 'Sending...' : 'Send Reply via Email'}
                        </button>
                        
                        <div className="flex items-center gap-2">
                           <a
                              href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                              className="p-3.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all border border-transparent hover:border-indigo-100"
                              title="Open in Email App"
                            >
                              <ExternalLink size={20} />
                            </a>
                            <button className="p-3.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all border border-transparent hover:border-red-100 group">
                              <Trash2 size={20} className="group-hover:scale-110 transition-transform" />
                            </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-gray-50/30">
              <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mb-8 shadow-xl shadow-gray-200/50 text-indigo-600 border border-gray-50">
                <MessageSquare size={40} />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3 tracking-tight">Your Communication Hub</h3>
              <p className="text-sm text-gray-500 max-w-sm font-medium leading-relaxed">
                Select an inquiry from the sidebar to view details, contact the visitor, and manage your library communications.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;

