/* eslint-disable @typescript-eslint/no-explicit-any */
import httpClient from "./httpClient";
import { API_END_POINTS } from "./httpEndpoints";

class Client {
  admin = {
    auth: {
      login: (data: any) => httpClient.post(API_END_POINTS.auth.login, data),
      register: (data: any) => httpClient.post(API_END_POINTS.auth.register, data),
      refreshToken: () => httpClient.post(API_END_POINTS.auth.refreshToken, {}),
      logout: () => httpClient.post(API_END_POINTS.auth.logout, {}),
    },

    dashboard: {
      statCards: () => httpClient.get(API_END_POINTS.dashboard.statCards),
      recentBooks: () => httpClient.get(API_END_POINTS.dashboard.recentBooks),
      overdueBooks: () => httpClient.get(API_END_POINTS.dashboard.overdueBooks),
      pendingRequests: () => httpClient.get(API_END_POINTS.dashboard.pendingRequests),
      pending: () => httpClient.get(API_END_POINTS.dashboard.pending),
    },

    staff: {
      login: (data: any) => httpClient.post(API_END_POINTS.staff.login, data),
      getAll: (params?: any) => httpClient.get(API_END_POINTS.staff.getAll, params),
      getById: (id: string) => httpClient.get(API_END_POINTS.staff.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.staff.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.staff.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.staff.delete.replace(":id", id)),
      getStats: () => httpClient.get(API_END_POINTS.staff.getStats),
    },

    members: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.members.getAll, params),
      getById: (id: string) => httpClient.get(API_END_POINTS.members.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.members.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.members.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.members.delete.replace(":id", id)),
    },

    books: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.books.getAll, params),
      getById: (id: string) => httpClient.get(API_END_POINTS.books.getById.replace(":id", id)),
      search: (query: string, params?: any) => httpClient.get(`${API_END_POINTS.books.search}?q=${query}`, params),
      getByCategory: (category: string, params?: any) => httpClient.get(API_END_POINTS.books.getByCategory.replace(":category", category), params),
      create: (data: any) => httpClient.post(API_END_POINTS.books.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.books.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.books.delete.replace(":id", id)),
      createReview: (data: any) => httpClient.post(API_END_POINTS.books.createReview, data),
      getReviews: (bookId: string) => httpClient.get(API_END_POINTS.books.getReviews.replace(":bookId", bookId)),
      getCategories: () => httpClient.get(API_END_POINTS.books.categories),
      getCopies: (id: string) => httpClient.get(API_END_POINTS.books.getCopies.replace(":id", id)),
      getConfig: () => httpClient.get(API_END_POINTS.books.config),
      updateConfig: (data: any) => httpClient.patch(API_END_POINTS.books.config, data),
    },

    bookRequests: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.bookRequests.getAll, params),
      getById: (id: string) => httpClient.get(API_END_POINTS.bookRequests.getById.replace(":id", id)),
      getPending: () => httpClient.get(API_END_POINTS.bookRequests.getPending),
      create: (data: any) => httpClient.post(API_END_POINTS.bookRequests.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.bookRequests.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.bookRequests.delete.replace(":id", id)),
      approve: (id: string, data?: any) => httpClient.update(API_END_POINTS.bookRequests.approve.replace(":id", id), data),
      reject: (id: string) => httpClient.update(API_END_POINTS.bookRequests.reject.replace(":id", id), {}),
    },

    issueBooks: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.issueBooks.getAll, params),
      getById: (id: string) => httpClient.get(API_END_POINTS.issueBooks.getById.replace(":id", id)),
      getRecent: () => httpClient.get(API_END_POINTS.issueBooks.get),
      getOverdue: (params?: any) => httpClient.get(API_END_POINTS.issueBooks.getOverdue, params),
      getAllOverdue: () => httpClient.get(API_END_POINTS.issueBooks.getAllOverdue),
      getByDateCount: () => httpClient.get(API_END_POINTS.issueBooks.getbydatecount),
      create: (data: any) => httpClient.post(API_END_POINTS.issueBooks.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.issueBooks.update.replace(":id", id), data),
      return: (id: string, data: any = {}) => httpClient.update(API_END_POINTS.issueBooks.return.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.issueBooks.delete.replace(":id", id)),
      getByMember: (memberId: string, params?: any) => httpClient.get(API_END_POINTS.issueBooks.getByMember.replace(":memberId", memberId), params),
    },

    damageReports: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.damageReports.getAll, params),
      approve: (reportId: string) => httpClient.update(API_END_POINTS.damageReports.approve.replace(":reportId", reportId), {}),
      reject: (reportId: string) => httpClient.update(API_END_POINTS.damageReports.reject.replace(":reportId", reportId), {}),
    },

    renewals: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.renewals.getAll, params),
      getById: (id: string) => httpClient.get(API_END_POINTS.renewals.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.renewals.create, data),
      approve: (id: string) => httpClient.update(API_END_POINTS.renewals.approve.replace(":id", id), {}),
      reject: (id: string) => httpClient.update(API_END_POINTS.renewals.reject.replace(":id", id), {}),
      delete: (id: string) => httpClient.delete(API_END_POINTS.renewals.delete.replace(":id", id)),
    },

    reports: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.reports.getAll, params),
      dailyIssueReturn: (params?: any) => httpClient.get(API_END_POINTS.reports.dailyIssueReturn, params),
      overdue: (params?: any) => httpClient.get(API_END_POINTS.reports.overdue, params),
      rackInventory: (params?: any) => httpClient.get(API_END_POINTS.reports.rackInventory, params),
      rackInventoryByNumber: (rackNumber: string, params?: any) => httpClient.get(API_END_POINTS.reports.rackInventoryByNumber.replace(":rackNumber", rackNumber), params),
      memberActivity: (params?: any) => httpClient.get(API_END_POINTS.reports.memberActivity, params),
