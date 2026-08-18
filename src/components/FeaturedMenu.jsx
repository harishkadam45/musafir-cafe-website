import { Link } from "react-router-dom";
import { menuItems } from "../data/menuData";
import MenuCard from "./MenuCard";

function FeaturedMenu() {
  const featuredItems = menuItems.filter((item) => item.featured);

  return (
    <section className="bg-[#f8eee2] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-semibold uppercase tracking-[0.2em] text-[#c4774d]">
              From our kitchen
            </p>

            <h2 className="mt-3 text-4xl font-bold text-[#3c2b22]">
              Favourites of the journey
            </h2>
          </div>

          <Link
            to="/menu"
            className="font-semibold text-[#8d4930] hover:text-[#6f3523]"
          >
            View full menu →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {featuredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedMenu;
