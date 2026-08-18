import { useState } from "react";

function Booking() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <section className="bg-[#3c2b22] px-6 py-20 text-center">
        <p className="font-semibold uppercase tracking-[0.2em] text-[#e5a77e]">
          Reservations
        </p>

        <h1 className="mt-3 text-5xl font-bold text-[#fffaf3]">
          Book your table.
        </h1>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
        {submitted && (
          <div className="mb-6 rounded-2xl bg-green-100 p-4 text-green-800">
            Thank you! Your booking request has been received.
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl border border-[#ead9c8] bg-white p-6 shadow-sm md:p-10"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-semibold text-[#3c2b22]">
                Full name
              </label>

              <input
                type="text"
                required
                className="w-full rounded-xl border border-[#ead9c8] px-4 py-3 outline-none focus:border-[#c4774d]"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-[#3c2b22]">
                Phone number
              </label>

              <input
                type="tel"
                required
                className="w-full rounded-xl border border-[#ead9c8] px-4 py-3 outline-none focus:border-[#c4774d]"
                placeholder="+91 1234567890"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-[#3c2b22]">
                Date
              </label>

              <input
                type="date"
                required
                className="w-full rounded-xl border border-[#ead9c8] px-4 py-3 outline-none focus:border-[#c4774d]"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-[#3c2b22]">
                Time
              </label>

              <input
                type="time"
                required
                className="w-full rounded-xl border border-[#ead9c8] px-4 py-3 outline-none focus:border-[#c4774d]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-[#3c2b22]">
              Number of guests
            </label>

            <select
              required
              className="w-full rounded-xl border border-[#ead9c8] px-4 py-3 outline-none focus:border-[#c4774d]"
            >
              <option value="">Select guests</option>
              <option value="1">1 guest</option>
              <option value="2">2 guests</option>
              <option value="3">3 guests</option>
              <option value="4">4 guests</option>
              <option value="5+">5+ guests</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-[#3c2b22]">
              Special request
            </label>

            <textarea
              rows="4"
              className="w-full rounded-xl border border-[#ead9c8] px-4 py-3 outline-none focus:border-[#c4774d]"
              placeholder="Any special request?"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#8d4930] px-6 py-3 font-semibold text-white hover:bg-[#6f3523]"
          >
            Submit Booking Request
          </button>
        </form>
      </section>
    </main>
  );
}

export default Booking;
