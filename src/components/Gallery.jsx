import interiorImage from "../assets/images/interior.jpg";
import coffeeImage from "../assets/images/coffee.jpg";
import foodImage from "../assets/images/food.jpg";
import heroImage from "../assets/images/hero-cafe.jpg";

const galleryImages = [
  {
    src: interiorImage,
    alt: "Musafir Cafe interior",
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
    src: heroImage,
    alt: "Coffee at Musafir Cafe",
  },
];

function Gallery() {
  return (
    <section className="bg-[#3c2b22] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.2em] text-[#e5a77e]">
            A glimpse of Musafir
          </p>

          <h2 className="mt-3 text-4xl font-bold text-[#fffaf3]">
            Come for the coffee, stay for the feeling.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              className="h-72 w-full rounded-2xl object-cover"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
