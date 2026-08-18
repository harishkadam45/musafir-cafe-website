import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Button from "./Button";

const links = [
  { label: "Home", path: "/" },
  { label: "Menu", path: "/menu" },
  { label: "Our Story", path: "/about" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    isActive
      ? "font-semibold text-[#8d4930]"
      : "text-[#5f5148] hover:text-[#8d4930]";

  return (
    <header className="sticky top-0 z-50 border-b border-[#ead9c8] bg-[#fffaf3]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-[#6f3523]"
        >
          Musafir<span className="text-[#c4774d]">.</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkStyle}>
              {link.label}
            </NavLink>
          ))}

          <Button to="/booking">Book a Table</Button>
        </div>

        <button
          className="text-[#6f3523] md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-[#ead9c8] bg-[#fffaf3] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={linkStyle}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            <Button to="/booking">Book a Table</Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
