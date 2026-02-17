import toast from "react-hot-toast";
import type { Book } from "../../types/Types";
interface Props {
  book: Book;
  onClose: () => void;
}
const DeleteBookModal = ({ book, onClose }: Props) => {
  const handleDelete = () => {
    if (book.currentIssue) {
      toast.error("Cannot delete. This book is currently issued to a member.");
      return;
    }
    console.log("Deleting book:", book.id);
    toast.success("Book deleted successfully!");
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-150 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-2">Are you sure?</h2>
        <p className="text-sm text-gray-600">
          This action cannot be undone. This will permanently delete{" "}
          <strong>{book.title}</strong> from the system.
        </p>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-lg text-sm"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
export default DeleteBookModal