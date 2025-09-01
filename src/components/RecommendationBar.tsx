import { useStoryStore } from "../store/storyStore";

export default function RecommendationBar() {
  const { history } = useStoryStore();
  const tags = new Map<string, number>();
  history.forEach(m => (m.tags ?? []).forEach(t => tags.set(t, (tags.get(t) ?? 0) + 1)));
  const top = [...tags.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6).map(([t])=>t);

  if (!top.length) return null;
  return (
    <div className="mt-4">
      <div className="text-sm text-gray-600 mb-2">Because you liked:</div>
      <div className="flex gap-2 flex-wrap">
        {top.map(t => (
          <span key={t} className="px-3 py-1 rounded-full text-sm bg-gray-200 text-gray-800">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