<<<<<<< HEAD
      overview: (params?: any) => httpClient.get(API_END_POINTS.reports.overview, params),
      staff: (params?: any) => httpClient.get(API_END_POINTS.reports.staff, params),
      books: (params?: any) => httpClient.get(API_END_POINTS.reports.books, params),
      members: (params?: any) => httpClient.get(API_END_POINTS.reports.members, params),
      payments: (params?: any) => httpClient.get(API_END_POINTS.reports.payments, params),
      requests: (params?: any) => httpClient.get(API_END_POINTS.reports.requests, params),
      reviews: (params?: any) => httpClient.get(API_END_POINTS.reports.reviews, params),
=======
      staffPerformance: (params?: any) => httpClient.get(API_END_POINTS.reports.staffPerformance, params),
      booksPerformance: (params?: any) => httpClient.get(API_END_POINTS.reports.booksPerformance, params),
      membersPerformance: (params?: any) => httpClient.get(API_END_POINTS.reports.membersPerformance, params),
      payments: (params?: any) => httpClient.get(API_END_POINTS.reports.payments, params),
      requests: (params?: any) => httpClient.get(API_END_POINTS.reports.requests, params),
      reviews: (params?: any) => httpClient.get(API_END_POINTS.reports.reviews, params),
      issuesOverview: (params?: any) => httpClient.get(API_END_POINTS.reports.issuesOverview, params),
      booksOverview: (params?: any) => httpClient.get(API_END_POINTS.reports.booksOverview, params),
      membersOverview: (params?: any) => httpClient.get(API_END_POINTS.reports.membersOverview, params),
      paymentsOverview: (params?: any) => httpClient.get(API_END_POINTS.reports.paymentsOverview, params),
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
    },

    racks: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.racks.getAll, params),
      getByNumber: (rackNumber: string) => httpClient.get(API_END_POINTS.racks.getByNumber.replace(":rackNumber", rackNumber)),
    },

    activities: {
      recent: () => httpClient.get(API_END_POINTS.activities.recent),
      getLogs: (params?: any) => httpClient.get(API_END_POINTS.activities.getLogs, params),
      createLog: (data: any) => httpClient.post(API_END_POINTS.activities.createLog, data),
    },

    notifications: {
      sendDueReminders: () => httpClient.post(API_END_POINTS.notifications.sendDueReminders, {}),
      sendOverdue: () => httpClient.post(API_END_POINTS.notifications.sendOverdue, {}),
    },

    profile: {
      getProfile: () => httpClient.get(API_END_POINTS.profile.getProfile),
      updateProfile: (data: any) => httpClient.update(API_END_POINTS.profile.updateProfile, data),
    },

    memberNotifications: {
      getAll: (params?: any) => httpClient.get(API_END_POINTS.memberNotifications.getAll, params),
      getUnread: () => httpClient.get(API_END_POINTS.memberNotifications.getUnread),
      markAsRead: (id: string) => httpClient.post(API_END_POINTS.memberNotifications.markAsRead.replace(":id", id), {}),
      markAllRead: () => httpClient.post(API_END_POINTS.memberNotifications.markAllRead, {}),
      subscribePush: (subscription: any) => httpClient.post(API_END_POINTS.memberNotifications.subscribePush, subscription),
    },

    reviews: {
      getReviewsByBookId: (id: string, params?: any) => httpClient.get(API_END_POINTS.Reviews.getById.replace(":id", id), params),
      deleteReview: (id: string) => httpClient.delete(API_END_POINTS.Reviews.delete.replace(":id", id)),
    },

    payment: {
      getMemberFines: (memberId: string, params?: any) => httpClient.get(API_END_POINTS.payment.getall.replace(":memberId", memberId), params),
      getAllFines: (params?: any) => httpClient.get(API_END_POINTS.payment.getAll, params),
      createFine: (data: any) => httpClient.post(API_END_POINTS.payment.lostdamage, data),
      payFine: (id: string, data: any) => httpClient.post(API_END_POINTS.payment.cashpayment.replace(":id", id), data),
      updateFine: (id: string, data: any) => httpClient.post(API_END_POINTS.payment.update.replace(":id", id), data),
      deleteFine: (id: string) => httpClient.post(API_END_POINTS.payment.delete.replace(":id", id), {}),
    },

    contact: {
      getAllMessages: () => httpClient.get(API_END_POINTS.contact.messages),
      updateMessageStatus: (id: string, status: string) => httpClient.patch(API_END_POINTS.contact.updateStatus.replace(":id", id), { status }),
      getLibraryInfo: () => httpClient.get(API_END_POINTS.contact.getInfo),
      updateLibraryInfo: (data: any) => httpClient.patch(API_END_POINTS.contact.updateInfo, data),
      sendReply: (id: string, message: string) => httpClient.post(API_END_POINTS.contact.reply.replace(":id", id), { message }),
    },
    
    systemConfig: {
      get: () => httpClient.get('/library/members/system-config'),
      update: (data: any) => httpClient.patch('/library/members/system-config', data),
    },

    libraryConfig: {
      get: () => httpClient.get('/library/books/config'),
      update: (data: any) => httpClient.patch('/library/books/config', data),
    }
  };
}

export default Client;
