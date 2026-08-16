import Link from "next/link";
import { grammarTopics } from "@/data/grammar";

const categories = Array.from(new Set(grammarTopics.map((t) => t.category)));

export default function GrammarPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">Grammar Cheat Sheets</h1>
      <p className="text-[var(--muted)] mb-8">
        Quick reference guides for the most important German grammar topics — cases, articles, word order, modals and more.
      </p>
      {categories.map((cat) => (
        <section key={cat} className="mb-10">
          <h2 className="text-xl font-semibold mb-4">{cat}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {grammarTopics.filter((t) => t.category === cat).map((topic) => (
              <Link key={topic.id} href={`/grammar/${topic.id}`} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 hover:border-[var(--primary)] transition">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${topic.difficulty === "beginner" ? "bg-green-500/15 text-green-700 dark:text-green-400" : "bg-blue-500/15 text-blue-700 dark:text-blue-400"}`}>{topic.difficulty}</span>
                <h3 className="font-semibold mt-2">{topic.title}</h3>
                <p className="text-sm text-[var(--primary)]">{topic.titleDe}</p>
                <p className="text-sm text-[var(--muted)] mt-2 line-clamp-2">{topic.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
