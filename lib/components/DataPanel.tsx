"use client";

interface DataPanelProps {
  label: string;
  value: string;
  source: string;
}

export default function DataPanel({ label, value, source }: DataPanelProps) {
  return (
    <div className="my-6 p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-r-md">
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-indigo-700">{value}</span>
        <span className="text-sm font-medium text-gray-700">{label}</span>
      </div>
      <p className="mt-1 text-xs text-gray-500">Source: {source}</p>
    </div>
  );
}
