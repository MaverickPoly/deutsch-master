"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { vocabulary, searchVocab } from "@/data/vocabulary";
import { categories } from "@/data/categories";

export default function VocabularyPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [level, setLevel] = useState<string>("all");

  const filtered = useMemo(() => {
    let list = query ? searchVocab(query) : vocabulary;
    if (category !== "all") list = list.filter((w) => w.category === category);
    if (level !== "all") list = list.filter((w) => w.level === level);
    return list;
  }, [query, category, level]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-1">Vocabulary</h1>
          <p className="text-[var(--muted)]">{vocabulary.length} words across {categories.length} categories</p>
        </div>
        <Link href="/vocabulary/practice" className="rounded-full bg-[var(--primary)] px-5 py-2 text-white text-sm font-medium hover:opacity-90 transition self-start">
          Practice Flashcards →
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input type="search" placeholder="Search German or English..." value={query} onChange={(e) => setQuery(e.target.value)}
          className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm">
          <option value="all">All categories</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
        </select>
        <select value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm">
          <option value="all">All levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setCategory("all")} className={`text-xs px-3 py-1 rounded-full border transition ${category === "all" ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "border-[var(--border)] hover:border-[var(--primary)]"}`}>All</button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setCategory(c.id)} className={`text-xs px-3 py-1 rounded-full border transition ${category === c.id ? "bg-[var(--primary)] text-white border-[var(--primary)]" : "border-[var(--border)] hover:border-[var(--primary)]"}`}>
            {c.icon} {c.name}
          </button>
        ))}
      </div>

      <p className="text-sm text-[var(--muted)] mb-4">{filtered.length} words</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((word) => (
          <div key={word.id} className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 hover:border-[var(--primary)]/50 transition">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-lg">{word.german}</p>
                <p className="text-[var(--muted)]">{word.english}</p>
              </div>
              {word.gender && (
                <span className="text-xs px-1.5 py-0.5 rounded bg-[var(--border)]/60 shrink-0">
                  {word.gender === "m" ? "der" : word.gender === "f" ? "die" : "das"}
                </span>
              )}
            </div>
            {word.plural && <p className="text-xs text-[var(--muted)] mt-1">Pl: {word.plural}</p>}
            {word.exampleDe && (
              <p className="text-sm mt-2 text-[var(--foreground)]/80">
                <span className="text-[var(--primary)]">{word.exampleDe}</span>
                {word.exampleEn && <span className="text-[var(--muted)]"> — {word.exampleEn}</span>}
              </p>
            )}
            <div className="flex gap-2 mt-2">
              <span className="text-[10px] uppercase tracking-wide text-[var(--muted)]">{word.category}</span>
              <span className="text-[10px] uppercase tracking-wide text-[var(--muted)]">{word.level}</span>
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p className="text-center text-[var(--muted)] py-12">No words match your filters.</p>}
    </div>
  );
}
