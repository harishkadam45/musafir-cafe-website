const testimonials = [
  {
    quote: "Lovely ambience, delicious food, and very friendly service.",
    name: "A happy customer",
  },
  {
    quote: "A perfect place to work and enjoy a good cup of coffee.",
    name: "A regular musafir",
  },
  {
    quote: "Warm, relaxed, and welcoming. I will definitely visit again.",
    name: "A café guest",
  },
];

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="text-center">
        <p className="font-semibold uppercase tracking-[0.2em] text-[#c4774d]">
          Kind words
        </p>

        <h2 className="mt-3 text-4xl font-bold text-[#3c2b22]">
          What our guests say
        </h2>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <blockquote
            key={testimonial.quote}
            className="rounded-3xl bg-[#f8eee2] p-7"
          >
            <p className="text-lg leading-8 text-[#5f5148]">
              “{testimonial.quote}”
            </p>

            <footer className="mt-5 font-semibold text-[#8d4930]">
              — {testimonial.name}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
