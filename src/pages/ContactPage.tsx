import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT } from '../data/axisaData';
import { PageHero, Reveal } from '../components/MotionPrimitives';

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const mailBody = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\n\n${message}`);

  return (
    <div className="bg-obsidian">
      <PageHero
        kicker="Contact Us"
        title="Sector-5,"
        highlight="Bokaro Steel City."
        subtitle="Visit our campus during counselling hours, call the academic desk, or start a quick WhatsApp conversation."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1360px] gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-hairline bg-surface p-8">
              <div className="space-y-6 text-sm text-ink-secondary">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-axisa-amber" />
                  <div>
                    <p className="font-semibold text-ink">Campus Address</p>
                    <p className="mt-1">{CONTACT.addressLine1}</p>
                    <p>{CONTACT.addressLine2}</p>
                    <p className="mt-1 font-mono text-xs text-axisa-sky">
                      {CONTACT.coordinates.lat}° N, {CONTACT.coordinates.lng}° E
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-axisa-sky" />
                  <div>
                    <p className="font-semibold text-ink">Hours</p>
                    <p className="mt-1">{CONTACT.hours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-axisa-sky" />
                  <div>
                    <p className="font-semibold text-ink">Telephone</p>
                    <p className="mt-1">
                      <a href={CONTACT.phonePrimaryHref} className="hover:text-axisa-amber">
                        {CONTACT.phonePrimary}
                      </a>
                    </p>
                    <p>
                      <a href={CONTACT.phoneSecondaryHref} className="hover:text-axisa-amber">
                        {CONTACT.phoneSecondary}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-axisa-sky" />
                  <div>
                    <p className="font-semibold text-ink">Email</p>
                    <a href={CONTACT.emailHref} className="mt-1 inline-block hover:text-axisa-amber">
                      {CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={CONTACT.mapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs"
                >
                  Open Google Maps <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xs"
                >
                  <MessageCircle className="h-4 w-4 text-axisa-lime" /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-hairline-strong bg-surface p-8 sm:p-10">
              {sent ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-axisa-lime" />
                  <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
                    Message prepared.
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-ink-secondary">
                    Choose your preferred channel below to deliver your message straight to Axisa
                    Academy.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={`https://wa.me/${CONTACT.whatsappNumber}?text=${mailBody}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      Send via WhatsApp
                    </a>
                    <a
                      href={`mailto:${CONTACT.email}?subject=Website%20Enquiry&body=${mailBody}`}
                      className="btn-secondary"
                    >
                      Send via Email
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display text-2xl font-semibold text-ink">Send a Message</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                        Your Name *
                      </span>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink focus:border-axisa-amber"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                        Phone Number *
                      </span>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink focus:border-axisa-amber"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                      Message *
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-hairline-strong bg-obsidian px-4 py-3 text-sm text-ink focus:border-axisa-amber"
                    />
                  </label>
                  <button type="submit" className="btn-primary cursor-pointer">
                    Prepare Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
