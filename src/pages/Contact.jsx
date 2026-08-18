import LocationSection from "../components/LocationSection";

function Contact() {
  return (
    <main>
      <section className="bg-[#3c2b22] px-6 py-20 text-center">
        <p className="font-semibold uppercase tracking-[0.2em] text-[#e5a77e]">
          Contact
        </p>

        <h1 className="mt-3 text-5xl font-bold text-[#fffaf3]">
          Come say hello.
        </h1>
      </section>

      <LocationSection />
    </main>
  );
}

export default Contact;
