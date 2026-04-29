import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchMemberNotifications, 
  markNotificationAsRead, 
  markAllNotificationsAsRead 
} from '../../features/Notifications/thunks';
import type { AppDispatch, RootState } from '../../store/store';
import { FONTS } from '../../uiconstants/constants';
import { CheckCheck, Circle, Bell } from 'lucide-react';
import toast from 'react-hot-toast';
import Loader from '../../components/shared/Loader';
import ListSkeleton from '../../components/shared/ListSkeleton';

const NotificationsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { notifications, isLoading } = useSelector((state: RootState) => state.notifications);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    const loadNotifications = async () => {
      await dispatch(fetchMemberNotifications());
      setHasFetched(true);
    };
    loadNotifications();
  }, [dispatch]);

  const handleMarkAsRead = async (id: string, read: boolean) => {
    if (read) return;
    try {
      await dispatch(markNotificationAsRead(id)).unwrap();
    } catch {
      toast.error('Failed to mark as read');
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await dispatch(markAllNotificationsAsRead()).unwrap();
      toast.success('All notifications marked as read');
      dispatch(fetchMemberNotifications());
    } catch {
      toast.error('Failed to mark all as read');
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('en-GB', { 
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    }).format(date);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="p-6 max-w-4xl mx-auto mt-4">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-blue-50 text-blue-600 p-3 rounded-xl border border-blue-100">
            <Bell className="w-6 h-6" />
          </div>
          <div>
            <h1 style={{ ...FONTS.header }} className="text-2xl font-bold text-gray-800">
              Your Notifications
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              You have {unreadCount} unread message{unreadCount !== 1 && 's'}.
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 shadow-sm rounded-lg text-sm font-medium hover:bg-gray-50 text-gray-700 transition-colors"
          >
            <CheckCheck className="w-4 h-4 text-green-500" />
            Mark all read
          </button>
        )}
      </div>

      <div className="space-y-4">
        {(isLoading && notifications.length === 0) ? (
          <ListSkeleton count={4} />
        ) : notifications.length === 0 ? (
          <div className="text-center p-12 bg-white rounded-xl border border-gray-100">
            <Bell className="w-12 h-12 mx-auto text-gray-200 mb-4" />
            <p className="text-gray-500">You don't have any notifications right now.</p>
          </div>
        ) : (
          notifications.map((notification, index) => (
            <div
              key={`${notification._id}-${index}`}
              onClick={() => handleMarkAsRead(notification._id, notification.read)}
              className={`p-5 rounded-xl border transition-all cursor-pointer flex gap-4 ${
                notification.read 
                  ? 'bg-white border-gray-100' 
                  : 'bg-blue-50/50 border-blue-100 shadow-sm'
              }`}
            >
              <div className="pt-1">
                {notification.read ? (
                  <Circle className="w-3 h-3 text-gray-300" />
                ) : (
                  <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`text-base ${notification.read ? 'text-gray-700 font-medium' : 'text-gray-900 font-semibold'}`}>
                    {notification.title || (notification.type === 'Overdue' ? 'Overdue Notice' : 'System Notification')}
                  </h3>
                  <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
                    {formatDate(notification.createdAt)}
                  </span>
                </div>
                <p className={`text-sm ${notification.read ? 'text-gray-500' : 'text-gray-700'}`}>
                  {notification.message}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
