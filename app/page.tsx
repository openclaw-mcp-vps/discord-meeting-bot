export default function Home() {
  const faqs = [
    {
      q: "How do I add MeetBot to my server?",
      a: "After subscribing, you'll receive an invite link to add MeetBot to any Discord server you manage."
    },
    {
      q: "Can I schedule recurring meetings?",
      a: "Yes. Use /meeting schedule with a recurrence option — daily, weekly, or custom intervals."
    },
    {
      q: "What happens when a meeting ends?",
      a: "MeetBot auto-closes the temporary voice channel and posts a summary with attendance and duration."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Discord Productivity Bot
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Schedule &amp; Manage Meetings<br />Inside Discord
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          MeetBot handles scheduling, reminders, temporary voice channels, and attendance tracking — all from Discord slash commands.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Add to Discord — $12/mo
        </a>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">PRO</div>
          <div className="text-4xl font-bold text-white mb-1">$12<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need for organized Discord meetings</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited meeting scheduling",
              "Automated reminders (15min, 5min)",
              "Temporary voice channel creation",
              "Attendance tracking & summaries",
              "Recurring meeting support",
              "Web dashboard for configuration"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
