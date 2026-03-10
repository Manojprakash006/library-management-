/* eslint-disable @typescript-eslint/no-explicit-any */
import httpClient from "./httpClient";
import { API_END_POINTS } from "./httpEndpoints";

class Client {
  admin = {
    // 1. Authentication
    auth: {
      login: (data: any) => httpClient.post(API_END_POINTS.auth.login, data),
      register: (data: any) => httpClient.post(API_END_POINTS.auth.register, data),
      refreshToken: () => httpClient.post(API_END_POINTS.auth.refreshToken, {}),
      logout: () => httpClient.post(API_END_POINTS.auth.logout, {}),
    },

    // 2. Dashboard
    dashboard: {
      statCards: () => httpClient.get(API_END_POINTS.dashboard.statCards),
      recentBooks: () => httpClient.get(API_END_POINTS.dashboard.recentBooks),
      overdueBooks: () => httpClient.get(API_END_POINTS.dashboard.overdueBooks),
      pendingRequests: () => httpClient.get(API_END_POINTS.dashboard.pendingRequests),
      pending: () => httpClient.get(API_END_POINTS.dashboard.pending),
    },

    // 3. Staff Management
    staff: {
      login: (data: any) => httpClient.post(API_END_POINTS.staff.login, data),
      getAll: () => httpClient.get(API_END_POINTS.staff.getAll),
      getById: (id: string) => httpClient.get(API_END_POINTS.staff.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.staff.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.staff.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.staff.delete.replace(":id", id)),
    },

    // 4. Member Management
    members: {
      getAll: () => httpClient.get(API_END_POINTS.members.getAll),
      getById: (id: string) => httpClient.get(API_END_POINTS.members.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.members.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.members.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.members.delete.replace(":id", id)),
    },

    // 5. Book Management
    books: {
      getAll: () => httpClient.get(API_END_POINTS.books.getAll),
      getById: (id: string) => httpClient.get(API_END_POINTS.books.getById.replace(":id", id)),
      search: (query: string) => httpClient.get(`${API_END_POINTS.books.search}?q=${query}`),
      getByCategory: (category: string) => httpClient.get(API_END_POINTS.books.getByCategory.replace(":category", category)),
      create: (data: any) => httpClient.post(API_END_POINTS.books.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.books.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.books.delete.replace(":id", id)),
      createReview: (data: any) => httpClient.post(API_END_POINTS.books.createReview, data),
      getReviews: (bookId: string) => httpClient.get(API_END_POINTS.books.getReviews.replace(":bookId", bookId)),
    },

    // 6. Book Requests
    bookRequests: {
      getAll: () => httpClient.get(API_END_POINTS.bookRequests.getAll),
      getById: (id: string) => httpClient.get(API_END_POINTS.bookRequests.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.bookRequests.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.bookRequests.update.replace(":id", id), data),
      delete: (id: string) => httpClient.delete(API_END_POINTS.bookRequests.delete.replace(":id", id)),
      approve: (id: string) => httpClient.update(API_END_POINTS.bookRequests.approve.replace(":id", id), {}),
      reject: (id: string) => httpClient.update(API_END_POINTS.bookRequests.reject.replace(":id", id), {}),
    },

    // 7. Issue Books
    issueBooks: {
      getAll: () => httpClient.get(API_END_POINTS.issueBooks.getAll),
      getById: (id: string) => httpClient.get(API_END_POINTS.issueBooks.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.issueBooks.create, data),
      update: (id: string, data: any) => httpClient.update(API_END_POINTS.issueBooks.update.replace(":id", id), data),
      return: (id: string) => httpClient.update(API_END_POINTS.issueBooks.return.replace(":id", id), {}),
      delete: (id: string) => httpClient.delete(API_END_POINTS.issueBooks.delete.replace(":id", id)),
    },

    // 8. Damage Reports
    damageReports: {
      getAll: () => httpClient.get(API_END_POINTS.damageReports.getAll),
      approve: (reportId: string) => httpClient.update(API_END_POINTS.damageReports.approve.replace(":reportId", reportId), {}),
      reject: (reportId: string) => httpClient.update(API_END_POINTS.damageReports.reject.replace(":reportId", reportId), {}),
    },

    // 9. Renewals
    renewals: {
      getAll: () => httpClient.get(API_END_POINTS.renewals.getAll),
      getById: (id: string) => httpClient.get(API_END_POINTS.renewals.getById.replace(":id", id)),
      create: (data: any) => httpClient.post(API_END_POINTS.renewals.create, data),
      approve: (id: string) => httpClient.update(API_END_POINTS.renewals.approve.replace(":id", id), {}),
      reject: (id: string) => httpClient.update(API_END_POINTS.renewals.reject.replace(":id", id), {}),
      delete: (id: string) => httpClient.delete(API_END_POINTS.renewals.delete.replace(":id", id)),
    },

    // 10. Reports
    reports: {
      getAll: () => httpClient.get(API_END_POINTS.reports.getAll),
      dailyIssueReturn: () => httpClient.get(API_END_POINTS.reports.dailyIssueReturn),
      overdue: () => httpClient.get(API_END_POINTS.reports.overdue),
      rackInventory: () => httpClient.get(API_END_POINTS.reports.rackInventory),
      rackInventoryByNumber: (rackNumber: string) => httpClient.get(API_END_POINTS.reports.rackInventoryByNumber.replace(":rackNumber", rackNumber)),
      memberActivity: () => httpClient.get(API_END_POINTS.reports.memberActivity),
    },

    // 11. Racks
    racks: {
      getAll: () => httpClient.get(API_END_POINTS.racks.getAll),
      getByNumber: (rackNumber: string) => httpClient.get(API_END_POINTS.racks.getByNumber.replace(":rackNumber", rackNumber)),
    },

    // 12. Activity Logs
    activities: {
      recent: () => httpClient.get(API_END_POINTS.activities.recent),
      getLogs: () => httpClient.get(API_END_POINTS.activities.getLogs),
      createLog: (data: any) => httpClient.post(API_END_POINTS.activities.createLog, data),
    },

    // 13. Notifications
    notifications: {
      sendDueReminders: () => httpClient.post(API_END_POINTS.notifications.sendDueReminders, {}),
      sendOverdue: () => httpClient.post(API_END_POINTS.notifications.sendOverdue, {}),
    },

    // 14. Utility
    util: {
      clearAll: () => httpClient.delete(API_END_POINTS.util.clearAll),
      health: () => httpClient.get(API_END_POINTS.util.health),
      ping: () => httpClient.get(API_END_POINTS.util.ping),
    },
  };
}

export default Client;
