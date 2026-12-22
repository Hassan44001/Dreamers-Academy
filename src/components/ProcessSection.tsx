export function ProcessSection() {
  const steps = [
    {
      index: '01',
      title: 'Submit the registration form',
      body: 'Fill out your name, age, course, contact info, and password in under two minutes. No entrance exam or recommendation letters are required for initial review.',
    },
    {
      index: '02',
      title: 'Brief welcome conversation',
      body: 'Within five business days, a mentor schedules an informal 15-minute chat to confirm interests, experience level, and preferred cohort timing.',
    },
    {
      index: '03',
      title: 'Cohort placement & orientation',
      body: 'Confirmed students receive a welcome packet, tool checklist, and syllabus calendar two weeks before the term begins.',
    },
  ];

  return (
    <section id="process" className="bg-[#F7F8FA] border-t border-slate-200/80 py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-xl space-y-2.5 mb-12">
          <p className="text-[13px] font-medium text-slate-500">How Admissions Works</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
            Clear steps from application to first session
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {steps.map((step) => (
            <div key={step.index} className="pt-6 border-t border-slate-300/80 space-y-3">
              <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                {step.index}.
              </span>
              <h3 className="font-display text-xl font-semibold text-slate-900 tracking-tight">
                {step.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-slate-600">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
