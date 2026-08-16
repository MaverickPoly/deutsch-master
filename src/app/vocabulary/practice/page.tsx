"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { vocabulary } from "@/data/vocabulary";
import { categories } from "@/data/categories";
import type { VocabWord } from "@/data/types";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function PracticePage() {
  const [category, setCategory] = useState("all");
  const [deck, setDeck] = useState<VocabWord[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Set<string>>(new Set());
  const [started, setStarted] = useState(false);

  const start = useCallback(() => {
    let list = category === "all" ? vocabulary : vocabulary.filter((w) => w.category === category);
    list = shuffle(list).slice(0, Math.min(50, list.length));
    setDeck(list);
    setIndex(0);
    setFlipped(false);
    setKnown(new Set());
    setStarted(true);
  }, [category]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("de-known-words");
      if (saved) setKnown(new Set(JSON.parse(saved)));
    } catch {}
  }, []);

  const markKnown = (id: string) => {
    const next = new Set(known);
    next.add(id);
    setKnown(next);
    try {
      localStorage.setItem("de-known-words", JSON.stringify([...next]));
    } catch {}
  };

  const current = deck[index];
  const progress = deck.length ? Math.round(((index + (flipped ? 0.5 : 0)) / deck.length) * 100) : 0;

  if (!started) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-2">Flashcard Practice</h1>
        <p className="text-[var(--muted)] mb-8">Review vocabulary with interactive cards. Progress is saved in your browser.</p>
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2">
            <option value="all">All ({vocabulary.length} words)</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.icon} {c.name} ({vocabulary.filter((w) => w.category === c.id).length})</option>
            ))}
          </select>
        </div>
        <button onClick={start} className="rounded-full bg-[var(--primary)] px-8 py-3 text-white font-medium hover:opacity-90 transition">Start Practice</button>
        <p className="text-sm text-[var(--muted)] mt-6">You have marked {known.size} words as known.</p>
        <Link href="/vocabulary" className="text-sm text-[var(--primary)] hover:underline mt-4 inline-block">← Back to vocabulary</Link>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Session complete! 🎉</h1>
        <p className="text-[var(--muted)] mb-6">You reviewed {deck.length} words. Keep going!</p>
        <button onClick={start} className="rounded-full bg-[var(--primary)] px-6 py-2.5 text-white font-medium mr-3">Practice again</button>
        <Link href="/vocabulary" className="rounded-full border border-[var(--border)] px-6 py-2.5 font-medium inline-block">Browse vocab</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setStarted(false)} className="text-sm text-[var(--primary)]">← Change deck</button>
        <span className="text-sm text-[var(--muted)]">{index + 1} / {deck.length}</span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--border)] mb-8 overflow-hidden">
        <div className="h-full bg-[var(--primary)] transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>
      <button onClick={() => setFlipped(!flipped)}
        className="w-full aspect-[4/3] rounded-2xl border-2 border-[var(--border)] bg-[var(--card)] shadow-sm flex flex-col items-center justify-center p-8 text-center cursor-pointer hover:border-[var(--primary)]/50 transition select-none">
        {!flipped ? (
          <>
            <p className="text-sm text-[var(--muted)] mb-3">German</p>
            <p className="text-3xl sm:text-4xl font-bold">{current.german}</p>
            {current.gender && <p className="text-sm text-[var(--muted)] mt-2">({current.gender === "m" ? "der" : current.gender === "f" ? "die" : "das"})</p>}
            <p className="text-xs text-[var(--muted)] mt-6">Click to reveal</p>
          </>
        ) : (
          <>
            <p className="text-sm text-[var(--muted)] mb-3">English</p>
            <p className="text-2xl sm:text-3xl font-semibold">{current.english}</p>
            {current.exampleDe && <p className="text-sm mt-4 text-[var(--primary)]">{current.exampleDe}</p>}
            {current.plural && <p className="text-xs text-[var(--muted)] mt-2">Plural: {current.plural}</p>}
          </>
        )}
      </button>
      <div className="flex gap-3 mt-6">
        <button onClick={() => { setFlipped(false); setIndex((i) => Math.min(i + 1, deck.length)); }}
          className="flex-1 rounded-xl border border-[var(--border)] py-3 font-medium hover:bg-[var(--border)]/40 transition">Next</button>
        <button onClick={() => { markKnown(current.id); setFlipped(false); setIndex((i) => Math.min(i + 1, deck.length)); }}
          className="flex-1 rounded-xl bg-green-600 text-white py-3 font-medium hover:bg-green-700 transition">✓ I know this</button>
      </div>
      <p className="text-center text-xs text-[var(--muted)] mt-4">Known words saved locally: {known.size}</p>
    </div>
  );
}
