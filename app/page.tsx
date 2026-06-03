"use client";

import { article, Block } from "@/lib/data";
import PullQuote from "@/lib/components/PullQuote";
import DataPanel from "@/lib/components/DataPanel";
import { useState } from "react";

export default function Home() {
  const [showMethodology, setShowMethodology] = useState(false);
  const [saved, setSaved] = useState(false);

  const renderBlock = (block: Block, index: number) => {
    switch (block.type) {
      case "paragraph":
        return (
          <p key={index} className="text-gray-900 leading-relaxed mb-4">
            {block.content}
          </p>
        );
      case "pullquote":
        return (
          <PullQuote
            key={index}
            content={block.content}
            attribution={block.attribution}
          />
        );
      case "datapanel":
        return (
          <DataPanel
            key={index}
            label={block.content.label}
            value={block.content.value}
            source={block.content.source}
          />
        );
      case "image":
        return (
          <div key={index} className="my-6">
            <div
              className="w-full rounded-lg"
              style={{
                backgroundColor: block.color,
                height: block.height ?? 180,
              }}
            />
            <p className="mt-2 text-xs text-gray-500 italic">
              {block.caption}
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="max-w-[700px] mx-auto px-4 py-12">
      <article>
        {/* Headline */}
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight mb-2">
          {article.headline}
        </h1>

        {/* Subhead */}
        <p className="text-lg md:text-xl text-gray-600 font-sans leading-relaxed mb-4">
          {article.subhead}
        </p>

        {/* Byline & date */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 border-b border-gray-200 pb-4">
          <span className="font-semibold">{article.byline}</span>
          <span aria-hidden="true">·</span>
          <time dateTime="2026-04-14">{article.date}</time>
          <span className="ml-auto">
            <button
              onClick={() => setSaved(!saved)}
              className={`text-sm transition-colors ${
                saved ? "text-indigo-600" : "text-gray-400 hover:text-indigo-500"
              }`}
              aria-label={saved ? "Remove from saved" : "Save for later"}
            >
              {saved ? "★ Saved" : "☆ Save"}
            </button>
          </span>
        </div>

        {/* Article blocks */}
        {article.blocks.map((block, index) => renderBlock(block, index))}

        {/* Methodology toggle */}
        <div className="mt-10 pt-6 border-t border-gray-200">
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            {showMethodology ? "▼ Hide methodology" : "▶ Show methodology"}
          </button>
          {showMethodology && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg text-sm text-gray-700 space-y-2">
              <p>
                <strong>Data sources:</strong> Streak retention figures come from
                an internal beta trial conducted with 240 university students over
                30 days during February–March 2026. Participants used a pre-release
                version of Chain on their primary device. Streaks were defined as
                consecutive days with at least one completed habit logged by the
                AI detector, with manual override allowed.
              </p>
              <p>
                <strong>Peer-to-peer sync testing:</strong> Sync reliability was
                measured in controlled environments with two devices placed 2–10
                meters apart. The protocol achieved 98% success rate within 30
                seconds of proximity.
              </p>
              <p>
                <strong>Attributions:</strong> All quotes are from public forum
                posts and developer communications, attributed to generic roles
                as per editorial policy.
              </p>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
// nudge
