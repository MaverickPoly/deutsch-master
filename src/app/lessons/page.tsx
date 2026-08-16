import Link from "next/link";
import { lessons } from "@/data/lessons";

export default function LessonsPage() {
  const beginner = lessons.filter((l) => l.level === "beginner");
  const intermediate = lessons.filter((l) => l.level === "intermediate");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-2">Lessons</h1>
      <p className="text-[var(--muted)] mb-8">
        Structured lessons from absolute beginner to intermediate. Each includes explanations, examples, and short exercises.
      </p>
      <LevelSection title="Beginner" lessons={beginner} color="bg-green-500/15 text-green-700 dark:text-green-400" />
      <LevelSection title="Intermediate" lessons={intermediate} color="bg-blue-500/15 text-blue-700 dark:text-blue-400" />
    </div>
  );
}

function LevelSection({ title, lessons, color }: { title: string; lessons: typeof import("@/data/lessons").lessons; color: string }) {
  if (lessons.length === 0) return null;
  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-4">
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${color}`}>{title}</span>
      </h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {lessons.sort((a, b) => a.order - b.order).map((lesson) => (
          <Link key={lesson.id} href={`/lessons/${lesson.id}`} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 hover:border-[var(--primary)] transition">
            <div className="text-xs text-[var(--muted)] mb-1">Lesson {lesson.order}</div>
            <h3 className="font-semibold text-lg">{lesson.title}</h3>
            <p className="text-sm text-[var(--primary)] mb-2">{lesson.titleDe}</p>
            <p className="text-sm text-[var(--muted)] line-clamp-2">{lesson.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
