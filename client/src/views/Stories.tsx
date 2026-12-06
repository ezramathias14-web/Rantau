import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { STORIES, destinationBySlug } from "../data";
import { SectionHead, useNav } from "../ui";

export function StoriesView() {
  const { go } = useNav();
  const [lead, ...rest] = STORIES;
  if (!lead) return null;
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-24 md:px-8 md:pt-32">
      <SectionHead
        index="01"
        title="Travel Stories"
        note="Cerita perjalanan dari lapangan: bukan daftar tempat, melainkan apa yang terjadi di antara tempat-tempat itu."
      />
      <article>
        <button
          type="button"
          onClick={() => go({ kind: "story", id: lead.id })}
          className="group grid w-full gap-6 text-left md:grid-cols-12"
          aria-label={`Baca cerita ${lead.title}`}
        >
          <span className="block overflow-hidden md:col-span-7">
            <img
              src={lead.image}
              alt={lead.imageAlt}
              className="img-zoom aspect-[16/10] w-full object-cover"
            />
          </span>
          <span className="flex flex-col justify-center md:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
              {lead.category} · Cerita utama
            </span>
            <span className="mt-3 font-display text-3xl leading-tight text-[var(--text)] group-hover:underline group-hover:decoration-[var(--accent)] group-hover:underline-offset-4 md:text-4xl">
              {lead.title}
            </span>
            <span className="mt-3 text-[15px] leading-relaxed text-[var(--dim)]">
              {lead.excerpt}
            </span>
            <span className="mt-4 text-sm text-[var(--dim)]">
              {lead.author} · {lead.date} · {lead.readMinutes} menit baca
            </span>
          </span>
        </button>
      </article>

      <div className="mt-14 grid gap-10 border-t border-[var(--border)] pt-10 md:grid-cols-2">
        {rest.map((story) => (
          <article key={story.id}>
            <button
              type="button"
              onClick={() => go({ kind: "story", id: story.id })}
              className="group block w-full text-left"
              aria-label={`Baca cerita ${story.title}`}
            >
              <span className="block overflow-hidden">
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  loading="lazy"
                  className="img-zoom aspect-[16/9] w-full object-cover"
                />
              </span>
              <span className="mt-4 flex flex-wrap items-center gap-x-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
                <span className="text-[var(--accent-ink)]">{story.category}</span>
                <span aria-hidden>·</span>
                <span>{story.date}</span>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock3 className="h-3.5 w-3.5" /> {story.readMinutes} menit
                </span>
              </span>
              <span className="mt-2 block font-display text-2xl leading-snug text-[var(--text)] group-hover:underline group-hover:decoration-[var(--accent)] group-hover:underline-offset-4">
                {story.title}
              </span>
              <span className="mt-2 block text-[15px] leading-relaxed text-[var(--dim)]">
                {story.excerpt}
              </span>
              <span className="mt-2 block text-sm text-[var(--dim)]">
                oleh <span className="font-medium text-[var(--text)]">{story.author}</span>
              </span>
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

export function StoryReaderView({ id }: { id: string }) {
  const { go } = useNav();
  const story = STORIES.find((s) => s.id === id);
  if (!story) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 pb-20 pt-32 text-center">
        <h1 className="font-display text-3xl text-[var(--text)]">
          Cerita tidak ditemukan
        </h1>
        <button
          type="button"
          onClick={() => go({ kind: "stories" })}
          className="mt-6 bg-[var(--forest)] px-5 py-2.5 text-sm font-semibold text-[var(--on-forest)]"
        >
          Kembali ke semua cerita
        </button>
      </div>
    );
  }
  const dest = destinationBySlug(story.destinationSlug);
  const others = STORIES.filter((s) => s.id !== story.id);

  return (
    <div className="pb-20">
      <div className="mx-auto w-full max-w-3xl px-4 pt-24 md:pt-32">
        <button
          type="button"
          onClick={() => go({ kind: "stories" })}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--forest)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Semua cerita
        </button>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)]">
          {story.category}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.12] text-[var(--text)] md:text-5xl">
          {story.title}
        </h1>
        <p className="mt-4 font-display text-lg italic leading-relaxed text-[var(--dim)]">
          {story.excerpt}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-[var(--border)] py-3 text-sm text-[var(--dim)]">
          <span className="font-medium text-[var(--text)]">{story.author}</span>
          <span aria-hidden>·</span>
          <span>{story.date}</span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-4 w-4" /> {story.readMinutes} menit baca
          </span>
        </div>
      </div>

      <figure className="mx-auto mt-8 w-full max-w-5xl px-4 md:px-8">
        <img
          src={story.image}
          alt={story.imageAlt}
          className="aspect-[16/8] w-full object-cover"
        />
        <figcaption className="mt-2 text-[13px] italic text-[var(--dim)]">
          {story.imageAlt}
        </figcaption>
      </figure>

      <div className="mx-auto w-full max-w-3xl px-4">
        {story.body.map((para, i) => (
          <p
            key={i}
            className={`leading-[1.9] text-[var(--text)] ${
              i === 0
                ? "mt-10 text-lg first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-[var(--accent)]"
                : "mt-6 text-[16.5px]"
            }`}
          >
            {para}
          </p>
        ))}

        {dest ? (
          <div className="mt-12 flex flex-col gap-4 border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center">
            <img
              src={dest.image}
              alt={dest.imageAlt}
              className="h-24 w-full shrink-0 object-cover sm:w-36"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--olive)]">
                Destinasi dalam cerita ini
              </p>
              <p className="mt-1 font-display text-2xl text-[var(--text)]">
                {dest.name}
              </p>
              <p className="mt-1 line-clamp-2 text-sm text-[var(--dim)]">
                {dest.tagline}
              </p>
            </div>
            <button
              type="button"
              onClick={() => go({ kind: "destination", slug: dest.slug })}
              className="inline-flex shrink-0 items-center gap-2 bg-[var(--forest)] px-4 py-2.5 text-sm font-semibold text-[var(--on-forest)] transition hover:bg-[var(--forest-deep)]"
            >
              Lihat panduan
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        <div className="mt-14 border-t border-[var(--border)] pt-8">
          <h2 className="font-display text-2xl text-[var(--text)]">
            Cerita lainnya
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => go({ kind: "story", id: o.id })}
                className="group border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition hover:border-[var(--accent)]"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                  {o.category}
                </span>
                <span className="mt-1.5 block font-display text-lg leading-snug text-[var(--text)] group-hover:underline group-hover:decoration-[var(--accent)] group-hover:underline-offset-4">
                  {o.title}
                </span>
                <span className="mt-1 block text-[13px] text-[var(--dim)]">
                  {o.author} · {o.readMinutes} menit
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
