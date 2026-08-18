import interiorImage from "../assets/images/interior.jpg";
import heroImage from "../assets/images/hero-cafe.jpg";
import coffeeImage from "../assets/images/coffee.jpg";
import foodImage from "../assets/images/food.jpg";
import aboutImage from "../assets/images/about-cafe.jpg";
import pastaImage from "../assets/images/pasta.jpg";

const galleryImages = [
  {
    src: interiorImage,
    alt: "Musafir Cafe interior",
  },
  {
    src: heroImage,
    alt: "Coffee at Musafir Cafe",
  },
  {
    src: coffeeImage,
    alt: "Fresh coffee",
  },
  {
    src: foodImage,
    alt: "Fresh cafe food",
  },
  {
    src: aboutImage,
    alt: "Musafir Cafe seating area",
  },
  {
    src: pastaImage,
    alt: "Fresh pasta",
  },
];

function GalleryPage() {
  return (
    <main>
      <section className="bg-[#3c2b22] px-6 py-20 text-center">
        <p className="font-semibold uppercase tracking-[0.2em] text-[#e5a77e]">
          Gallery
        </p>

        <h1 className="mt-3 text-5xl font-bold text-[#fffaf3]">
          A glimpse of our space.
        </h1>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {galleryImages.map((image) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className="h-80 w-full rounded-3xl object-cover"
          />
        ))}
      </section>
    </main>
  );
}

export default GalleryPage;
