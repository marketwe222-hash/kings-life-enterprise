// components/layout/contact.tsx

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="glass rounded-3xl px-10 py-16 text-center relative overflow-hidden">
        {/* background glow */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-primary-400/20 blur-3xl" />
        </div>

        <h2 className="text-3xl font-bold text-[var(--color-text)] mb-4">
          Ready to grow?
        </h2>
        <p className="text-[var(--color-text-muted)] mb-8 max-w-lg mx-auto">
          Let&apos;s talk about how Kings Life Enterprise can help you achieve
          your next milestone.
        </p>
        <a
          href="mailto:kingslifefarms@gmail.com"
          className="inline-flex items-center gap-2 rounded-xl btn-gradient px-8 py-3.5 text-sm font-semibold shadow-lg"
        >
          ✉ kingslifefarms@gmail.com
        </a>
      </div>
    </section>
  );
}
