import Link from "next/link";
import { lessons } from "@/data/lessons";
import { grammarTopics } from "@/data/grammar";
import { vocabulary } from "@/data/vocabulary";
import { categories } from "@/data/categories";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="text-center mb-14">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Learn German <span className="text-[var(--primary)]">the smart way</span>
        </h1>
        <p className="text-lg text-[var(--muted)] max-w-2xl mx-auto mb-8">
          Comprehensive grammar cheat sheets, structured lessons, and {vocabulary.length}+ vocabulary words —
          all static, fast, and ready to use offline.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/lessons"
            className="rounded-full bg-[var(--primary)] px-6 py-2.5 text-white font-medium hover:opacity-90 transition"
          >
            Start Lessons
          </Link>
          <Link
            href="/vocabulary/practice"
            className="rounded-full border border-[var(--border)] px-6 py-2.5 font-medium hover:bg-[var(--border)]/40 transition"
          >
            Practice Vocab
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-14">
        {[
          { label: "Lessons", value: lessons.length, href: "/lessons" },
          { label: "Grammar Topics", value: grammarTopics.length, href: "/grammar" },
          { label: "Vocabulary", value: vocabulary.length + "+", href: "/vocabulary" },
          { label: "Categories", value: categories.length, href: "/vocabulary" },
        ].map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 text-center hover:border-[var(--primary)] transition"
          >
            <div className="text-3xl font-bold text-[var(--primary)]">{s.value}</div>
            <div className="text-sm text-[var(--muted)] mt-1">{s.label}</div>
          </Link>
        ))}
      </section>

      <section className="grid md:grid-cols-3 gap-6 mb-14">
        <FeatureCard icon="📖" title="Structured Lessons" desc="From alphabet to Perfekt — clear explanations, examples, and exercises." href="/lessons" />
        <FeatureCard icon="📝" title="Grammar Cheat Sheets" desc="Cases, articles, word order, modals, separable verbs and more." href="/grammar" />
        <FeatureCard icon="🃏" title="Vocabulary Practice" desc="Browse by category or practice with interactive flashcards." href="/vocabulary" />
      </section>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8">
        <h2 className="text-2xl font-bold mb-4">Suggested Path for Beginners</h2>
        <ol className="space-y-3 list-decimal list-inside text-[var(--muted)]">
          <li><Link href="/lessons/alphabet-pronunciation" className="text-[var(--primary)] hover:underline">Alphabet & Pronunciation</Link></li>
          <li><Link href="/lessons/greetings" className="text-[var(--primary)] hover:underline">Greetings & Introductions</Link></li>
          <li><Link href="/grammar/articles-gender" className="text-[var(--primary)] hover:underline">Articles & Gender (der/die/das)</Link></li>
          <li><Link href="/lessons/sein-haben-lesson" className="text-[var(--primary)] hover:underline">Sein & Haben</Link></li>
          <li><Link href="/vocabulary?category=basics" className="text-[var(--primary)] hover:underline">Basics vocabulary</Link></li>
        </ol>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc, href }: { icon: string; title: string; desc: string; href: string }) {
  return (
    <Link href={href} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 hover:border-[var(--primary)] hover:shadow-sm transition block">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-[var(--muted)]">{desc}</p>
    </Link>
  );
}
