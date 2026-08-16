import Link from "next/link";
import { notFound } from "next/navigation";
import { getLessonById, lessons } from "@/data/lessons";
import { MarkdownContent } from "@/components/MarkdownContent";

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.id }));
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonById(slug);

  if (!lesson) {
    notFound();
  }

  const sorted = [...lessons].sort((a, b) => a.order - b.order);
  const currentIndex = sorted.findIndex((l) => l.id === slug);
  const prev = currentIndex > 0 ? sorted[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < sorted.length - 1
      ? sorted[currentIndex + 1]
      : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/lessons"
        className="text-sm text-[var(--primary)] hover:underline mb-4 inline-block"
      >
        ← All lessons
      </Link>

      <div className="mb-6">
        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
          {lesson.level} · Lesson {lesson.order}
        </span>
        <h1 className="text-3xl font-bold mt-2">{lesson.title}</h1>
        <p className="text-lg text-[var(--primary)]">{lesson.titleDe}</p>
        <p className="text-[var(--muted)] mt-2">{lesson.description}</p>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 mb-6">
        <h2 className="font-semibold mb-2">Objectives</h2>
        <ul className="list-disc list-inside space-y-1 text-sm text-[var(--muted)]">
          {lesson.objectives.map((objective, i) => (
            <li key={i}>{objective}</li>
          ))}
        </ul>
      </div>

      <article className="prose-fr mb-10">
        <MarkdownContent content={lesson.content} />
      </article>

      {lesson.exercises && lesson.exercises.length > 0 && (
        <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 mb-10">
          <h2 className="text-xl font-semibold mb-4">Quick Exercises</h2>
          <div className="space-y-4">
            {lesson.exercises.map((ex, i) => (
              <div
                key={i}
                className="border-b border-[var(--border)] pb-4 last:border-0 last:pb-0"
              >
                <p className="font-medium mb-1">
                  {i + 1}. {ex.question}
                </p>
                {ex.options && (
                  <ul className="text-sm text-[var(--muted)] list-disc list-inside">
                    {ex.options.map((option) => (
                      <li key={option}>{option}</li>
                    ))}
                  </ul>
                )}
                <details className="mt-2">
                  <summary className="text-sm text-[var(--primary)] cursor-pointer">
                    Show answer
                  </summary>
                  <p className="mt-1 font-medium text-green-600 dark:text-green-400">
                    {ex.answer}
                  </p>
                </details>
              </div>
            ))}
          </div>
        </section>
      )}

      <nav className="flex justify-between gap-4 pt-6 border-t border-[var(--border)]">
        {prev ? (
          <Link
            href={`/lessons/${prev.id}`}
            className="text-sm text-[var(--primary)] hover:underline"
          >
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/lessons/${next.id}`}
            className="text-sm text-[var(--primary)] hover:underline text-right"
          >
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}