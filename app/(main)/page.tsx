const agentGroups = [
  {
    title: "Clinical Agents",
    items: ["Cardiac", "Diabetes", "Cancer", "Pulmonary", "Renal"],
  },
  {
    title: "Social Agents",
    items: ["Housing", "Food Security", "Transportation"],
  },
  {
    title: "Behavioral Agents",
    items: ["Depression", "Substance Use", "Alcohol Use"],
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-10">
      <section className="rounded-2xl bg-white p-8 shadow-sm">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
          AI Patient Summarization
        </p>
        <h1 className="mb-4 text-4xl font-bold">One-click patient summary system</h1>
        <p className="max-w-3xl text-base leading-7 text-slate-600">
          This starter app is designed for lead care managers who need a fast summary of a single
          patient before outreach. It avoids chat-first workflows and instead focuses on direct
          summarization using specialized healthcare agents.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {agentGroups.map((group) => (
          <div key={group.title} className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">{group.title}</h2>
            <ul className="space-y-2 text-slate-700">
              {group.items.map((item) => (
                <li key={item} className="rounded-lg bg-slate-50 px-3 py-2">
                  {item} Agent
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="rounded-2xl bg-slate-900 p-8 text-white shadow-sm">
        <h2 className="mb-4 text-2xl font-semibold">Suggested API flow</h2>
        <ol className="space-y-2 text-slate-200">
          <li>1. Upload or reference a patient assessment PDF and metadata.</li>
          <li>2. Call the Python backend summary endpoint for a single patient.</li>
          <li>3. Run specialist agents and combine findings into structured JSON.</li>
          <li>4. Save the output to Salesforce or another downstream system.</li>
        </ol>
      </section>
    </main>
  );
}
