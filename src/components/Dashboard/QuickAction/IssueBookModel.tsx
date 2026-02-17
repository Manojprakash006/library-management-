import { X } from "lucide-react";
import { useState } from "react";

interface IssueBookModalProps {
  onClose: () => void;
}

const IssueBookModal: React.FC<IssueBookModalProps> = ({ onClose }) => {
  const [issueType, setIssueType] = useState<"library" | "home">("home");
  const [days, setDays] = useState<number>(7);

  // Calculate due date
  const calculateDueDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + days);
    return today.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto scrollbar-hide">

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Issue Book to Member
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Select a book, member, and issue type to complete the transaction.
            </p>
          </div>

          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="mt-6 space-y-5">

          <div>
            <label className="text-sm font-medium text-gray-700">
              Select Book
            </label>
            <select className="mt-2 w-full rounded-lg bg-gray-100 px-4 py-3 text-sm outline-none">
              <option>Choose a book</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">
              Select Member
            </label>
            <select className="mt-2 w-full rounded-lg bg-gray-100 px-4 py-3 text-sm outline-none">
              <option>Choose a member</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Issue Type
            </label>

            <div className="mt-3 space-y-3">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="issueType"
                  checked={issueType === "library"}
                  onChange={() => setIssueType("library")}
                  className="accent-black"
                />
                Reading Inside Library (No due date)
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="issueType"
                  checked={issueType === "home"}
                  onChange={() => setIssueType("home")}
                  className="accent-black"
                />
                Taking Home (With due date)
              </label>
            </div>
          </div>

          {issueType === "home" && (
            <div>
              <label className="text-sm font-medium text-gray-700">
                Number of Days
              </label>
              <input
                type="number"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="mt-2 w-full rounded-lg bg-gray-100 px-4 py-3 text-sm outline-none"
              />

              <p className="text-xs text-gray-500 mt-2">
                Due Date: {calculateDueDate()}
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm"
          >
            Cancel
          </button>

          <button className="rounded-lg bg-black px-4 py-2 text-sm text-white">
            Issue Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueBookModal;
