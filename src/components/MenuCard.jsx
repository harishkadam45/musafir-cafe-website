function MenuCard({ item }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#ead9c8] bg-white shadow-sm">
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
  );
}

export default MenuCard;
