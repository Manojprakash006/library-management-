import type { get } from "http";

export const API_END_POINTS = {
  
  auth: {
    login: "/library/members/auth/login",
    register: "/library/members/auth/register",
    refreshToken: "/library/members/auth/refresh-token",
    logout: "/library/members/auth/logout",
  },

  dashboard: {
    statCards: "/library/books/dashboard/stat-cards",
    recentBooks: "/library/books/dashboard/recent-books",
    overdueBooks: "/library/books/dashboard/overdue-books",
    pendingRequests: "/library/books/dashboard/pending-requests",
    pending: "/library/books/dashboard/pending",
  },

  staff: {
    login: "/library/members/staff/login",
    getStats: "/library/members/staff/stats",
    getAll: "/library/members/staff",
    getById: "/library/members/staff/:id",
    create: "/library/members/staff",
    update: "/library/members/staff/:id",
    delete: "/library/members/staff/:id",
  },

  members: {
    getAll: "/library/members/members",
    getById: "/library/members/members/:id",
    create: "/library/members/members",
    update: "/library/members/members/:id",
    delete: "/library/members/members/:id",
  },

  books: {
    getAll: "/library/books/books",
    getById: "/library/books/books/:id",
    search: "/library/books/books/search",
    getByCategory: "/library/books/books/category/:category",
    create: "/library/books/books",
    update: "/library/books/books/:id",
    delete: "/library/books/books/:id",
    createReview: "/library/books/books/reviews",
    getReviews: "/library/books/books/reviews/:bookId",
  },

  bookRequests: {
    getAll: "/library/books/book-requests",
    getById: "/library/books/book-requests/:id",
    create: "/library/books/book-requests",
    update: "/library/books/book-requests/:id",
    delete: "/library/books/book-requests/:id",
    approve: "/library/requests/requests/:id/approve",
    reject: "/library/requests/requests/:id/reject",
  },

  issueBooks: {
    getAll: "/library/issues/issue-books",
    getById: "/library/issues/issue-books/:id",
    create: "/library/issues/issues",
    update: "/library/issues/issue-books/:id",
    return: "/library/issues/issue-books/:id/return",
    delete: "/library/issues/issue-books/:id",
  },

  damageReports: {
    getAll: "/library/issues/damage-reports",
    approve: "/library/issues/damage-reports/approve/:reportId",
    reject: "/library/issues/damage-reports/reject/:reportId",
  },

  renewals: {
    getAll: "/library/issues/renewals",
    getById: "/library/issues/renewals/:id",
    create: "/library/issues/renewals",
    approve: "/library/issues/renewals/:id/approve",
    reject: "/library/issues/renewals/:id/reject",
    delete: "/library/issues/renewals/:id",
  },

  reports: {
    getAll: "/library/books/reports",
    dailyIssueReturn: "/library/books/reports/daily-issue-return",
    overdue: "/library/books/reports/overdue",
    rackInventory: "/library/books/reports/rack-inventory",
    rackInventoryByNumber: "/library/books/reports/rack-inventory/:rackNumber",
    memberActivity: "/library/books/reports/member-activity",
  },

  racks: {
    getAll: "/library/books/racks",
    getByNumber: "/library/books/racks/:rackNumber",
  },

  activities: {
    recent: "/library/members/activities/recent",
    getLogs: "/library/members/activities/logs",
    createLog: "/library/members/activities/logs",
  },

  notifications: {
    sendDueReminders: "/library/members/notifications/send-due-reminders",
    sendOverdue: "/library/members/notifications/send-overdue",
  },

  util: {
    clearAll: "/library/books/util/clear-all",
    health: "/library/books/util/health",
    ping: "/library/books/util/ping",
  },
};
