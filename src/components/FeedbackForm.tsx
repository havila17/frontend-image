import { useState } from "react";

interface Props {
  onSubmit: (feedback: string) => void;
}

export default function FeedbackForm({ onSubmit }: Props) {
  const [feedback, setFeedback] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(feedback);
        setFeedback("");
      }}
      className="flex flex-col gap-2"
    >
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Share your feedback..."
        className="border-2 border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-pink-400"
      />
      <button
        type="submit"
        className="bg-pink-400 text-white px-4 py-2 rounded-lg hover:bg-pink-500"
      >
        Submit
      </button>
    </form>
  );
}
