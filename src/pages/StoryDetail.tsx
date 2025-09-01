import { useParams } from "react-router-dom";

export default function StoryDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold">Story Detail {id}</h2>
      <p className="text-gray-600">TODO: Fetch story content by ID and display here.</p>
    </div>
  );
}
