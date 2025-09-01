interface AvatarPickerProps {
  avatar: string;
  onSelect: (value: string) => void;
}

export default function AvatarPicker({ avatar, onSelect }: AvatarPickerProps) {
  const avatars = ["🐱", "🐶", "🐵", "🐰"]; // Example avatars

  return (
    <div className="flex space-x-4">
      {avatars.map((a) => (
        <button
          key={a}
          className={`text-3xl p-2 rounded-lg ${
            avatar === a
              ? "bg-pink-300 ring-2 ring-pink-500"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
          onClick={() => onSelect(a)}
          type="button"
        >
          {a}
        </button>
      ))}
    </div>
  );
}


