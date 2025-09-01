import React from "react";

interface Props {
  value: string;
  onChange: (age: string) => void;
}

export default function AgeSelector({ value, onChange }: Props) {
  return (
    <select
      className="border-2 border-pink-300 rounded-lg p-2 text-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Select Age Group</option>
      <option value="kids">Kids</option>
      <option value="teens">Teens</option>
      <option value="adults">Adults</option>
    </select>
  );
}

