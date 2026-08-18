import { Clock3, MapPin, Phone } from "lucide-react";
import Button from "./Button";

function LocationSection() {
  return (
    <section className="bg-[#f8eee2] px-6 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-semibold uppercase tracking-[0.2em] text-[#c4774d]">
            Find us
          </p>

          <h2 className="mt-3 text-4xl font-bold text-[#3c2b22]">
            Your next stop is waiting.
          </h2>

          <div className="mt-8 space-y-5 text-[#6b5a4e]">
            <p className="flex gap-3">
              <MapPin className="mt-1 shrink-0 text-[#c4774d]" />
              Manali, Himachal Pradesh
            </p>

            <p className="flex gap-3">
              <Clock3 className="mt-1 shrink-0 text-[#c4774d]" />
              Monday – Sunday, 8:00 AM – 10:00 PM
            </p>

            <p className="flex gap-3">
              <Phone className="mt-1 shrink-0 text-[#c4774d]" />
              +91 7796764438
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="tel:+917796764438">Call Us</Button>
            <Button href="https://maps.google.com" variant="secondary">
              Get Directions
            </Button>
          </div>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-3xl bg-[#d8b89d] p-8 text-center">
          <div>
            <MapPin className="mx-auto text-[#8d4930]" size={42} />
            <p className="mt-4 text-xl font-bold text-[#6f3523]">
              Google Map goes here
            </p>
            <p className="mt-2 text-[#6b5a4e]">
              Replace this area with your actual map .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocationSection;
