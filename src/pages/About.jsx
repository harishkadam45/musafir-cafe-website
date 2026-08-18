import aboutImage from "../assets/images/about-cafe.jpg";

function AboutSection() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">
      <div>
        <img
          src={aboutImage}
          alt="Musafir Cafe seating area"
          className="h-[420px] w-full rounded-[2rem] object-cover"
          onError={(event) => {
            console.log("About image failed:", event.currentTarget.src);
          }}
          onLoad={() => {
            console.log("About image loaded successfully");
          }}
        />
      </div>

      <div>
        <p className="font-semibold uppercase tracking-[0.2em] text-[#c4774d]">
          Our story
        </p>

        <h2 className="mt-3 text-4xl font-bold text-[#3c2b22]">
          Every journey needs a place to pause.
        </h2>

        <p className="mt-5 leading-8 text-[#6b5a4e]">
          Musafir Cafe is a warm and welcoming space for travelers, friends,
          families, students, and anyone looking for good food, great coffee,
          and meaningful conversations.
        </p>

        <p className="mt-4 leading-8 text-[#6b5a4e]">
          We believe a café is more than a place to eat. It is a place where
          people meet, stories begin, and ordinary days become memorable.
        </p>
      </div>
    </section>
  );
}

export default AboutSection;
