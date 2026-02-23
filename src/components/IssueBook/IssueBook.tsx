import React, { useState } from "react";
import { FONTS } from "../../uiconstants/constants";

type IssueCardProps = {
  onClose: () => void;
};

const IssueBook: React.FC<IssueCardProps> = ({ onClose }) => {
  const [issueType, setIssueType] = useState<"inside" | "home">("home");
  const [days, setDays] = useState<number>(7);

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-5">

        {/* Header */}
        <div className="flex justify-between items-start  pb-3">
          <div>
            <h1 style={{ ...FONTS.header }} className="text-[#0A0A0A]">
              Issue Book to Member
            </h1>
            <p style={{ ...FONTS.model.para }} className="text-gray-500">
              Select a book, member, and issue type to complete the transaction.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 mt-4">

          {/* Select Book */}
          <div>
            <label className="text-sm font-medium text-gray-700">Select Book</label>
            <select className="w-full mt-1 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 text-sm">
              <option>Choose a book</option>
              <option>The Hobbit</option>
              <option>Clean Code</option>
            </select>
          </div>

          {/* Select Member */}
          <div>
            <label className="text-sm font-medium text-gray-700">Select Member</label>
            <select className="w-full mt-1 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 text-sm">
              <option>Choose a member</option>
              <option>Arun Kumar</option>
              <option>Priya Sharma</option>
            </select>
          </div>

          {/* Issue Type */}
          <div>
            <label className="text-sm font-medium text-gray-700">Issue Type</label>

            <div className="mt-2 space-y-2">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="issueType"
                  checked={issueType === "inside"}
                  onChange={() => setIssueType("inside")}
                />
                Reading Inside Library (No due date)
              </label>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="issueType"
                  checked={issueType === "home"}
                  onChange={() => setIssueType("home")}
                />
                Taking Home (With due date)
              </label>
            </div>
          </div>

          {/* Number of Days */}
          {issueType === "home" && (
            <>
              <div>
                <label className="text-sm font-medium text-gray-700">Number of Days</label>
                <input
                  type="number"
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full mt-1 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>

              <p className="text-xs text-gray-500">
                Due Date: <span className="font-medium">31-Jan-2026</span>
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-6  pt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button className="px-4 py-2 rounded-lg bg-black text-white text-sm hover:bg-gray-800">
            Issue Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueBook;