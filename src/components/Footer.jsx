import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#2b1d17] px-6 py-12 text-[#fffaf3]">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3 lg:px-8">
        {/* Brand section */}
        <div>
          <Link to="/" className="text-2xl font-bold">
            Musafir<span className="text-[#e5a77e]">.</span>
          </Link>

          <p className="mt-4 max-w-sm leading-7 text-[#d8c5b7]">
            A warm place for coffee, food, conversations, and memorable
            journeys.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-bold">Quick links</h3>

          <div className="mt-4 flex flex-col gap-3 text-[#d8c5b7]">
            <Link to="/menu" className="hover:text-white">
              Menu
            </Link>

            <Link to="/about" className="hover:text-white">
              Our Story
            </Link>

            <Link to="/booking" className="hover:text-white">
              Book a Table
            </Link>

            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>

        {/* Social links */}
        <div>
          <h3 className="font-bold">Follow our journey</h3>

          <div className="mt-5 flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#493229] hover:bg-[#6f3523]"
            >
              <FaInstagram size={20} />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#493229] hover:bg-[#6f3523]"
            >
              <FaFacebookF size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-[#493229] pt-6 text-sm text-[#d8c5b7] lg:px-8">
        © 2026 Musafir Cafe. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
