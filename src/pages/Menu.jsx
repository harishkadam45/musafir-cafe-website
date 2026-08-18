import { useState } from "react";
import { MapPin, Clock3, X } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "../assets/images/hero-cafe.jpg";
import { menuItems } from "../data/menuData";

function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function openMenu() {
    setIsMenuOpen(true);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      closeMenu();
    }
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
          {/* Left Content */}
          <div>
            <p className="mb-5 font-semibold uppercase tracking-[0.25em] text-[#c4774d]">
              Coffee • Food • Conversations
            </p>

            <h1 className="max-w-xl text-5xl font-bold leading-tight text-[#3c2b22] sm:text-6xl">
              Your everyday escape starts here.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-[#6b5a4e]">
              Freshly brewed coffee, delicious comfort food, and a cozy place
              for every musafir to pause, connect, and create memories.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              {/* Explore Menu */}
              <button
                type="button"
                onClick={openMenu}
                className="cursor-pointer rounded-full bg-[#8d4930] px-6 py-3 font-semibold text-white hover:bg-[#6f3523]"
              >
                Explore Menu
              </button>

              {/* Booking */}
              <Link
                to="/booking"
                className="rounded-full border border-[#c4774d] px-6 py-3 font-semibold text-[#8d4930] hover:bg-[#f8e4d5]"
              >
                Book a Table
              </Link>
            </div>

            {/* Location & Timing */}
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#6b5a4e]">
              <span className="flex items-center gap-2">
                <MapPin size={18} className="text-[#c4774d]" />
                Manali, Himachal Pradesh
              </span>

              <span className="flex items-center gap-2">
                <Clock3 size={18} className="text-[#c4774d]" />
                Open 8 AM – 12 PM
              </span>
            </div>
          </div>

          {/* Hero Image */}
          <div>
            <img
              src={heroImage}
              alt="Coffee and food at Musafir Cafe"
              className="h-[500px] w-full rounded-[2rem] object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Menu Popup */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4"
          onClick={handleBackdropClick}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-title"
            className="max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl bg-[#fffaf3] p-5 shadow-2xl sm:p-8"
          >
            {/* Popup Header */}
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold uppercase tracking-[0.2em] text-[#c4774d]">
                  Musafir Cafe
                </p>

                <h2
                  id="menu-title"
                  className="mt-2 text-3xl font-bold text-[#3c2b22]"
                >
                  Explore our menu
                </h2>

                <p className="mt-2 text-[#6b5a4e]">
                  Choose your favourite coffee, food, snack, or dessert.
                </p>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="rounded-full bg-[#f8eee2] p-3 text-[#6f3523] hover:bg-[#ead9c8]"
              >
                <X size={22} />
              </button>
            </div>

            {/* Menu Items */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {menuItems.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#ead9c8] bg-white shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-48 w-full object-cover"
                  />

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#c4774d]">
                          {item.category}
                        </p>

                        <h3 className="mt-1 text-lg font-bold text-[#3c2b22]">
                          {item.name}
                        </h3>
                      </div>

                      <span className="whitespace-nowrap font-bold text-[#8d4930]">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-[#6b5a4e]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Hero;
