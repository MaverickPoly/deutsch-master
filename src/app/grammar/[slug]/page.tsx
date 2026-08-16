import Link from "next/link";
import { notFound } from "next/navigation";
import { getGrammarById, grammarTopics } from "@/data/grammar";
import { MarkdownContent } from "@/components/MarkdownContent";

export function generateStaticParams() {
  return grammarTopics.map((t) => ({ slug: t.id }));
}

export default async function GrammarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getGrammarById(slug);

  if (!topic) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/grammar"
        className="text-sm text-[var(--primary)] hover:underline mb-4 inline-block"
      >
        ← All grammar
      </Link>

      <div className="mb-6">
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            topic.difficulty === "beginner"
              ? "bg-green-500/15 text-green-700 dark:text-green-400"
              : "bg-blue-500/15 text-blue-700 dark:text-blue-400"
          }`}
        >
          {topic.difficulty} · {topic.category}
        </span>
        <h1 className="text-3xl font-bold mt-2">{topic.title}</h1>
        <p className="text-lg text-[var(--primary)]">{topic.titleDe}</p>
        <p className="text-[var(--muted)] mt-2">{topic.summary}</p>
      </div>

      <article className="prose-fr mb-8">
        <MarkdownContent content={topic.content} />
      </article>

      {topic.examples.length > 0 && (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Examples</h2>
          <div className="space-y-3">
            {topic.examples.map((ex, i) => (
              <div key={i} className="border-l-2 border-[var(--primary)] pl-4">
                <p className="font-medium">{ex.de}</p>
                <p className="text-sm text-[var(--muted)]">{ex.en}</p>
                {ex.note && (
                  <p className="text-xs text-[var(--muted)] italic mt-1">
                    {ex.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {topic.tips && topic.tips.length > 0 && (
        <section className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-6">
          <h2 className="text-lg font-semibold mb-3">💡 Tips</h2>
          <ul className="space-y-2 text-sm">
            {topic.tips.map((tip, i) => (
              <li key={i} className="flex gap-2">
                <span>•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}