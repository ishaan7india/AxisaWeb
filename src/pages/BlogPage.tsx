import { useEffect, useState } from 'react';
import { publicUrl } from '../publicUrl';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { PageHero, Reveal } from '../components/MotionPrimitives';

interface ArticleMeta {
  slug: string;
  path: string;
  title: string;
  description: string;
  excerpt: string;
  wordCount: number;
  category: string;
}

export function BlogPage() {
  const [articles, setArticles] = useState<ArticleMeta[]>([]);

  useEffect(() => {
    fetch(publicUrl('content/manifest.json'))
      .then((r) => r.json())
      .then((all: ArticleMeta[]) => {
        setArticles(all.filter((a) => a.category === 'blog'));
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Pursuit of Learning"
        title="The Learners’"
        highlight="Blog."
        subtitle="Essays, student success stories, board preparation guides, and parent advice — rebuilt directly from Axisa Academy's editorial archive."
      >
        <Link to="/resources" className="btn-secondary">
          <BookOpen className="h-4 w-4 text-axisa-sky" /> Browse Study Notes &amp; Papers
        </Link>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((art, i) => (
              <Reveal key={art.slug} delay={(i % 3) * 0.05}>
                <Link
                  to={art.path}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-7 transition-all hover:border-axisa-amber/45 hover:bg-surface-elevated"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                      <span className="text-axisa-amber">Article</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {Math.max(1, Math.round(art.wordCount / 220))} min
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-axisa-amber">
                      {art.title}
                    </h2>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-secondary">
                      {art.description || art.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-1.5 border-t border-hairline pt-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-axisa-sky group-hover:text-axisa-amber">
                    <span>Read Full Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
