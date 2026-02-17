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
  id: string | number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  rack: string;
  dateAdded: string;
  status: "Available" | "Issued";
  currentIssue?: CurrentIssue;
  issueHistory?: IssueRecord[];
};
