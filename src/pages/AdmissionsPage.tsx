import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { CONTACT } from '../data/axisaData';
import { PageHero, Reveal } from '../components/MotionPrimitives';

export function AdmissionsPage() {
  const [params] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    className: params.get('class') ?? 'Class 10',
    school: '',
    phone: '',
    mode: 'Offline (Sector-5 Bokaro)',
    notes: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Axisa Academy, I would like to enquire about admission.\nStudent: ${form.studentName || '-'}\nParent: ${form.parentName || '-'}\nClass: ${form.className}\nSchool: ${form.school || '-'}\nPhone: ${form.phone || '-'}\nMode: ${form.mode}\nNotes: ${form.notes || '-'}`,
  );

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Admissions · Session 2026"
        title="Register for"
        highlight="Axisa Academy."
        subtitle="New academic session begins March 16, 2026. Submit the enquiry form below and continue instantly on WhatsApp or await a call from our Sector-5 Bokaro desk."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1360px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
          {/* Registration Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl border border-hairline-strong bg-surface p-7 sm:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-axisa-lime/15 text-axisa-lime">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-semibold text-ink">
                    Enquiry ready to send.
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
                    Thank you, {form.parentName || form.studentName || 'Parent'}. Because this
                    frontend runs without a live server backend, tap below to send your completed
                    registration details straight to our official WhatsApp or email desk.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/${CONTACT.whatsappNumber}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <MessageCircle className="h-4 w-4" /> Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-secondary cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Student Registration / Enquiry
                  </h2>
                  <p className="text-sm text-ink-secondary">
                    No separate admission fee. Limited seats per batch.
                  </p>

                  <div className="grid gap-5 pt-2 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                        Student Name *
                      </span>
                      <input
                        required
                        type="text"
                        value={form.studentName}
                        onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-axisa-amber"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                        Parent / Guardian Name *
                      </span>
                      <input
                        required
                        type="text"
                        value={form.parentName}
                        onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                        placeholder="Parent name"
                        className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-axisa-amber"
                      />
                    </label>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                        Program / Class *
                      </span>
                      <select
                        value={form.className}
                        onChange={(e) => setForm({ ...form, className: e.target.value })}
                        className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink focus:border-axisa-amber"
                      >
                        <option>Class 6</option>
                        <option>Class 7</option>
                        <option>Class 8</option>
                        <option>Class 9</option>
                        <option>Class 10</option>
                        <option>CRUX Class 10 Crash Course</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                        Phone / WhatsApp *
                      </span>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-axisa-amber"
                      />
                    </label>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                        Current School
                      </span>
                      <input
                        type="text"
                        value={form.school}
                        onChange={(e) => setForm({ ...form, school: e.target.value })}
                        placeholder="School name"
                        className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-axisa-amber"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                        Preferred Mode
                      </span>
                      <select
                        value={form.mode}
                        onChange={(e) => setForm({ ...form, mode: e.target.value })}
                        className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink focus:border-axisa-amber"
                      >
                        <option>Offline (Sector-5 Bokaro)</option>
                        <option>Online (CRUX Crash Course)</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                      Questions / Preferred Batch Time
                    </span>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Optional note for the academic desk…"
                      className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-axisa-amber"
                    />
                  </label>

                  <button type="submit" className="btn-primary w-full cursor-pointer">
                    Continue to Submit Registration
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Admission Support Sidebar */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-hairline bg-surface p-7 sm:p-8">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-axisa-amber">
                Direct Desk
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                Prefer to speak directly?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Campus Hours: {CONTACT.hours}. Visit Ground Floor, E-17, Sector Market, Sector-5,
                Bokaro Steel City.
              </p>
              <div className="mt-6 space-y-3">
                <a href={CONTACT.phonePrimaryHref} className="btn-secondary w-full justify-start">
                  <Phone className="h-4 w-4 text-axisa-sky" /> {CONTACT.phonePrimary}
                </a>
                <a href={CONTACT.phoneSecondaryHref} className="btn-secondary w-full justify-start">
                  <Phone className="h-4 w-4 text-axisa-sky" /> {CONTACT.phoneSecondary}
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full justify-start"
                >
                  <MessageCircle className="h-4 w-4 text-axisa-lime" /> WhatsApp {CONTACT.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-hairline bg-surface p-7 sm:p-8">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-axisa-sky">
                Helpful Links
              </p>
              <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                <li>
                  <Link to="/programs#fees" className="inline-flex items-center gap-1.5 hover:text-axisa-amber">
                    View Fee Structure (Classes 6–10)
                  </Link>
                </li>
                <li>
                  <Link to="/cab-charges" className="inline-flex items-center gap-1.5 hover:text-axisa-amber">
                    Cab Pick &amp; Drop Charges
                  </Link>
                </li>
                <li>
                  <Link to="/policies#refund" className="inline-flex items-center gap-1.5 hover:text-axisa-amber">
                    Fee Refund Policy
                  </Link>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
