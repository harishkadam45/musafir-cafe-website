import { Coffee, Heart, Users } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "Freshly brewed",
    text: "Quality coffee and tea",
  },
  {
    icon: Heart,
    title: "Made with care",
    text: "Comfort food and desserts",
  },
  {
    icon: Users,
    title: "For every musafir",
    text: "A welcoming space for all",
  },
];

function InfoStrip() {
  return (
    <section className="border-y border-[#ead9c8] bg-[#f8eee2]">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 md:grid-cols-3 lg:px-8">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-4">
            <div className="rounded-full bg-[#fffaf3] p-3 text-[#c4774d]">
              <Icon size={22} />
            </div>

            <div>
              <h3 className="font-bold text-[#3c2b22]">{title}</h3>
              <p className="text-sm text-[#6b5a4e]">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default InfoStrip;
