// components/layout/about.tsx

const blocks = [
  {
    label: "Strategy",
    gradient: "bg-gradient-to-br from-primary-600 to-primary-800",
  },
  {
    label: "Talent",
    gradient: "bg-gradient-to-br from-secondary-600 to-secondary-800",
  },
  {
    label: "Tech",
    gradient: "bg-gradient-to-br from-primary-400 to-secondary-600",
  },
  {
    label: "Risk",
    gradient: "bg-gradient-to-br from-secondary-500 to-primary-700",
  },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <div className="glass rounded-3xl p-10 md:p-14 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-5">
            A legacy of{" "}
            <span className="gradient-text">corporate excellence</span>
          </h2>
          <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
            Founded over a decade ago, Kings Life Enterprise has grown from a
            boutique advisory firm into a full-service corporate solutions
            provider — trusted by organisations across industries to deliver
            sustainable, measurable outcomes.
          </p>
          <p className="text-[var(--color-text-muted)] leading-relaxed">
            Our team of seasoned consultants brings deep sector expertise and an
            unwavering commitment to client success, combining strategic
            thinking with hands-on execution.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {blocks.map(({ label, gradient }) => (
            <div
              key={label}
              className={`${gradient} rounded-2xl h-28 flex items-end p-4 shadow-lg hover:scale-105 transition-transform duration-300`}
            >
              <span className="text-white font-semibold text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
