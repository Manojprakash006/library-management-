export type IssueRecord = {
  id: string;
  borrowerName: string;
  borrowerId: string;
  issueDate: string;
  dueDate: string;
  type: string;
  status: string;
};

export type CurrentIssue = {
  borrowerName: string;
  borrowerId: string;
  issueDate: string;
  dueDate: string;
  type: string;
};

export type Book = {
  _id: string;
  bookId?: string;
  title: string;
  author: string;
  isbn?: string;
  category: string;
  rack?: string;
  rackNumber?: string;
  shelfNumber?: string;
  location?: string;
  dateAdded?: string;
  createdAt?: string;
  status: "Available" | "Issued" | "Reserved" | "Damaged";
  currentIssue?: CurrentIssue;
  issueHistory?: IssueRecord[];
  rating?: number;
};

export type Member = {
  _id: string;
  memberId?: string;
  name: string;
  fullName?: string;
  email: string;
  phone?: string;
  phoneNumber?: string;
  address?: string;
  joined?: string;
  memberSince?: string;
  membershipDate?: string;
  createdAt?: string;
  status?: string;
  isActive?: boolean;
  issuedBooks?: any[];
  borrowingHistory?: any[];
  activeBookIds?: string[];
  currentlyBorrowed?: number;
  totalBorrowingHistory?: number;
  booksHeld?: number;
  booksAtHome?: number;
  readingInsideLibrary?: number;
  totalFines?: number;
  paidFines?: number;
  fineHistory?: any[];
};

export type Staff = {
  _id: string;
  staffId?: string;
  name: string;
  fullName?: string;
  email: string;
  phone?: string;
  phoneNumber?: string;
  shift?: string;
  department?: string;
  role?: string;
  joinDate?: string;
  createdAt?: string;
  lastActive?: string;
  status?: string;
  isActive?: boolean;
};
