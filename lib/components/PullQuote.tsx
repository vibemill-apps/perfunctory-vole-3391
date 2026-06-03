"use client";

interface PullQuoteProps {
  content: string;
  attribution: string;
}

export default function PullQuote({ content, attribution }: PullQuoteProps) {
  return (
    <div className="my-8 flex gap-4">
      <div className="w-1 bg-indigo-500 flex-shrink-0" />
      <div>
        <blockquote className="text-2xl font-serif italic leading-relaxed text-gray-900">
          &ldquo;{content}&rdquo;
        </blockquote>
        <cite className="block mt-2 text-sm text-gray-500 not-italic">
          — {attribution}
        </cite>
      </div>
    </div>
  );
}
