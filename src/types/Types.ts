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
};
