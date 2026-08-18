import { Link } from "react-router-dom";

function Button({ children, to, href, type = "button", variant = "primary" }) {
  const styles =
    variant === "secondary"
      ? "border border-[#c4774d] text-[#8d4930] hover:bg-[#f8e4d5]"
      : "bg-[#8d4930] text-white hover:bg-[#6f3523]";

  const className = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold ${styles}`;

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={className}>
      {children}
    </button>
  );
}

export default Button;
