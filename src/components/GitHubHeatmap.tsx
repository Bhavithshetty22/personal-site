"use client";

import React, { useEffect, useState } from "react";
import { Github } from "lucide-react";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubHeatmapProps {
  username: string;
  profileUrl: string;
}

const LEVEL_COLORS: Record<number, string> = {
  0: "#161618",
  1: "#4d230b",
  2: "#8a380c",
  3: "#cc510f",
  4: "#ff6a13",
};

const VISIBLE_WEEKS = 30;

/**
 * Fetches live GitHub contribution data for `username` (no months/labels),
 * renders it in the portfolio's #ff6a13 orange scale, shows a tooltip on hover,
 * and opens the user's GitHub profile when any box is clicked.
 */
export function GitHubHeatmap({ username, profileUrl }: GitHubHeatmapProps) {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
            username
          )}?y=last`
        );
        if (!res.ok) throw new Error("Failed to fetch contributions");
        const data = (await res.json()) as {
          total?: Record<string, number>;
          contributions?: ContributionDay[];
        };

        if (cancelled) return;
        const list = Array.isArray(data.contributions) ? data.contributions : [];
        const windowSize = VISIBLE_WEEKS * 7;

        // Pick the real 30-week window with the most actual contributions
        // (so active stretches like Jan–Jul are showcased instead of quiet trailing months)
        let bestStart = 0;
        if (list.length > windowSize) {
          let bestScore = -1;
          for (let start = 0; start <= list.length - windowSize; start += 7) {
            let score = 0;
            for (let i = start; i < start + windowSize; i++) {
              score += list[i].count;
            }
            if (score > bestScore) {
              bestScore = score;
              bestStart = start;
            }
          }
        }

        const windowDays = list.slice(bestStart, bestStart + windowSize);
        setDays(windowDays);
        if (data.total && typeof data.total.lastYear === "number") {
          setTotal(data.total.lastYear);
        } else {
          setTotal(list.reduce((sum, d) => sum + d.count, 0));
        }
      } catch {
        if (!cancelled) setError(true);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  // Organize days into column-major weeks (7 rows per column, just like GitHub)
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 text-xs text-white/75">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold hover:text-[#ff6a13] transition-colors"
        >
          <Github className="w-4 h-4" />
          <span>GitHub</span>
        </a>
        <span className="text-[11px] text-white/45 font-mono">
          {total !== null
            ? `${total} contributions in the last year`
            : error
              ? "View profile on GitHub"
              : "Loading contributions..."}
        </span>
      </div>

      {weeks.length > 0 ? (
        <div
          id="heat"
          className="gh-heatmap"
          role="group"
          aria-label={`GitHub contributions for ${username}. Click any box to open GitHub.`}
        >
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="gh-week">
              {week.map((day) => {
                const label = `${day.count} contribution${
                  day.count === 1 ? "" : "s"
                } on ${day.date}`;
                return (
                  <a
                    key={day.date}
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    aria-label={`${label}. Opens GitHub profile.`}
                    className="gh-cell"
                    style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="gh-heatmap-skeleton"
          aria-label={`Open ${username} on GitHub`}
        >
          {Array.from({ length: VISIBLE_WEEKS * 7 }).map((_, idx) => (
            <span key={idx} className="gh-cell" style={{ backgroundColor: "#161618" }} />
          ))}
        </a>
      )}
    </div>
  );
}
