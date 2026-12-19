import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero, Reveal } from '../components/MotionPrimitives';
import { ThreePInteractive } from '../components/ThreePInteractive';
import { fetchPageContent, RichContent, stripLeadingH1 } from '../components/RichContent';
import { publicUrl } from '../publicUrl';

export function ThreePPage() {
  const [fullHtml, setFullHtml] = useState<string>('');

  useEffect(() => {
    fetchPageContent('3p-learning-system').then((d) => d && setFullHtml(stripLeadingH1(d.html)));
  }, []);

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Signature Framework"
        title="3P ="
        highlight="Perceive, Practice, Perform."
        subtitle="At Axisa Academy, students keep their whole focus on the lecture and smart-board visuals — printed notes arrive right after, followed by daily homework evaluation and weekly exam readiness."
      >
        <Link to="/admissions" className="btn-primary">
          Join the 2026 Session <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      {/* Interactive Switcher */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <ThreePInteractive />
        </div>
      </section>

      {/* Complete Original Explanation from axisa.in/3P-Learning-System */}
      <section className="border-t border-hairline bg-stage py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <p className="section-kicker">Complete Guide · Smart Board + Smart Teachers</p>
            <article className="mt-6 rounded-3xl border border-hairline bg-surface p-7 sm:p-11">
              {fullHtml ? (
                <RichContent html={fullHtml} />
              ) : (
                <div className="space-y-4">
                  <div className="h-4 w-full animate-pulse rounded bg-surface-elevated" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-surface-elevated" />
                </div>
              )}
            </article>
          </Reveal>
        </div>
      </section>

      {/* Preserved Original Visual Concept Reference */}
      <section className="border-t border-hairline py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="section-kicker">Heritage Graphic</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
              Built around daily homework discipline.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              The original Axisa 3P diagram highlights a defining habit of our academy: bridging
              classroom perception and exam performance through{' '}
              <strong className="text-ink">Daily Home Work</strong> — collected, evaluated, and
              returned on a dependable rhythm.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-3xl border border-hairline bg-[#f4f7fb] p-8 sm:p-10">
              <img
                src={publicUrl('assets/slide_3pls.svg')}
                alt="Original Axisa 3P Learning System illustration: Perceive, Practice, Perform with Daily Home Work"
                className="mx-auto h-auto w-full max-w-md object-contain"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
