
import { format } from "date-fns";

const FeedbackCard = ({ feedback, onUpdate, onDelete }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <div className="flex justify-between items-center">
        <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-gray-800 text-base">
            {feedback.message}
          </p>

          <p className="text-sm text-gray-500 mt-2">
            {format(new Date(feedback.date), "dd MMM yyyy, hh:mm a")}
          </p>
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <button
          // onClick={() => onUpdate(feedback)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Update
        </button>

        <button
          // onClick={() => onDelete(feedback._id)}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
      </div>
    </div>
  );
};

export default FeedbackCard;