const reasons = [
  {
    number: "01",
    title: "Slow down",
    text: "Take a break from busy schedules in a comfortable atmosphere.",
  },
  {
    number: "02",
    title: "Eat well",
    text: "Enjoy freshly prepared food, coffee, tea, and desserts.",
  },
  {
    number: "03",
    title: "Connect",
    text: "Meet friends, work quietly, or start a meaningful conversation.",
  },
];

function WhyVisitUs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-semibold uppercase tracking-[0.2em] text-[#c4774d]">
          The Musafir feeling
        </p>

        <h2 className="mt-3 text-4xl font-bold text-[#3c2b22]">
          More than a café. It is a pause in your journey.
        </h2>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {reasons.map((reason) => (
          <div key={reason.number} className="border-t-2 border-[#c4774d] pt-5">
            <p className="text-sm font-bold text-[#c4774d]">{reason.number}</p>
            <h3 className="mt-3 text-2xl font-bold text-[#3c2b22]">
              {reason.title}
            </h3>
            <p className="mt-3 leading-7 text-[#6b5a4e]">{reason.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyVisitUs;
