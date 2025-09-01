interface Props {
  story: string;
}

export default function StoryView({ story }: Props) {
  return (
    <div className="p-4 border rounded bg-gray-50 whitespace-pre-line">
      {story ? story : "No story generated yet."}
    </div>
  );
}
