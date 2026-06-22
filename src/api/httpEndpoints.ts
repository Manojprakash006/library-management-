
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
    categories: "/library/books/books/categories/all",
    getCopies: "/library/books/books/:id/copies",
    config: "/library/books/config",
  },

  bookRequests: {
    getAll: "/library/requests/requests",
    getById: "/library/requests/requests/:id",
    getPending: "/library/requests/requests/count/pending",
    create: "/library/requests/requests",
    update: "/library/requests/requests/:id",
    delete: "/library/requests/requests/:id",
    approve: "/library/requests/requests/:id/approve",
    reject: "/library/requests/requests/:id/reject",
  },

  issueBooks: {
    getAll: "/library/issues/issues",
    getById: "/library/issues/issues/:id",
    get:"/library/issues/issues/recent",
    getAllOverdue:"/library/issues/issues/overdue/count",
    getbydatecount:"/library/issues/issues/count",
    create: "/library/issues/issues",
    getOverdue: "/library/issues/issues/overdue",
    update: "/library/issues/issues/:id",
    return: "/library/issues/issues/:id/return",
    delete: "/library/issues/issues/:id",
    getByMember: "/library/issues/issues/member/:memberId",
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
<<<<<<< HEAD
    overview: "/library/books/reports/overview",
    staff: "/library/books/reports/staff",
    books: "/library/books/reports/books",
    members: "/library/books/reports/members",
    payments: "/library/books/reports/payments",
    requests: "/library/books/reports/requests",
    reviews: "/library/books/reports/reviews",
=======
    staffPerformance: "/library/members/staff/reports/staff-performance",
    booksPerformance: "/library/books/books/reports/books-performance",
    membersPerformance: "/library/members/members/reports/members-performance",
    payments: "/library/payments/fines/reports/payments",
    requests: "/library/requests/requests/reports/requests",
    reviews: "/library/books/books/reports/reviews",
    issuesOverview: "/library/issues/issues/reports/overview",
    booksOverview: "/library/books/books/reports/overview",
    membersOverview: "/library/members/members/reports/overview",
    paymentsOverview: "/library/payments/fines/reports/overview",
>>>>>>> 5ef83a9313b9004493cc71f9e02ac57214bbf798
  },

  racks: {
    getAll: "/library/books/racks",
    getByNumber: "/library/books/racks/:rackNumber",
  },

  activities: {
    getLogs: "/library/members/activities/logs",
    recent: "/library/members/activities/recent",
    createLog: "/library/members/activities/logs",
  },

  notifications: {
    sendDueReminders: "/library/members/notifications/send-due-reminders",
    sendOverdue: "/library/members/notifications/send-overdue",
  },

  profile: {
    getProfile: "/library/members/admin/profile",
    updateProfile: "/library/members/admin/profile",
  },

  memberNotifications: {
    getAll: "/library/members/notifications/member/my-notifications",
    getUnread: "/library/members/notifications/member/unread",
    markAsRead: "/library/members/notifications/:id/read",
    markAllRead: "/library/members/notifications/mark-all-read",
    subscribePush: "/library/members/notifications/subscribe-push",
  },

  Reviews: {
    getById: "/library/books/books/:id/reviews",
    delete: "/library/books/books/reviews/:id",
  },

  payment: {
    lostdamage: "/library/payments/fines/create",
    cashpayment: "/library/payments/fines/:id/pay",
    getall: "/library/payments/fines/member/:memberId",
    getAll: "/library/payments/fines",
    update: "/library/payments/fines/:id/update",
    delete: "/library/payments/fines/:id/delete",
  },
  contact: {
    messages: "/library/members/contact/messages",
    updateStatus: "/library/members/contact/status/:id",
    getInfo: "/library/members/contact/info",
    updateInfo: "/library/members/contact/info",
    reply: "/library/members/contact/reply/:id",
  }
};
